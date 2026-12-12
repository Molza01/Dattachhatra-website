"use client";

import { gsap, useGSAP } from "@/lib/motion";

export function OverviewReveal() {
  useGSAP(() => {
    const overview = document.getElementById("overview");
    if (!overview || overview.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-overview-reveal]", {
        opacity: 0.35,
        y: 22,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: overview, start: "top 88%", once: true },
      });
    });

    return () => media.revert();
  });

  return null;
}
