# Dattachhatra Commercial Tower development instructions

- Read `PROJECT_PLAN.md`, `PROJECT_STATUS.md` and `ASSET_MANIFEST.md` before changing the application. Work only on the approved phase, update the documentation at each boundary and wait for approval before advancing.
- Preserve the supplied `resources/` directory. Write web derivatives to `public/` or use local, ignored inspection output. Keep the evening render’s source dimensions and crop for tower explorer alignment. Ask before generating replacement imagery or making destructive changes.
- Use the approved project name, palette and typefaces. Keep typical page content in server components, and isolate the canvas, motion controls, selector, lightbox and form where client state is needed.
- Use Dattachhatra Commercial Tower as the sole project identity in interface content, metadata and documentation. Add agency branding, developer credits or agency contact details only on explicit request.
- Use verified project facts. Describe proposed spaces as proposed and show conceptual imagery with a clear caption. Use illustrative zones until an official floor schedule is available. Leave unverified dimensions, configurations, availability, pricing, regulatory details, dates, contacts and locations out of public-facing content.
- Preserve keyboard access, responsive image dimensions, touch alternatives, visible focus and reduced-motion fallbacks. Test hero scrubbing, media budgets and SVG alignment on representative viewports once implemented.
- Keep the pitch prototype noindex. Explicit approval is required for public deployment or indexing. Keep enquiry submissions in a clearly labelled demo flow until the client authorizes an integration.
- Use the project’s npm scripts for lint, type checks and the production build. Record measured outcomes, pending checks and assumptions in `PROJECT_STATUS.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
