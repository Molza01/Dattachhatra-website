"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { legacyAnchors } from "@/data/site-routes";

export function LegacyRoute() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (pathname !== "/") return;
    function redirectFragment() {
      const route = legacyAnchors[location.hash];
      if (route) router.replace(route);
    }
    redirectFragment();
    window.addEventListener("hashchange", redirectFragment);
    return () => window.removeEventListener("hashchange", redirectFragment);
  }, [pathname, router]);

  return null;
}
