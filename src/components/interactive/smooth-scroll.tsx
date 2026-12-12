"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { cinematicQuery, gsap, ScrollTrigger, useGSAP } from "@/lib/motion";

export function SmoothScroll() {
  const pathname = usePathname();
  const instance = useRef<Lenis | null>(null);
  const previousPath = useRef(pathname);
  const historyPath = useRef<string | null>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(cinematicQuery, () => {
      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.22,
        stopInertiaOnNavigate: true,
        virtualScroll: () => {
          const opening = ScrollTrigger.getById("tower-film");
          // Leave wheel input native across the pin so frames follow the actual scroll position.
          return !opening || window.scrollY > opening.end;
        },
      });
      instance.current = lenis;
      const update = (seconds: number) => lenis.raf(seconds * 1000);
      const unsubscribe = lenis.on("scroll", () => ScrollTrigger.update());
      gsap.ticker.add(update);

      return () => {
        gsap.ticker.remove(update);
        unsubscribe();
        lenis.destroy();
        instance.current = null;
      };
    });

    return () => media.revert();
  });

  useEffect(() => {
    function onHistory() {
      historyPath.current = location.pathname !== previousPath.current ? location.pathname : null;
    }
    window.addEventListener("popstate", onHistory);
    return () => window.removeEventListener("popstate", onHistory);
  }, []);

  useEffect(() => {
    const changed = previousPath.current !== pathname;
    const restoring = historyPath.current === pathname;
    previousPath.current = pathname;
    historyPath.current = null;

    let releaseFragment = () => {};
    function watchFragment() {
      releaseFragment();
      const hash = location.hash;
      if (hash !== "#architecture" && hash !== "#configurations") return;
      const lifetime = new AbortController();
      let alignmentFrame = 0;
      function align() {
        if (lifetime.signal.aborted || location.hash !== hash) return;
        cancelAnimationFrame(alignmentFrame);
        alignmentFrame = requestAnimationFrame(() => {
          document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
          instance.current?.resize();
        });
      }
      // Fonts and the hero pin can settle after the browser's first fragment jump.
      const resize = new ResizeObserver(align);
      const main = document.getElementById("main");
      if (main) resize.observe(main);
      ScrollTrigger.addEventListener("refresh", align);
      releaseFragment = () => {
        lifetime.abort();
        resize.disconnect();
        cancelAnimationFrame(alignmentFrame);
        ScrollTrigger.removeEventListener("refresh", align);
      };
      for (const input of ["wheel", "pointerdown", "touchstart", "keydown", "popstate"]) {
        window.addEventListener(input, releaseFragment, { passive: true, signal: lifetime.signal });
      }
      void document.fonts.ready.then(align);
      align();
    }
    if (!restoring) watchFragment();
    window.addEventListener("hashchange", watchFragment);
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const lenis = instance.current;
        if (changed && lenis) {
          lenis.stop();
          lenis.start();
        }
        ScrollTrigger.refresh();
        lenis?.resize();

        // The homepage pin can add height after the router's initial fragment scroll.
        const hash = location.hash;
        const section = hash === "#architecture" || hash === "#configurations"
          ? document.getElementById(hash.slice(1)) : null;
        if (changed && !restoring && !hash) {
          window.scrollTo({ top: 0, behavior: "instant" });
          lenis?.resize();
        }
        if (changed && !restoring) (section ?? document.getElementById("main"))?.focus({ preventScroll: true });
      });
    });
    return () => {
      window.removeEventListener("hashchange", watchFragment);
      releaseFragment();
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    function scrollTop() {
      document.getElementById("main")?.focus({ preventScroll: true });
      if (instance.current) {
        instance.current.resize();
        instance.current.scrollTo(0);
      } else {
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
      }
    }
    function backToTop(event: MouseEvent) {
      if (!(event.target instanceof Element) || !event.target.closest("[data-back-to-top]") ||
          event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== "#top") history.pushState(null, "", "#top");
      scrollTop();
    }
    document.addEventListener("click", backToTop);
    window.addEventListener("site-scroll-top", scrollTop);
    return () => {
      document.removeEventListener("click", backToTop);
      window.removeEventListener("site-scroll-top", scrollTop);
    };
  }, []);

  return null;
}
