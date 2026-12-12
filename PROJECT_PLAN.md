# Dattachhatra Commercial Tower

This client-pitch prototype presents Dattachhatra Commercial Tower in Nashik, Maharashtra. The creative concept is **Rooted in Heritage. Rising with Ambition.**

## Research and creative direction

- REBCO identifies the project in Nashik as under construction and describes a contemporary glazed tower with architectural illumination and a stepped entrance. The listed CAD sheet is a research reference. Confirm use rights and approved project details before adding diagrams or commercial specifications. [REBCO project listing](https://rebcoindia.com/projects/dattachhatra-commercial-tower)
- The Kvart Obrenovac site was unreachable in research. The tower explorer will follow the brief’s explicit geometry, selection and accessibility requirements. A recording or working link can inform later refinements. [Kvart Obrenovac reference](https://www.kvartobrenovac.rs/)
- Pair the evening façade’s illuminated horizontal bands with quiet champagne rules, warm ivory editorial sections and a vineyard-green cultural chapter. Architectural imagery carries the composition. Use the typographic project name until a brand asset is supplied.
- Treat retail and showroom use as proposed in the pitch brief. Retain design-intent language for conceptual interiors and for specifications awaiting client verification.

## Application architecture

| Area | Responsibility |
| --- | --- |
| `src/app/` | App Router layout, the overview and six dedicated pages, plus route titles and inherited prototype metadata. |
| `src/components/layout/` | Shared site frame, typography-based identity, navigation and footer. |
| `src/components/sections/` | Approved editorial sections composed by their respective routes. |
| `src/components/interactive/` | Small client components for canvas, tower selector, lightbox and enquiry. |
| `src/data/` | Typed project copy, media, render-based zones, floor plans, gallery and location data as features are added. |
| `src/lib/` and `src/hooks/` | SEO configuration and, once features need them, media scheduling, motion and enquiry integration. |
| `resources/` and `public/` | Preserved source media and purpose-built web deliverables. |

Static rendering is the default. GSAP and ScrollTrigger will own scroll-driven motion through `@gsap/react`. Lenis will be tested with native touch scrolling and a reduced-motion bypass. Lucide React will be available for functional controls. A typed local data model will support future API integration. Build the enquiry against a small submit contract with a clearly labelled demo adapter. Node, Express and MongoDB are future integration options.

## Phase gates

| Phase | Delivery | Verification before approval |
| --- | --- | --- |
| 1 | Environment assessment, reference research, asset manifest, web copies, App Router foundation, typography and palette. | Source and copy hash checks, media visual review, dependency install, lint, type check, production build and local smoke check. |
| 2 | Responsive navigation, pinned scroll-controlled Canvas hero, Lenis and project introduction. Generate poster and encode desktop frames from the video source using FFmpeg where available. | Test bidirectional scrubbing, exact idle behavior, pin release, frame failure and reduced motion. Compare frame count and resolution candidates on cold cache and under throttling. Tune distance from an initial 250–300vh estimate. |
| 3 | The Soul of Nashik and architectural excellence using supplied visuals and semantic editorial content. | Verify cultural copy with credible sources and review captions, reveal fallbacks and crops at representative widths. |
| 4.1 | Validate the orbital source, derive a local image sequence, calibrate illustrative glazing regions and test a loopback prototype. | Verify source specs, frame alignment, cache behavior, input fallbacks and locked homepage regressions. |
| 4 (revised) | Integrate an illustrative procedural CSS 3D maquette below Architectural Excellence with circular camera movement and five proposed space categories. Preserve Phase 4.1 as an isolated experiment. | Verify five responsive sizes, input and motion fallbacks, continuous rotation, zero orbital requests and protected homepage regressions. |
| 5 | Showrooms, workspaces, illustrative commercial configurations, gallery, conceptual location, demonstration enquiry and footer. | Verify responsive imagery, selectors and viewers, navigation, local-only form validation and protected homepage regressions. |
| 5.1 | Distribute approved sections across seven routes. Share navigation, footer and scrolling infrastructure. | Verify route isolation, internal and legacy destinations, enquiry prefill, history restoration and protected interactions. |
| 6 | Complete technical SEO, accessibility, responsive layout and performance optimization. | Verify index controls, metadata and optional canonical, structured data, sitemap behavior, browser accessibility and media request budgets. |
| 7 | End-to-end desktop, laptop, tablet and mobile review, with production build and recorded performance measurements. | Record Lighthouse/Core Web Vitals measurements where available, address regressions and document remaining limitations. |

Approval is required at each phase boundary. The overview ends at Architectural Excellence. The tower and configurations share `/explore-tower`. The other destinations are `/showrooms`, `/offices`, `/gallery`, `/location` and `/enquiry`. Architecture remains at `/#architecture`. Each page uses the shared header and footer.

## Pending client inputs

| Input | Default when pending |
| --- | --- |
| Logo and publishing domain | Typographic wordmark and private noindex metadata. |
| Exact address, coordinates, official project contact and enquiry recipients | Nashik, Maharashtra only and a clearly labelled demo form. |
| Approved floor plans, unit and floor schedule, pricing, availability, possession and RERA details | Illustrative zones and a request state. Omit unverified commercial specifications. |
| Approved lobby visual and provenance/AI status for supplied assets | Use an entrance view where appropriate. Caption the cultural and interior visuals as references or concepts. |
