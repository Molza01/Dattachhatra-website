# Dattachhatra Commercial Tower

Client-pitch prototype for Dattachhatra Commercial Tower in Nashik, Maharashtra. The prototype includes a scroll-controlled desktop opening, a static opening on touch devices and with reduced motion, a project overview, The Soul of Nashik, Architectural Excellence and a procedural CSS 3D tower explorer, commercial presentations, gallery and demonstration enquiry. See [project status](PROJECT_STATUS.md) for verification and review screenshots.

## Local preview

Use Node.js 24 LTS and npm. Start from the project root. On Windows, `npm.cmd` can replace `npm` if PowerShell restricts script shims.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use a desktop browser with a mouse or trackpad to scrub the film, or open [Explore Tower](http://localhost:3000/explore-tower) for the interactive model and commercial configurations. [Architecture](http://localhost:3000/#architecture) goes to the final section on the overview. The shared navigation links to Showrooms, Offices, Gallery, Location and Enquiry.

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

Use a separate terminal for the production preview after the build. To check the noindex header at runtime, run `curl -I http://localhost:3000` and look for `X-Robots-Tag: noindex, nofollow`. The server layout sets the same directives through Next.js page metadata.

## Asset processing

- Treat `resources/` as the read-only source library. The [asset manifest](ASSET_MANIFEST.md) records source measurements and served filename mappings.
- The Phase 1 copies are already-compressed WebP. Copy using the manifest’s mapping and compare SHA-256 hashes with `Get-FileHash`. Avoid re-encoding masters on every setup. Supply image sizes and dimensions to `next/image` so the server can generate delivery variants.
- Keep the evening render’s 1600 × 1105 uncropped file as the static architectural reference. Orbital SVG coordinates use the native video raster. The hero source is `resources/videos/hero.mp4`. The production route uses generated WebP files and the [frame manifest](public/frames/hero/manifest.json).

FFmpeg and FFprobe are needed for regeneration. Use executables on PATH or set `DATTACHHATRA_FFMPEG` and `DATTACHHATRA_FFPROBE` to both executable paths. In PowerShell, a workspace-local copy can be selected with the commands below.

```powershell
$env:DATTACHHATRA_FFMPEG = (Resolve-Path '.phase2-work/tool-bin/ffmpeg.exe').Path
$env:DATTACHHATRA_FFPROBE = (Resolve-Path '.phase2-work/tool-bin/ffprobe.exe').Path
npm.cmd run media:hero -- --evaluate
npm.cmd run media:hero -- --fps 15 --quality 82
```

`--evaluate` compares the 12, 15 and 24 fps desktop sequences and an 8 fps square trial under the ignored `.phase2-work/` directory. The chosen sequence can be published with `--publish-from <candidate-directory>` and matching `--fps` and `--quality` values. The default command generates the 15 fps sequence and two posters under `public/`. Deploy the standard Next.js output and `public/`. The local `.phase2-work/` directory is ignored by Git, excluded from file tracing and outside the served media tree.

## Archived Phase 4.1 tower technical review

Run `node .phase4-work/prototype/server.mjs` and open [localhost:4141](http://127.0.0.1:4141). The review is loopback-only. The region selector, frame slider and polygon toggles sit beneath the preview. The [technical report](.phase4-work/TECHNICAL_REPORT.md) records measurements and known limitations. The prototype and orbit frames are outside the homepage and production output. The integrated CSS 3D explorer supersedes this candidate and needs only the main website server.

## Known limitations

- The desktop frame loader prioritizes the current scroll position and uses the nearest decoded frame when necessary. A fast fling on a slow connection can skip detail between decoded frames. Phones, tablets, reduced-motion users and browsers reporting a data-saving preference use the poster.
- Showrooms, Offices and Location each open a dedicated page. Retail and workspace enquiry links carry a validated interest category in the URL. Enquire Now opens the client-side demonstration form, which validates entries locally without transmitting them. The tower model and its five space categories are illustrative and await an official floor schedule.
- Official plans, project-specific contact details, precise location and asset usage confirmations are pending. The lobby supplied in the workspace depicts another property.

See the [implementation plan](PROJECT_PLAN.md) and [development instructions](AGENTS.md).
