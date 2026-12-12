import { fileURLToPath } from "node:url";

import { prototypeRobots } from "./src/lib/seo.mjs";

/** @type {import("next").NextConfig} */
const nextConfig = {
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  experimental: {
    // An older dev cache kept returning a missing result for an existing Tailwind CSS import.
    turbopackFileSystemCacheForDev: false,
  },
  outputFileTracingExcludes: {
    "/*": [".phase2-work/**/*", ".phase4-work/**/*", ".phase5-work/**/*", ".phase51-work/**/*", ".hero-cdn-work/**/*"],
    "next-server": [".phase2-work/**/*", ".phase4-work/**/*", ".phase5-work/**/*", ".phase51-work/**/*", ".hero-cdn-work/**/*"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: prototypeRobots }],
      },
      {
        source: "/frames/hero/:variant/:frame",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
