"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

// The shared menus are visible on every route. Warm the chosen route on intent.
export function NavigationLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const [intent, setIntent] = useState(false);
  return <Link {...props} href={href} prefetch={intent ? null : false}
    onPointerEnter={() => setIntent(true)} onFocus={() => setIntent(true)}
    onNavigate={(event) => {
      if (href !== location.pathname || location.search) return;
      event.preventDefault();
      if (location.hash) history.pushState(null, "", href);
      window.dispatchEvent(new Event("site-scroll-top"));
    }} />;
}
