"use client";

import { gsap, useGSAP } from "@/lib/motion";

export function EditorialMotion() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-editorial-reveal]").forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;

        gsap.from(element, {
          opacity: 0.78,
          y: 14,
          duration: 0.62,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: element, start: "top 91%", once: true },
        });
      });
    });

    media.add("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLImageElement>("[data-editorial-parallax]").forEach((image) => {
        gsap.fromTo(image, { scale: 1.045, yPercent: -1.4 }, {
          yPercent: 1.4,
          ease: "none",
          scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    return () => media.revert();
  });

  return null;
}
