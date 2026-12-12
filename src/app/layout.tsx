import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/manrope";

import { SmoothScroll } from "@/components/interactive/smooth-scroll";
import { LegacyRoute } from "@/components/layout/legacy-route";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { project } from "@/data/project";
import { prototypeRobots } from "@/lib/seo.mjs";

import "./globals.css";

export const metadata: Metadata = {
  title: `${project.name} | ${project.city}`,
  description: project.description,
  robots: prototypeRobots,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteNavigation />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <SmoothScroll />
        <LegacyRoute />
      </body>
    </html>
  );
}
