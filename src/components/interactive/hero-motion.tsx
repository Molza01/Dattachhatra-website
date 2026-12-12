"use client";

import { useRef, type ReactNode } from "react";
import { preconnect } from "react-dom";

import { createFrameLoader, HERO_CDN_BASE_URL, resolveHeroFrameSource, type FrameSequence } from "@/lib/hero-frames";
import { cinematicQuery, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

export function HeroMotion({
  poster,
  frames,
  children,
}: {
  poster: ReactNode;
  frames: FrameSequence;
  children: ReactNode;
}) {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    const section = hero.current;
    const surface = canvas.current;
    if (!section || !surface || !window.createImageBitmap) return;

    const media = gsap.matchMedia();
    media.add(cinematicQuery, () => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      if (connection?.saveData) return;
      const context = surface.getContext("2d", { alpha: false });
      if (!context) return;

      const queryOverride = new URLSearchParams(window.location.search).get("heroSource");
      const sourceMode = resolveHeroFrameSource(queryOverride);
      if (sourceMode === "cdn") {
        preconnect(new URL(HERO_CDN_BASE_URL).origin, { crossOrigin: "anonymous" });
      }

      let displayedFrame = -1;
      let requestedFrame = 0;
      let paintRequest = 0;
      section.dataset.presentation = "loading";

      function draw() {
        paintRequest = 0;
        // During a cache miss, move only toward the requested frame without overshooting it.
        const frame = loader.nearest(displayedFrame);
        if (!frame || !context || !surface) return;
        const width = surface.width;
        const height = surface.height;
        if (!width || !height || displayedFrame === frame.index) return;

        // Match the server poster's centered cover crop exactly when swapping layers.
        const scale = Math.max(width / frames.width, height / frames.height);
        const drawWidth = frames.width * scale;
        const drawHeight = frames.height * scale;
        context.drawImage(frame.bitmap, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
        displayedFrame = frame.index;
        const progress = frame.index / (frames.frameCount - 1);
        if (section) {
          section.dataset.chapter = progress >= 0.745 ? "office" : progress >= 0.29 ? "approach" : "opening";
          section.dataset.presentation = "film";
        }
      }

      function scheduleDraw() {
        if (!paintRequest) paintRequest = requestAnimationFrame(draw);
      }

      const loader = createFrameLoader(frames, (index) => {
        // At rest, only replace the drawn fallback when the actual requested frame is ready.
        if (displayedFrame === -1 || index === requestedFrame) scheduleDraw();
      }, () => {
        cancelAnimationFrame(paintRequest);
        paintRequest = 0;
        loader.dispose();
        trigger.kill(true);
        delete section.dataset.presentation;
        delete section.dataset.chapter;
        section.style.removeProperty("--film-progress");
      }, { sourceMode });

      function resize() {
        if (!surface) return;
        const { width, height } = surface.getBoundingClientRect();
        const scale = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(2_073_600 / (width * height)));
        const pixelsWide = Math.round(width * scale);
        const pixelsHigh = Math.round(height * scale);
        if (surface.width === pixelsWide && surface.height === pixelsHigh) return;
        surface.width = pixelsWide;
        surface.height = pixelsHigh;
        displayedFrame = -1;
        cancelAnimationFrame(paintRequest);
        draw();
      }

      function sync({ progress }: ScrollTrigger) {
        if (!section) return;
        const index = Math.round(progress * (frames.frameCount - 1));
        if (index !== requestedFrame || displayedFrame === -1) {
          requestedFrame = index;
          loader.seek(index);
          scheduleDraw();
        }
        section.style.setProperty("--film-progress", String(progress));
      }

      resize();
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(surface);
      const trigger: ScrollTrigger = ScrollTrigger.create({
        id: "tower-film",
        trigger: section,
        start: "top top",
        end: () => `+=${Math.round(section.clientHeight * 2.6)}`,
        pin: true,
        invalidateOnRefresh: true,
        onRefresh: sync,
        onUpdate: sync,
      });
      sync(trigger);

      return () => {
        resizeObserver.disconnect();
        cancelAnimationFrame(paintRequest);
        loader.dispose();
        delete section.dataset.presentation;
        delete section.dataset.chapter;
        section.style.removeProperty("--film-progress");
        // Release the canvas backing store while using the still.
        surface.width = 0;
        surface.height = 0;
      };
    });

    return () => media.revert();
  }, { scope: hero });

  return (
    <section id="top" className="hero" ref={hero} aria-labelledby="hero-title">
      <div className="hero-media">
        {poster}
        <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />
      </div>
      {children}
    </section>
  );
}
