export type FrameSequence = {
  basePath: string;
  width: number;
  height: number;
  frameCount: number;
  framePrefix: string;
  frameDigits: number;
};

export type HeroFrameSourceMode = "cdn" | "local";

export const HERO_CDN_BASE_URL =
  "https://ik.imagekit.io/mvzwmyqwo/dattachhatra/hero-frames";

const CDN_ACCEPT_HEADER = "image/webp,image/*,*/*;q=0.8";
const CDN_CIRCUIT_THRESHOLD = 3;
const CDN_COOLDOWN_MS = 30_000;

const concurrency = 6;
const backgroundConcurrency = 2;
const ahead = 10;
const behind = 5;
const cacheLimit = 28;
const abortDistance = 20;

export function resolveHeroFrameSource(override?: string | null): HeroFrameSourceMode {
  if (override === "cdn" || override === "local") return override;
  const configured = process.env.NEXT_PUBLIC_HERO_FRAME_SOURCE;
  if (configured === "cdn" || configured === "local") return configured;
  return process.env.NODE_ENV === "production" ? "cdn" : "local";
}

export function getCdnFrameUrl(index: number, frameCount = 300): string {
  if (!Number.isInteger(index) || index < 0 || index >= frameCount) {
    throw new RangeError(`Hero frame index out of range: ${index}`);
  }
  return `${HERO_CDN_BASE_URL}/frame-${String(index).padStart(4, "0")}.webp`;
}

export function getLocalFrameUrl(sequence: FrameSequence, index: number): string {
  if (!Number.isInteger(index) || index < 0 || index >= sequence.frameCount) {
    throw new RangeError(`Hero frame index out of range: ${index}`);
  }
  const suffix = String(index).padStart(sequence.frameDigits, "0");
  return `${sequence.basePath.replace(/\/+$/, "")}/${sequence.framePrefix}${suffix}.webp`;
}

export function createFrameLoader(
  sequence: FrameSequence,
  onFrame: (index: number) => void,
  onUnavailable: () => void,
  options?: { sourceMode?: HeroFrameSourceMode },
) {
  const initialSource = options?.sourceMode ?? resolveHeroFrameSource();
  let activeSource: HeroFrameSourceMode = initialSource;
  let consecutiveCdnFailures = 0;
  let cdnCooldownUntil = 0;

  const decoded = new Map<number, ImageBitmap>();
  const inflight = new Map<number, AbortController>();
  const failed = new Set<number>();
  const warmed = new Set<number>();
  // Sparse, position-independent anchors let a fast scroll reach later scenes on a cold cache.
  const anchors = Array.from({ length: 8 }, (_, index) =>
    Math.round((index * (sequence.frameCount - 1)) / 7),
  );
  // Secondary stride frames warmed gently into the browser HTTP cache when idle after scrolling.
  const backgroundOrder = Array.from({ length: sequence.frameCount }, (_, index) => index)
    .filter((index) => index % 4 === 0);

  let target = -1;
  let direction = 1;
  let desired: number[] = [];
  let hasScrolled = false;
  let idleTimer: ReturnType<typeof setTimeout> | undefined;
  let backgroundInflight = 0;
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

  async function fetchBlob(url: string, isCdn: boolean, signal: AbortSignal, priority: RequestPriority) {
    const response = await fetch(url, {
      signal,
      priority,
      mode: isCdn ? "cors" : "same-origin",
      headers: isCdn ? { Accept: CDN_ACCEPT_HEADER } : undefined,
    });
    if (!response.ok) throw new Error(`Frame response ${response.status}`);
    return response.blob();
  }

  async function fetchFrameWithFallback(index: number, signal: AbortSignal, priority: RequestPriority) {
    const canTryCdn =
      initialSource === "cdn" &&
      (activeSource === "cdn" || performance.now() >= cdnCooldownUntil);

    if (canTryCdn) {
      try {
        const blob = await fetchBlob(getCdnFrameUrl(index, sequence.frameCount), true, signal, priority);
        consecutiveCdnFailures = 0;
        activeSource = "cdn";
        return blob;
      } catch (error) {
        if (signal.aborted || stopped) throw error;
        consecutiveCdnFailures++;
        if (consecutiveCdnFailures >= CDN_CIRCUIT_THRESHOLD) {
          activeSource = "local";
          cdnCooldownUntil = performance.now() + CDN_COOLDOWN_MS;
        }
      }
    }

    return fetchBlob(getLocalFrameUrl(sequence, index), false, signal, priority);
  }

  function scheduleBackgroundWarm() {
    clearTimeout(idleTimer);
    if (!hasScrolled || stopped) return;
    const connection = (navigator as Navigator & { connection?: { effectiveType?: string; saveData?: boolean } }).connection;
    if (connection?.saveData || connection?.effectiveType === "2g" || connection?.effectiveType === "slow-2g") {
      return;
    }
    idleTimer = setTimeout(pumpBackground, 250);
  }

  function hasPendingDesired() {
    return desired.some((index) => !decoded.has(index) && !inflight.has(index) && !failed.has(index));
  }

  function pumpBackground() {
    if (stopped || !hasScrolled || hasPendingDesired() || inflight.size > backgroundInflight) return;
    while (backgroundInflight < backgroundConcurrency) {
      const next = backgroundOrder.find(
        (index) =>
          !decoded.has(index) &&
          !warmed.has(index) &&
          !inflight.has(index) &&
          !failed.has(index),
      );
      if (next === undefined) return;
      warmed.add(next);
      backgroundInflight++;
      const controller = new AbortController();
      inflight.set(next, controller);
      void (async () => {
        try {
          await fetchFrameWithFallback(next, controller.signal, "low");
        } catch {
          // Leave failed unmarked for background warming; active seek() can still attempt on demand.
          warmed.delete(next);
        } finally {
          backgroundInflight--;
          inflight.delete(next);
          if (!stopped) {
            if (hasPendingDesired()) pump();
            else if (backgroundInflight === 0) pumpBackground();
          }
        }
      })();
    }
  }

  function pump() {
    if (stopped) return;
    let started = false;
    for (const index of desired) {
      if (inflight.size >= concurrency) return;
      if (decoded.has(index) || inflight.has(index) || failed.has(index)) continue;

      const controller = new AbortController();
      inflight.set(index, controller);
      started = true;
      void load(index, controller.signal);
    }
    if (!started && inflight.size === 0) {
      scheduleBackgroundWarm();
    }
  }

  async function load(index: number, signal: AbortSignal) {
    try {
      const priority: RequestPriority = index === 0 ? "high" : index === target ? "auto" : "low";
      const blob = await fetchFrameWithFallback(index, signal, priority);
      if (signal.aborted || stopped) return;
      warmed.add(index);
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
        if (decoded.size === 0 && desired.length > 0 && failed.size >= Math.min(4, desired.length)) {
          onUnavailable();
        }
      }
    } finally {
      inflight.delete(index);
      pump();
    }
  }

  return {
    seek(index: number) {
      if (index === target || stopped) return;
      clearTimeout(idleTimer);
      if (index > 0) hasScrolled = true;
      direction = index < target ? -1 : 1;
      target = index;
      const forward = Array.from({ length: ahead }, (_, offset) => target + (offset + 1) * direction);
      const reverse = Array.from({ length: behind }, (_, offset) => target - (offset + 1) * direction);
      const sparse = [...anchors].sort((a, b) => Math.abs(a - target) - Math.abs(b - target));
      const priority = target === 0
        ? [target, 1, 2, ...sparse.slice(1, 3)]
        : [target, ...forward.slice(0, 4), reverse[0], ...sparse.slice(0, 2), ...forward.slice(4), ...reverse.slice(1), ...sparse];
      desired = [...new Set(priority)]
        .filter((candidate) => candidate >= 0 && candidate < sequence.frameCount);

      const hasPendingUrgent = desired.slice(0, 5).some(
        (candidate) => !decoded.has(candidate) && !inflight.has(candidate) && !failed.has(candidate),
      );
      if (hasPendingUrgent && inflight.size >= concurrency) {
        for (const [candidate, controller] of inflight) {
          if (!desired.includes(candidate) && Math.abs(candidate - target) > abortDistance) {
            controller.abort();
          }
        }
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
      clearTimeout(idleTimer);
      for (const controller of inflight.values()) controller.abort();
      for (const bitmap of decoded.values()) bitmap.close();
      decoded.clear();
    },
  };
}
