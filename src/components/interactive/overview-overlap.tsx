"use client";

import { useEffect, useRef, type ReactNode } from "react";

import styles from "./overview-overlap.module.css";

export function OverviewOverlap({ children }: { children: ReactNode }) {
  const stack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = stack.current;
    const overview = wrapper?.querySelector<HTMLElement>("#overview");
    if (!wrapper || !overview || typeof ResizeObserver === "undefined") return;

    // Keep the bottom of a tall introduction reachable before it sticks.
    const observer = new ResizeObserver(() => {
      wrapper.style.setProperty("--overview-height", `${overview.getBoundingClientRect().height}px`);
    });
    observer.observe(overview, { box: "border-box" });

    return () => {
      observer.disconnect();
      wrapper.style.removeProperty("--overview-height");
    };
  }, []);

  return <div className={styles.stack} ref={stack}>{children}</div>;
}
