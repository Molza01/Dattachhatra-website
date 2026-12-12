import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([".next/**", "out/**", "next-env.d.ts", ".npm-cache/**", ".phase1-work/**", ".phase2-work/**", ".phase4-work/**", ".phase5-work/**", ".phase51-work/**", ".hero-cdn-work/**"]),
]);
