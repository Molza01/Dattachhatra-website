# Project status

## Phase 5.1 ? Seven-page presentation

Phase 5 received visual approval. Phase 5.1 is ready for personal review at [localhost:3000](http://localhost:3000).

| Destination | Approved content |
| --- | --- |
| `/` | Cinematic hero, project introduction, The Soul of Nashik and Architectural Excellence. Architecture links to `/#architecture`. |
| `/explore-tower` | Procedural CSS 3D tower followed by commercial configurations at `#configurations`. |
| `/showrooms` | Retail editorial and retail enquiry link. |
| `/offices` | Workspace selector and enquiry link for the current selection. |
| `/gallery` | Seven existing images, four filters and the full-screen viewer. |
| `/location` | Nashik presentation and its conceptual imagery disclosure. |
| `/enquiry` | Evening render and the local demonstration form. |

### Shared layout and navigation

The root layout owns one fixed header, skip link, main landmark, footer and smooth-scroll provider. Each dedicated page reuses the approved section components, adds fixed-header clearance and has a unique title and one primary heading. The dedicated content fades from 83% to full opacity in 360 ms. Reduced motion bypasses the fade. The overview keeps its approved opening. The header and footer stay mounted.

Overview and Architecture share the homepage. The header uses the architectural section's viewport position to set a single current destination. Other titles follow the pathname. Enquire opens `/enquiry`. The mobile dialog closes on selection. Ordinary route links open at the top, explicit fragment links account for fixed-header clearance, and Back to Top stays on the current route. The footer also links directly to the configurations. The shared menu warms a route on pointer or keyboard intent. Other links retain Next.js prefetch defaults.

The layout retains the existing responsive Lenis instance, ticker and wheel settings. Route effects refresh ScrollTrigger and Lenis measurements after the new content mounts. Explicit fragment positioning accounts for the hero pin and late layout changes and yields on user input. History traversals preserve scroll restoration. The hero, editorial motion and commercial parallax retain component-scoped cleanup. The tower uses CSS transitions. A viewer's native dialog and its CSS scroll lock leave the document with their owning page.

Old home fragments for tower-explorer, showrooms, offices, configurations, gallery, location, enquiry and enquiries use client-side history replacement. Fragment migration requires JavaScript. Home fragments for architecture and tower-preview still point to their original content. Direct route URLs render on the server.

Retail, modern office, co-working and corporate office CTAs pass only `retail-showrooms`, `modern-offices`, `coworking-spaces` or `premium-corporate-offices` in the interest parameter. The server validates it before initializing the form. Missing, unknown and repeated values use the original blank state. Manual selection remains available. The form still validates locally.

### Verification

- ESLint, TypeScript and the production build passed. Six public pages prerender statically. Enquiry reads query parameters on the server. All seven returned 200, inherited noindex/nofollow and had route-specific titles.
- Development and production Chrome checks covered all seven routes at 1920 ? 1080, 1440 ? 900, 1366 ? 768, 768 ? 1024 and 390 ? 844. Each route had exactly one header, footer and H1, the expected section IDs, header clearance and no horizontal overflow. The desktop menu also fit at 1100 px.
- All 56 desktop source-page/menu-destination combinations passed, including active state. All eight mobile menu destinations passed. Verified the logo, all footer destinations, Back to Top, direct fragment entry and reload, eight legacy aliases, keyboard menu focus, Escape and same-document navigation. Direct and repeated entry to both architectural anchors was also exercised in development.
- Homepage regression checks passed for wheel-driven forward/reverse frames, stationary canvas, pin/release, reduced motion, simulated frame failure and touch posters. The three desktop production openings each requested five hero frames totaling 442,696 encoded bytes. Dedicated direct entries requested zero hero sequence frames. Orbital media requests were zero.
- The introduction, four chapters and architecture matched the earlier static geometry, text and style comparison at all five sizes. Desktop overlap measurements covered five progress points and reversed naturally. Mobile, reduced-motion and script-disabled flow remained readable.
- The tower passed all five sizes, all five levels, full-model bounds, four-face highlights, hover, direct touch, rotation beyond 360?, interrupted motion, keyboard selection and reset. The final interaction run reported zero tower layout-shift entries. Automated element screenshot runs also produced shift entries during capture; those are excluded from the interaction-only measurement.
- Production commercial regressions passed at all five sizes for imagery, workspace and configuration selections, contained images, both viewers, seven gallery items and all filters, keyboard navigation, Escape/focus return, validation and demo confirmation. All four enquiry CTA mappings, direct valid and invalid queries, refresh, manual changes and history were checked. The submission checks observed no outgoing submission or persisted demo identity. Leaving either open viewer through browser history released scroll locking.
- Four cycles away from a partially scrubbed homepage and back restored the prior scroll position. Each returned desktop homepage had one pin and each office page had zero. Post-GC JavaScript heap samples ranged from 7.86 to 8.08 MB over those cycles. This short sample does not establish long-session memory usage. The 56-combination production run reported zero page errors or failed requests and a median of 170 ms from automated link click to a visible destination heading. This includes browser automation time.

### Cold opening and preservation

| 1440 ? 900 local production opening | Approved single page | Seven-page version |
| --- | ---: | ---: |
| Mounted main sections with IDs | 11 | 4 |
| JavaScript responses / transferred bytes | 6 / 205,978 | 11 / 217,041 |
| Image responses / transferred bytes | 7 / 560,314 | 6 / 534,316 |
| Desktop hero pins | 1 | 1 |

The same cold-browser probe sampled resources about 1.7 seconds after opening. The shorter homepage transferred 11,063 additional script bytes in this sample. Commercial components and their imagery stayed off the opening homepage. Timing, route prefetch and responsive encodes affect these local measurements. No field performance benchmark was performed.

SHA-256 comparisons covered 386 prior source and asset files. All 20 source resources and all 320 public files matched. The other differences were the 21 source integration files listed below. Another 102 archived Phase 4.1 files matched their prior hashes. The asset manifest was preserved. The previously absent fourth office image and the supplied office configuration's interior perspective remain documented under Phase 5.

### File accounting

| Files | Reason and effect |
| --- | --- |
| Added `src/app/{explore-tower,showrooms,offices,gallery,location,enquiry}/page.tsx` | Lightweight routes compose approved sections and supply document titles. Enquiry validates its query. |
| Added `src/components/layout/{route-content.tsx,route-content.module.css,navigation-link.tsx,legacy-route.tsx}` and `src/data/{site-routes,enquiry-interest}.ts` | Header clearance, reduced-motion-aware entry, menu prefetch and same-page behavior, legacy fragments, typed navigation and interest mapping. |
| `src/app/{layout,page}.tsx`, `src/components/layout/{site-navigation,site-footer}.tsx`, `src/app/styles/navigation.css` | Shared shell, four-section overview, routed header/footer and accessible current states. |
| `src/components/interactive/{smooth-scroll,commercial-behavior}.tsx` | Route/anchor lifecycle and removal of old homepage-only link handling. |
| `src/components/sections/{cinematic-hero,project-overview}.tsx` | Existing tower and enquiry links now point to the dedicated pages. |
| `src/components/sections/{tower-explorer.tsx,tower-explorer.module.css}`, `src/components/interactive/tower-controls.tsx` | Standalone heading hierarchy with matching typography, removal of the obsolete tower anchor listener. |
| `src/components/sections/{commercial-editorial.tsx,commercial.module.css,showrooms.tsx,location.tsx,enquiry.tsx}` | Route headings and matching style selectors, appropriate lead-image loading and CTA/form integration. |
| `src/components/interactive/{commercial-selector,gallery-browser,enquiry-form}.tsx`, `src/data/commercial.ts` | Workspace interest, image loading, heading hierarchy, validated initial form selection and shared interest type. |
| `.gitignore`, `eslint.config.mjs`, `next.config.mjs` | Exclude the local review workspace from Git, lint and production file tracing. |
| `PROJECT_STATUS.md`, `PROJECT_PLAN.md`, `README.md` | Route architecture, verification, review and local preview instructions. |

### Review and limitations

[Desktop and mobile captures](.phase51-work/review/) include each route, configurations, the mobile menu and the homepage ending at its footer. [Navigation recording](.phase51-work/review/navigation.mp4) runs approximately 11 seconds. [Baseline](.phase51-work/before.json), [final cold opening](.phase51-work/after-isolated.json), [route matrix](.phase51-work/production/route-matrix.json), [navigation measurements](.phase51-work/navigation-results.json) and [source inventory comparison](.phase51-work/files.json) are local review artifacts.

Tablet and phone checks used Chrome emulation. Physical devices and other browser engines were outside the measured sample. Development Chrome also emitted an LCP loading hint for a secondary showroom image during scripted mobile scrolling. The secondary image retains lazy loading. The production interaction suite passed.

The earlier interrupted development command exited successfully. The user-level graph hooks contain shell operators that fail to parse in Windows PowerShell 5.1, and this project directory has no Git repository. The available hook log contains no entry matching the reported interruption, so its exact exit-code cause remains unconfirmed. Hook configuration was left intact. The main preview remains on port 3000. The existing loopback prototype on 4141 is independent.

Phase 5.1 awaits personal visual approval. Subsequent phases and deployment remain pending.


## Phase 5 · Commercial experience and demonstration enquiry

The client approved Phase 4. The homepage now continues from the CSS 3D tower explorer into Premium Retail & Showrooms, Offices & Co-working Spaces, Commercial Configurations, Architectural Gallery, Location & Connectivity, Property Enquiry and the site footer. The approved hero, tower geometry, Nashik overlap, architecture presentation and navigation styling are preserved.

### Assets and presentation

The six supplied Phase 5 WebPs are verified in [the asset manifest](ASSET_MANIFEST.md#phase-5-commercial-and-location-imagery). The source folder is `resources/locations/`. The new public copies total 1,771,260 bytes and match the source hashes. Next.js Image serves responsive derivatives. The workspace selector uses the three existing office images because `office-interior-04.webp` was absent. The supplied `office-configuration.webp` shows an interior perspective and is captioned accordingly. The two supplied isometric configurations use contain sizing. The unrelated lobby remains excluded.

The showroom and configuration spreads use warm ivory. Workspaces, location and enquiry use midnight or architectural-blue surfaces. Two restrained desktop scroll-linked image transforms are scoped to the lead retail and location images. Selectors retain the preceding image until its replacement has loaded, then fade it in. Reduced motion disables these effects. No additional sections pin during scrolling.

The gallery provides four filters and seven unique items. The shared native image viewer provides close, previous and next controls, keyboard arrows, Escape, focus restoration, background scroll lock, captions and an image-position indicator. Viewer-sized images are requested only when the viewer opens. Location imagery is explicitly conceptual and contains no property map or distance claims.

The demonstration form supports retail and workspace CTA prefill, manual interest changes, inline validation and a local confirmation. It performs no submission request and stores no personal information persistently. The original navigation styling is preserved. Existing space and location links land on the new sections. Enquire opens the new form, and the legacy overview notice now links there. The footer provides the full page navigation and Back to Top. A scoped bridge reuses the existing desktop Lenis instance for these links and retains native scrolling on touch and reduced-motion sessions.

### Verification and scope

- ESLint, TypeScript and the production build passed. The development page is available at `http://localhost:3000`.
- Browser interaction checks covered 1920 × 1080, 1440 × 900, 1366 × 768, 768 × 1024 and 390 × 844. They exercised repeat selector changes, contained images, gallery filtering, both viewers, form prefills and validation, responsive navigation, footer anchors, reduced motion and static content with scripts disabled. Tablet and phone checks used Chrome emulation.
- The opening viewport requested zero Phase 5 images. Orbit media requests remained zero. The production hero continued to request five desktop opening frames totaling 442,696 bytes. No horizontal overflow, unexpected Phase 5 layout-shift entries or browser console errors were reported in the final Phase 5 browser run. The scripted Phase 5 interaction paths transferred about 0.33–1.59 MB of retail, office, configuration and location encodes, depending on viewport. The details panel and form reserve space for changes.
- SHA-256 matched all 463 protected baseline files, including the old assets and Phase 4.1 prototype. Chrome hero, sticky overlap, editorial and tower suites passed. Local test copies account for the authorized new space anchors and the replaced enquiry sentence. Noindex and nofollow remain in the homepage response.

### Files and review

- Added `src/data/commercial.ts`, `src/components/interactive/{commercial-behavior,commercial-lightbox,commercial-selector,enquiry-form,gallery-browser}.tsx`, `src/components/layout/site-footer.tsx`, and `src/components/sections/{commercial-editorial,showrooms,offices,configurations,gallery,location,enquiry}.tsx` with `commercial.module.css`.
- Added the three configuration and three location master copies listed in the asset manifest.
- Updated `src/app/page.tsx`, `src/components/interactive/smooth-scroll.tsx`, `src/components/layout/site-navigation.tsx` and `src/components/sections/project-overview.tsx` for integration only. Updated `.gitignore`, `eslint.config.mjs` and `next.config.mjs` to exclude the review workspace, plus `PROJECT_PLAN.md`, `PROJECT_STATUS.md`, `ASSET_MANIFEST.md` and `README.md`.
- Review captures in [.phase5-work/review/](.phase5-work/review/) cover [retail](.phase5-work/review/retail.png), [workspaces](.phase5-work/review/workspace-0.png), [configuration](.phase5-work/review/configuration-0.png), [expanded configuration](.phase5-work/review/configuration-expanded.png), [gallery](.phase5-work/review/gallery.png), [filtered gallery](.phase5-work/review/gallery-filtered.png), [lightbox](.phase5-work/review/gallery-lightbox.png), [location](.phase5-work/review/location.png), [enquiry](.phase5-work/review/enquiry.png), [validation](.phase5-work/review/enquiry-validation.png), [confirmation](.phase5-work/review/enquiry-confirmation.png), [footer](.phase5-work/review/footer.png) and [mobile enquiry](.phase5-work/review/mobile-enquiry.png). Alternate workspace and configuration selections and additional mobile captures are in the same directory. See the [full homepage overview](.phase5-work/review/homepage-overview.png) and [interaction recording](.phase5-work/review/phase5-interaction.mp4).

Phase 5 awaits explicit visual approval. Phases 6 and 7 and deployment have not started.

## Phase 4 · Procedural CSS 3D tower explorer

The client approved a procedural CSS architectural maquette after the Phase 4.1 orbital prototype validated frame-based playback but constrained camera movement to the recorded arc. The new explorer is integrated immediately below Architectural Excellence at `#tower-explorer`. The hero and navigation Explore Tower links open it. The Architecture link and existing evening render anchor remain intact. Desktop navigation uses a scoped command to the existing Lenis instance. Touch and reduced-motion sessions use the browser's scroll path. Global scroll settings and the hero implementation were preserved.

### Model and interaction

- The model has four opposing façades, independent glazed level volumes, narrow metallic spandrels, a two-tier foundation, a roof slab and an inset rooftop volume. Model proportions use 166 × 114 design units, a 66-unit street storey and four 50-unit commercial storeys. These dimensions and the five proposed categories are illustrative.
- Warm storefront panels, wider glazing and display plinths distinguish the showroom level. Upper levels use blue-gray glazing, mullions and different desk silhouettes for modern offices, co-working, corporate and premium offices.
- The overview opens at 35° yaw, −9° tilt and 0.87 scale. Each different selection advances 65° from the current rendered pose and moves toward the selected level at 0.98 scale. CSS interpolates the transform over 1.6 seconds with cubic-bezier(.22, .8, .2, 1). Reset takes the shortest equivalent path to the overview. Motion is input-driven and reduced-motion mode changes pose immediately.
- Hover previews an entire level without moving the camera. Clicking or tapping a façade selects all four faces and updates pressed-state buttons and an accessible status announcement. The details panel reserves the height of its tallest entry. Small screens stack the stage, controls and details. The front elevation is the CSS fallback when preserve-3d is unavailable.
- The production explorer makes no requests for orbit media, uses no new dependencies or renderer, and performs no per-frame React state updates. The Phase 4.1 video, extracted frames, calibration files and prototype are preserved outside the production application.

### Verification

- ESLint, TypeScript and production build passed. Chrome tested 1920 × 1080, 1440 × 900, 1366 × 768, 768 × 1024 and 390 × 844. Checks included the complete default model, five controls, direct mouse and touch selection, stationary hover, keyboard selection, all-face highlights, information changes, vertical focus, zoom, rotation beyond 360°, interruption, reset and reduced motion.
- No orbital network requests, model layout shifts or horizontal overflow were observed in the production explorer checks. CSS supplies the geometry and transitions. GPU frame rate and physical-device performance were not measured.
- The existing production hero, sticky-overlap and editorial suites passed. Local copies of the hero and editorial suites assert the newly authorized Explore Tower destination. SHA-256 matched 452 protected baseline files, including the hero rendering and frames, the sticky overlap, the Architectural Excellence section and the preserved orbital prototype.

### Files and review

- Added `src/data/tower-explorer.ts`, `src/components/sections/tower-explorer.tsx`, `src/components/sections/tower-explorer.module.css`, `src/components/interactive/tower-model.tsx` and `src/components/interactive/tower-controls.tsx`.
- Updated `src/app/page.tsx`, `src/components/sections/cinematic-hero.tsx`, `src/components/layout/site-navigation.tsx` and `src/components/interactive/smooth-scroll.tsx` for integration and CTA routing. Updated `PROJECT_PLAN.md`, `PROJECT_STATUS.md`, `ASSET_MANIFEST.md` and `README.md`.
- Open [localhost:3000/#tower-explorer](http://localhost:3000/#tower-explorer) or use Explore the Tower. Captures include [desktop overview](.phase4-work/css-tower/review/desktop.png), [ground level](.phase4-work/css-tower/review/ground.png), [level 01](.phase4-work/css-tower/review/modern.png), [level 02](.phase4-work/css-tower/review/coworking.png), [level 03](.phase4-work/css-tower/review/corporate.png), [level 04](.phase4-work/css-tower/review/premium.png), [beyond 360°](.phase4-work/css-tower/review/beyond-360.png) and [mobile](.phase4-work/css-tower/review/mobile.png). The [interaction recording](.phase4-work/css-tower/review/tower-interaction.mp4) shows three selections and reset.
- The model is a client-presentation concept. An official architectural model, confirmed floor schedule and physical-device review remain pending.

The client explicitly approved Phase 4 before authorizing Phase 5.

## Phase 4.1 · Orbital validation and isolated explorer

The client approved Phase 3.2 and authorized a local technical prototype. FFprobe verified `resources/videos/tower-orbit.mp4` at 1120 × 720, 24 fps, 96 frames and four seconds. Both source videos and all 354 baseline files under source and public media matched SHA-256. The orbit is conceptual and limited to a partial arc. The cropped roof, uppermost glazing and ambiguous bays are excluded from selection.

The complete local quality-84 WebP candidate is 7,889,056 bytes with an 81,726-byte poster. Nine calibration frames support eight illustrative bands with two glazed faces each. All 1,536 polygons passed convexity and raster-bound checks. Two illuminated bands measured 8 px p95 sampled offset in native coordinates. Selection, interruption, forward and reverse, reset, shared Canvas/SVG transforms and input fallbacks passed Chrome checks at the five target viewport sizes.

ESLint, TypeScript and the production build passed. The homepage hero and editorial regressions passed. The overlap regression passed on development and production with a longer startup and idle-settle wait in the local test copy. The application and navigation are unchanged. The candidate media and debug controls remain on a separate loopback server. Start it with `node .phase4-work/prototype/server.mjs` and open [the technical review](http://127.0.0.1:4141).

See the [technical report](.phase4-work/TECHNICAL_REPORT.md), [source contact sheet](.phase4-work/contact-sheet.png), and [review captures](.phase4-work/review/). The later approved CSS 3D strategy superseded this integration proposal.

## Phase 3.2 · Sticky overlap into The Soul of Nashik

The client requested a single overlapping transition in place of the Phase 3.1 presentation effects. The Nashik markup and shared editorial motion files match the saved Phase 3 versions byte for byte. This removes the Phase 3.1 masks, directional reveals, line and chapter staggers, and stronger parallax. The original quiet Phase 3 reveals and parallax are back.

Only the project introduction and Nashik share the new stacking wrapper. CSS holds the introduction once its lower edge reaches the viewport bottom. The following section retains its normal height and flows above the introduction, underneath the fixed navigation. A ResizeObserver supplies the introduction height to the sticky offset, keeping the lower introduction content reachable at shorter viewport heights. The wrapper adds no scroll distance and uses the existing Lenis instance and scroll configuration. The new transition has no ScrollTrigger or scroll listener.

Touch and smaller viewports, reduced motion, and JavaScript-disabled sessions use normal flow. The introduction also stays in flow while it contains focus, so keyboard users and anchor destinations remain visible. Physical phone and tablet checks are pending; this phase used Chromium emulation.

The supplied 21st.dev preview URL was unavailable. Its sticky stacking pattern was adapted from the supplied example and the component author’s companion page. [UI Layouts Smooth Scroll](https://www.ui-layouts.com/components/smooth-scroll)

### Verification

- ESLint, TypeScript and production build passed. The development server returned HTTP 200.
- Chrome development and production tests passed at 1920 × 1080, 1440 × 900, 1366 × 768, 768 × 1024 and 390 × 844. Desktop verified forward and reverse overlap, stationary positioning, stacking order, scroll idle and anchor visibility. Tablet and phone retained normal flow. All four chapter images loaded and the architecture section remained reachable. No cultural or overview layout shifts, horizontal overflow or browser errors appeared in the overlap tests.
- Phase 3 static geometry, typography, content and image crops matched the approved baseline at all five sizes. SHA-256 matched 348 locked files. The hero suite passed on development and production, including forward and reverse, idle, pinning and release, mobile and reduced-motion poster behavior, and simulated frame failure. The production opening requested five frames totaling 442,696 bytes.
- The existing Phase 3 production browser suite passed, including lazy images, restored editorial reveals, desktop parallax, architecture anchors and the noindex checks.

### Files and review

- Added `src/components/interactive/overview-overlap.tsx` and `src/components/interactive/overview-overlap.module.css`.
- Updated `src/app/page.tsx` to scope the transition. Restored `src/components/interactive/editorial-motion.tsx` and `src/components/sections/nashik-culture.tsx` from the approved Phase 3 copies. Updated `PROJECT_STATUS.md`.
- Reversible Phase 3.1 copies and pre-change hashes are in ignored `.phase2-work/phase32-baseline/`.
- Production captures at 1440 × 900 show [0%](.phase2-work/phase32-review/overlap-000.png), [25%](.phase2-work/phase32-review/overlap-025.png), [50%](.phase2-work/phase32-review/overlap-050.png), [75%](.phase2-work/phase32-review/overlap-075.png) and [100%](.phase2-work/phase32-review/overlap-100.png) coverage below the navigation.

The client explicitly approved Phase 3.2 before authorizing Phase 4.1.

## Phase 3.1 · The Soul of Nashik motion refinement

The client approved the Phase 3 design and authorized motion changes inside The Soul of Nashik. Phase 3 animated whole text groups and figures over 620 ms from 78% opacity with a 14 px rise. Text, rules and imagery therefore tended to register as a single fade.

- The opening now stages the eyebrow and its existing rule, the two heading lines and the introduction. Chapter numbers, headings and body copy rise in sequence as border rules and image masks reveal. The closing statement uses the same line-by-line treatment.
- Desktop uses `power2.out`, an 840 ms fade per heading line, a 920 ms heading lift, 720 ms text reveals, a 110 ms stagger and up to 22 px of text travel. The masks clear in 1.08 s from the side nearest the copy or vertically for the panoramic view.
- Tablets and phones use a 480 ms text reveal, a 520 ms heading fade, a 580 ms heading lift, an 80 ms stagger, 12 px of travel and a shallow vertical mask that clears in 620 ms. Stacked copy and figures start as they reach the viewport.
- One-shot reveals begin at 89% of viewport height and detach at entry. They keep completed content visible on reverse scroll and leave fully skipped groups readable. The two existing desktop parallax images retain the 1.045 scale, with travel increased from ±1.4% to ±1.9%. Reduced motion and server-rendered fallbacks present static content.

### Verification

- ESLint, TypeScript and production build passed. Development returned HTTP 200.
- Chrome checks passed on development and production at 1920 × 1080, 1440 × 900, 1366 × 768, 768 × 1024 and 390 × 844. Tested the entrance stagger, all four masks, the closing reveal, normal and fast wheel scrolling, reverse stability, reduced motion and disabled JavaScript. Chrome recorded zero cultural layout-shift entries and no unexpected console errors. The desktop parallax images covered their containers at the sampled positions.
- Static geometry, copy, fonts, colors and image cropping matched the approved production baseline at all five sizes. SHA-256 matched all 349 locked files, including the architectural showcase, introduction, navigation, hero and assets. The existing architecture reveal settings were preserved. The hero regression suite passed on production, including forward and reverse scrubbing, idle, pin release and fallback behavior.
- Only the two existing desktop parallax effects remain scroll-linked. Phone and tablet checks used emulation. No physical-device GPU or memory measurements were collected.

Changed `src/components/interactive/editorial-motion.tsx`, `src/components/sections/nashik-culture.tsx` and `PROJECT_STATUS.md`. Baseline copies, layout measurements and comparison captures are in ignored `.phase2-work/phase31-baseline/` storage.

The client reviewed Phase 3.1 and requested the sticky overlap correction in Phase 3.2.

## Phase 3 · The Soul of Nashik and Architectural Excellence

The client approved Phases 1, 2 and 2.1 and authorized Phase 3. The homepage now follows the ivory overview with a vineyard-green cultural section and an ivory architectural showcase.

- The Soul of Nashik moves through the Godavari riverfront, grape cultivation, Yeola Paithani weaving and the Sahyadri. Alternating columns, varied crop ratios and the full-width landscape give each chapter a distinct composition. On tablet and phone, chapter copy and figures follow a single reading column. All four supplied images are captioned as conceptual visuals.
- Architectural Excellence leads with the full, uncropped 1600 × 1105 evening render and follows it with the daylight view. Captions identify both as proposed development visualizations. Architecture links to the showcase heading, and Explore the Tower links to the evening figure. The original daylight preview remains in the overview.
- Both sections render on the server. Responsive Next.js Image elements use intrinsic dimensions and lazy loading. A small client component uses GSAP and ScrollTrigger for one-time opacity and position reveals and two restrained desktop parallax effects. Reduced motion displays static content.
- The cultural-to-commercial statement is editorial interpretation. The architectural copy describes visible features, and “Discover the Possibilities Within” sets up the later explorer. Physical phone and tablet interaction awaits review. This phase used Chrome emulation at those sizes.

Cultural source checks covered the Godavari’s spiritual traditions, the district’s grape economy and industries, Yeola’s Paithani weaving, and the Sahyadri geography. The project listing corroborates the architectural context. [Nashik culture and heritage](https://nashik.gov.in/en/tourism/culture-heritage/) · [Nashik district economy](https://nashik.gov.in/en/about-district/economy/) · [Yeola Paithani](https://zpnashik.maharashtra.gov.in/en/ps-yeola/) · [Nashik district geography](https://nashik.gov.in/en/about-district/) · [Project listing](https://rebcoindia.com/projects/dattachhatra-commercial-tower)

### Verification

| Check | Result |
| --- | --- |
| Project scripts | ESLint, TypeScript and production build passed. Next.js prerendered the homepage. Development returned HTTP 200. |
| Responsive browser checks | Development and local production passed in Chrome at 1920 × 1080, 1440 × 900, 1366 × 768, 768 × 1024 and 390 × 844. All six figures loaded on approach and none loaded in the initial viewport. Captions, render ratios, anchor targets, mobile menu focus, scroll reveals and desktop parallax passed. No horizontal overflow, chapter overlap or unexpected browser console errors. |
| Fallbacks and private preview | Chrome verified reduced-motion rendering, server-rendered section content with JavaScript disabled, and noindex and nofollow in both HTML and HTTP headers. |
| Approved hero regression | SHA-256 matched 336 baseline files covering source assets, public imagery and frames, hero and scroll code, navigation, layout and associated styles. The approved suite passed before integration on development and after integration on production. Desktop forward and reverse, idle, pin and release passed. The production opening requested five frames totaling 442,696 bytes. Touch and reduced-motion poster behavior and simulated frame failure passed. |

### Files and visual review

- Added `src/components/sections/nashik-culture.tsx`, `src/components/sections/architectural-excellence.tsx`, `src/components/sections/phase-three.module.css`, `src/components/interactive/editorial-motion.tsx` and `src/data/nashik-culture.ts`.
- Updated `src/app/page.tsx` and `src/components/sections/project-overview.tsx` for section order and anchor integration. Updated `README.md`, `ASSET_MANIFEST.md` and this status record.
- Production captures include the [cultural opening](.phase2-work/phase3-review/desktop-culture-opening.png), [heritage](.phase2-work/phase3-review/desktop-chapter-heritage.png), [growth](.phase2-work/phase3-review/desktop-chapter-growth.png), [craft](.phase2-work/phase3-review/desktop-chapter-craft.png), [horizons](.phase2-work/phase3-review/desktop-chapter-horizons.png), [cultural transition](.phase2-work/phase3-review/desktop-cultural-transition.png), [desktop architecture](.phase2-work/phase3-review/desktop-architecture.png), [mobile culture](.phase2-work/phase3-review/mobile-culture.png) and [mobile architecture](.phase2-work/phase3-review/mobile-architecture.png).

The client personally reviewed and approved the Phase 3 design before authorizing Phase 3.1 motion refinement.

## Phase 2.1 · Cinematic hero smoothness

The desktop hero now batches scroll and bitmap-ready updates into a single pending animation-frame draw. It holds the drawn frame when the cache has no frame between it and the current target. Decode completions at rest can still supply the exact requested frame if it was missing. Canvas resizing clears and redraws in the same callback. Rendering still uses one bitmap per draw.

The loader previously queued sparse anchors ahead of the third nearby frame and the first reverse neighbor. It now prioritizes those neighbors ahead of the anchors, gives the active target normal fetch priority (frame zero retains high priority), and skips decoding a response if its request was canceled after reading the body. Four concurrent requests, the 20-bitmap cache cap, sparse anchors and the opening request budget remain in place.

ScrollTrigger still pins for 2.6 viewport heights and maps actual scroll progress to the nearest integer frame index. At a 900 px viewport height each source frame spans about 7.8 px of scroll. Lenis still smooths scrolling after the pin, with native wheel input inside the pin. No scrub tween or autoplay was added. The source video, public media, mobile poster and reduced-motion behavior were preserved.

### Before and after

A local headless Chrome run at 1440 × 900 replayed identical slow, normal, fast, reverse and alternating wheel inputs with the browser cache disabled. The throttled pass used 150 ms latency and 1.6 Mbit/s downstream. Jumps in the table are between consecutive draws within the named input batch. These are single-run observations on a local development server.

| Observation | Before | After |
| --- | ---: | ---: |
| Local slow wheel draws / largest jump | 15 / 1 frame | 15 / 1 frame |
| Local normal wheel draws / largest jump | 32 / 10 frames | 32 / 4 frames |
| Local reverse wheel draws / largest jump | 12 / 4 frames | 12 / 4 frames |
| Local alternating wheel draws / largest jump | 8 / 11 frames | 9 / 13 frames |
| Local bitmap decode p95 | 36 ms | 30 ms |
| Local encoded frame bytes completed across the script | 18.97 MB | 19.31 MB |
| Throttled total draws / encoded frame bytes completed | 9 / 1.19 MB | 9 / 1.19 MB |
| Throttled largest normal wheel jump | 42 frames | 42 frames |

Both network profiles settled on frame 236 at scroll position 1848 and held that image across the idle assertion. Fast local wheel input can still skip source frames, and rapid reversals showed mixed results. Throttled reverse input had no decoded intermediate draws in this run. Physical trackpad feel remains pending personal review.

The existing 300-frame sequence was sufficient for this refinement. Phase 2 tested the 480-frame candidate at 34.59 MB versus 21.61 MB for the production sequence alone. The higher-rate candidate offered finer source steps and showed 221 vs. 250 distinct draws locally and 6 vs. 5 under throttling in that earlier test. Both use the same raster and would have the same roughly 70 MiB decoded pixel estimate at the current 20-bitmap cap, excluding canvas and browser overhead. The approved sequence and two posters still total 21,761,468 bytes.

### Verification and approval

- The project ESLint, TypeScript and production build scripts passed. Next.js prerendered the homepage. Development remained available at HTTP 200.
- Chrome passed on development and the local production preview at 1920 × 1080, 1440 × 900 and 1366 × 768. Tests covered forward and reverse motion, pinning and release, idle stability and anchor navigation. The production opening loaded five frames totaling 442,696 bytes.
- Chrome passed the poster and keyboard navigation checks at 768 × 1024 and 390 × 844. Reduced motion and simulated frame failure retained the usable poster fallback. The prototype noindex checks passed.
- Changed `src/components/interactive/hero-motion.tsx`, `src/lib/hero-frames.ts` and `PROJECT_STATUS.md`. Baseline copies, the wheel harness and browser captures are in ignored `.phase2-work/` storage.

The client personally approved Phase 2.1 before authorizing Phase 3.

## Phase 2 · Cinematic opening and project overview

The client authorized Phase 2. The shell reported Node.js 26.15.0 and npm 11.21.3. The installed dependency tree, the lockfile and an offline npm install dry run were checked. A named PostCSS export resolved the lint warning, and an explicit Turbopack root resolved the parent lockfile warning. Phase 1 lint, type checking and production build passed before Phase 2 implementation began.

### Implemented

- Full-viewport desktop hero pinned for 2.6 viewport heights. Native wheel input controls the pin directly. Lenis smooths desktop scrolling after the hero using the GSAP ticker. Touch and reduced-motion sessions use native scrolling and a poster.
- Server-rendered hero copy, three scene-dependent headlines, persistent CTA, scroll cue, film progress and visualisation captions. The first poster matches frame zero. The current frame follows scroll in both directions, and the heading follows the decoded frame when loading lags.
- Four concurrent frame requests, five initial frame candidates, a cache capped at twenty decoded bitmaps, sparse anchors, nearest-frame fallback and stale request cancellation. The hero uses an exact scroll index without a delayed scrub tween and retains the poster if enough frame requests fail. The canvas caps backing resolution at about 2.1 million pixels.
- Fixed desktop navigation, a keyboard-accessible native mobile dialog, skip link and valid overview anchors. Explore the Tower points to the architecture preview and Enquire Now opens an in-page notice until their dedicated features are approved.
- Warm ivory introduction with the supplied daylight render, approved project context and subtle reduced-motion-aware reveals. The lobby reference remains excluded.
- Prototype noindex and nofollow in rendered metadata and the HTTP response header. Versioned frame responses have an immutable cache header.

### Media comparison

FFprobe 9.1 confirmed 480 H.264 frames at 1280 × 720 and 24 fps over 20 seconds. FFmpeg 9.1 produced the public 300-frame desktop sequence at 15 fps, WebP quality 82 and compression level 5. The desktop sequence and two posters total 21,761,468 bytes. See [asset manifest](ASSET_MANIFEST.md) for full paths and byte counts.

The following observations come from one headless Chromium run per variant with cache disabled. The script used the site’s frame loader and simulated a full scrub over 4.2 seconds, followed by an 850 ms settle. The throttled profile used 150 ms latency and 1.6 Mbit/s downstream. Timings vary with host load and are separate from page performance metrics.

| Candidate | Full sequence | Distinct frames drawn locally | Distinct frames drawn throttled |
| --- | ---: | ---: | ---: |
| Desktop 12 fps | 17.39 MB | 196 | 5 |
| Desktop 15 fps | 21.61 MB | 250 | 5 |
| Desktop 24 fps | 34.59 MB | 221 | 6 |
| Mobile 8 fps | 6.81 MB | — | 7 |

The 15 fps sequence used 37.5% less storage than 24 fps and drew the most distinct frames in this local trial. The mobile sequence’s largest throttled jump covered about 2.9 seconds of source footage, so the site uses a 64,094-byte square poster on phone layouts. Fast scrubbing on slow links can also skip desktop frames. The poster, text and working links remain available on those connections.

### Created and updated files

- Added `scripts/prepare-hero.mjs` and updated the npm scripts, Next configuration, ignored paths and global styles.
- Added `src/components/interactive/{hero-motion,overview-reveal,smooth-scroll}.tsx`, `src/components/layout/site-navigation.tsx`, `src/components/sections/{cinematic-hero,project-overview}.tsx`, `src/lib/{hero-frames,motion}.ts` and `src/app/styles/{cinematic-hero,navigation,overview}.css`.
- Updated `src/app/{layout,page}.tsx`, `src/data/media.ts` and `src/components/sections/architectural-preview.tsx`. Added `src/app/favicon.ico` from the supplied opening shot.
- Added `public/frames/hero/`, its runtime `manifest.json` and the two posters under `public/images/hero/`.
- Updated `README.md`, `PROJECT_PLAN.md`, `AGENTS.md`, `ASSET_MANIFEST.md` and this status record.

### Verification and screenshots

| Check | Result |
| --- | --- |
| ESLint, TypeScript and production build | Passed on the final application. The homepage prerendered as static content. |
| Chrome desktop | Passed at 1920 × 1080, 1440 × 900 and 1366 × 768. Tested wheel-driven forward and reverse, canvas stability at rest, pinning and release, navigation and the introduction transition. No unexpected browser errors. The cold opening requested five sequence frames totaling 442,696 bytes, in addition to the 89,820-byte poster. |
| Chrome tablet and phone | Passed at 768 × 1024 and 390 × 844. Zero sequence requests, no horizontal overflow, functional menu, keyboard focus and Escape, and working anchors. No unexpected browser errors. |
| Reduced motion and frame failure | Passed. Reduced motion kept the still and skipped pinning and frame requests. Simulated frame errors reverted the pin, preserved the poster and left the CTA functional. |
| Local production HTTP and project identity | Passed. The homepage, favicon and WebP returned 200. Noindex and nofollow were present in HTML and HTTP headers. The frame cache policy was immutable. Workspace tooling was outside the public URL tree and absent from deployment traces. The agency identity scan passed for source, documentation, rendered HTML and built assets. |

Review captures from the final product run are available for the [desktop opening](.phase2-work/review/desktop-opening.png), [tower approach](.phase2-work/review/desktop-approach.png), [office reveal](.phase2-work/review/desktop-interior.png), [desktop overview](.phase2-work/review/desktop-overview.png), [mobile opening](.phase2-work/review/mobile-opening.png) and [mobile menu](.phase2-work/review/mobile-menu.png).

### Local development build follow-up

- Reproduced HTTP 500 in Chrome at `http://localhost:3000`. The full Turbopack error identified `./styles/navigation.css` as the unresolved import from `src/app/globals.css`. The stylesheet and every other CSS import were present. Standalone PostCSS compiled the same stylesheet with Tailwind CSS and its PostCSS plugin both at version 4.3.5.
- Disabling Turbopack’s persistent development cache in `next.config.mjs` caused the same development server to restart and return HTTP 200. The development cache had retained the failed lookup for the local CSS import. [Next.js Turbopack cache settings](https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopackFileSystemCache)
- Positioned the hero poster’s `picture` wrapper inside its existing frame in `src/app/styles/cinematic-hero.css` to resolve the development-only Next Image warning for `fill`.
- ESLint, TypeScript and a separate production build passed. Chrome passed the five Phase 2 viewport checks on both development and production, including forward and reverse film scrubbing, idle stability, pin release, menu and anchor navigation, reduced motion and simulated frame failure. The development server remained on port 3000 after the production checks.

### Outstanding

The project remains a private pitch prototype. Dedicated tower zones, official plans, address and enquiry integration are pending later approved phases. The responsive browser checks used Chromium emulation for tablets and phones. Phase 2 is ready for visual review and Phase 3 awaits explicit approval. Local preview instructions are in the [README](README.md#local-preview).

## Phase 1 · Foundation and asset inventory

Phase 1 covered reference research, asset review and the application foundation. The following is the original environment record. The Phase 1 runtime checks were unblocked and passed at the start of Phase 2.

### Environment

| Check | Result |
| --- | --- |
| Workspace | Windows PowerShell. The initial workspace contained only `resources/`. Git is installed and the folder has no Git repository. |
| Runtime | Node.js 23.5.0, npm 10.9.2. Node.js 23 is end-of-life. Node.js 24 LTS is the documented project baseline. [Node.js release schedule](https://nodejs.org/en/about/previous-releases) |
| Media tooling | Python 3.13 for container and still metadata, VLC 3.0.16 for decoded video samples. FFmpeg and FFprobe were unavailable on PATH. |
| Browser tooling | Chrome and Edge executables are present. The browser tool host was unavailable when checking the Kvart reference. The Next.js server could not start without dependencies. |
| References | REBCO project page reachable at the non-www address. Kvart Obrenovac could not be reviewed through web research or the browser tool. |

### Implemented

- Phase-gated project plan, persistent development instructions, source-to-web asset manifest and setup documentation.
- Visually inspected 12 images and six representative video frames. Organized 11 WebP copies without re-encoding. The original MP4 and the lobby visual remain in the source folders.
- Prepared a Next.js App Router foundation with React, strict TypeScript, Tailwind CSS, ESLint, Fontsource variable typefaces, shared project and media data, and a static render preview. Motion dependencies are declared for later approved work.
- Added noindex and nofollow through page metadata and configured the matching HTTP header. The status is based on source and configuration validation.

### Verification

| Check | Result |
| --- | --- |
| Source preservation | Passed. SHA-256 matched all 13 source files before and after setup. |
| Web image copies | Passed. All 11 matched the original files byte-for-byte. |
| Asset review | Passed. WebP headers and MP4 sample tables were inspected. VLC decoded six video samples and every still was visually opened. |
| Configuration smoke check | Passed. Validated JSON and module configuration, package version alignment, TypeScript alias, configured noindex header, theme values and the preview image’s dimensions. |
| `npm install` | Blocked. The connection to the registry failed with `EACCES` using a writable project cache. The offline attempt returned `ENOTCACHED`. No dependency install or lockfile was produced. |
| Lint, type check, build, and launch | Blocked. The commands were attempted and the ESLint and Next binaries were unavailable. Browser preview, runtime noindex and responsive checks are pending. |

### Created files

- Documentation: `AGENTS.md`, `ASSET_MANIFEST.md`, `PROJECT_PLAN.md`, `PROJECT_STATUS.md`, `README.md`.
- Configuration: `.gitignore`, `.nvmrc`, `package.json`, `tsconfig.json`, `eslint.config.mjs`, `next.config.mjs`, `postcss.config.mjs`.
- Application: `src/app/{layout.tsx,page.tsx,globals.css}`, `src/components/sections/architectural-preview.tsx`, `src/data/{project.ts,media.ts}`, `src/lib/seo.mjs`.
- Media: eleven files under `public/images/`, listed individually in [ASSET_MANIFEST.md](ASSET_MANIFEST.md).

Existing user files were preserved. Only local inspection output and npm cache files were generated in ignored directories.

### Preview and pending inputs

Run `npm install` and `npm run dev` from the workspace in an environment with npm registry access. Visit [localhost:3000](http://localhost:3000). Lint, type checking, production build and the local browser smoke check still need to pass before Phase 1 can be marked complete.

Client inputs for later phases are listed in [PROJECT_PLAN.md](PROJECT_PLAN.md). An approved replacement for the branded lobby, provenance for the conceptual images, and a working creative-reference link or recording would help with later editorial and interaction refinements.
