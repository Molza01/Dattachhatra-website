export type FrameSequence = {
  basePath: string;
  width: number;
  height: number;
  frameCount: number;
  framePrefix: string;
  frameDigits: number;
};

const concurrency = 4;
const ahead = 7;
const behind = 4;
const cacheLimit = 20;

export function createFrameLoader(
  sequence: FrameSequence,
  onFrame: (index: number) => void,
  onUnavailable: () => void,
) {
  const decoded = new Map<number, ImageBitmap>();
  const inflight = new Map<number, AbortController>();
  const failed = new Set<number>();
  // Sparse, position-independent anchors let a fast scroll reach later scenes on a cold cache.
  const anchors = Array.from({ length: 8 }, (_, index) =>
    Math.round((index * (sequence.frameCount - 1)) / 7),
  );
  let target = -1;
  let direction = 1;
  let desired: number[] = [];
  let stopped = false;

  function trimCache() {
    const removable = [...decoded.keys()]
      .filter((index) => !desired.includes(index))
      .sort((a, b) => Math.abs(b - target) - Math.abs(a - target));

    for (const index of removable.slice(0, Math.max(0, decoded.size - cacheLimit))) {
      decoded.get(index)?.close();
      decoded.delete(index);
    }
  }

  function pump() {
    if (stopped) return;
    for (const index of desired) {
      if (inflight.size >= concurrency) return;
      if (decoded.has(index) || inflight.has(index) || failed.has(index)) continue;

      const controller = new AbortController();
      inflight.set(index, controller);
      void load(index, controller.signal);
    }
  }

  async function load(index: number, signal: AbortSignal) {
    try {
      const suffix = String(index).padStart(sequence.frameDigits, "0");
      const response = await fetch(`${sequence.basePath}/${sequence.framePrefix}${suffix}.webp`, {
        signal,
        priority: index === 0 ? "high" : index === target ? "auto" : "low",
      });
      if (!response.ok) throw new Error(`Frame response ${response.status}`);
      const blob = await response.blob();
      if (signal.aborted || stopped) return;
      const bitmap = await createImageBitmap(blob);
      if (signal.aborted || stopped) {
        bitmap.close();
        return;
      }
      decoded.set(index, bitmap);
      trimCache();
      onFrame(index);
    } catch {
      if (!signal.aborted && !stopped) {
        failed.add(index);
        if (decoded.size === 0 && failed.size >= concurrency) onUnavailable();
      }
    } finally {
      inflight.delete(index);
      pump();
    }
  }

  return {
    seek(index: number) {
      if (index === target || stopped) return;
      direction = index < target ? -1 : 1;
      target = index;
      const forward = Array.from({ length: ahead }, (_, offset) => target + (offset + 1) * direction);
      const reverse = Array.from({ length: behind }, (_, offset) => target - (offset + 1) * direction);
      const sparse = [...anchors].sort((a, b) => Math.abs(a - target) - Math.abs(b - target));
      const priority = target === 0
        ? [target, 1, 2, ...sparse.slice(1, 3)]
        : [target, ...forward.slice(0, 3), reverse[0], ...sparse.slice(0, 2), ...forward.slice(3), ...reverse.slice(1), ...sparse];
      desired = [...new Set(priority)]
        .filter((candidate) => candidate >= 0 && candidate < sequence.frameCount);

      for (const [candidate, controller] of inflight) {
        if (!desired.includes(candidate)) controller.abort();
      }
      pump();
    },
    nearest(displayed = -1) {
      const min = displayed < 0 ? 0 : Math.min(displayed, target);
      const max = displayed < 0 ? sequence.frameCount - 1 : Math.max(displayed, target);
      let closest = -1;
      for (const index of decoded.keys()) {
        if (index < min || index > max) continue;
        if (closest === -1 || Math.abs(index - target) < Math.abs(closest - target)) closest = index;
      }
      return closest === -1 ? undefined : { index: closest, bitmap: decoded.get(closest)! };
    },
    dispose() {
      stopped = true;
      for (const controller of inflight.values()) controller.abort();
      for (const bitmap of decoded.values()) bitmap.close();
      decoded.clear();
    },
  };
}
