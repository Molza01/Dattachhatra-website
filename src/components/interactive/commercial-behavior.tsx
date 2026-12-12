"use client";

import { gsap, useGSAP } from "@/lib/motion";

export function CommercialBehavior() {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      for (const frame of document.querySelectorAll("[data-commercial-motion]")) {
        const image = frame.querySelector("img");
        if (!image) continue;
        gsap.fromTo(image, { scale: 1.026, yPercent: -.55 }, {
          scale: 1.045, yPercent: .55, ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    });
    return () => media.revert();
  });

  return null;
}
