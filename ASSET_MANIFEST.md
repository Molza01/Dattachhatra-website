# Asset manifest

Phase 1 inventoried every file under `resources/`. All 12 stills were visually inspected, and the video was visually reviewed using six decoded VLC samples spanning its beginning, middle and ending. File sizes below are exact source bytes. Aspect ratios are width to height rounded to three decimals.

## Still images

All stills are lossy WebP. Source paths are relative to `resources/`, and served paths are relative to `public/images/`.

| Source | Served path | Dimensions | Aspect ratio | Bytes | Content and intended use |
| --- | --- | ---: | ---: | ---: | --- |
| `architecture/tower-evening.webp` | `architecture/dattachhatra-tower-evening.webp` | 1600 × 1105 | 1.448:1 | 151,882 | Primary architectural render. Illuminated glass façades and perimeter bands, prominent corner junction and a stepped entrance. Thin light edges along the left and bottom. Keep the full raster for SVG tracing. |
| `architecture/tower-day.webp` | `architecture/dattachhatra-tower-daylight.webp` | 1600 × 1129 | 1.417:1 | 137,562 | Daylight architectural render with reflective glazing, vertical façade fins and street-level frontage. The outer edges show thin scan borders. |
| `architecture/lobby.webp` | Held in source | 1280 × 719 | 1.780:1 | 74,914 | Marble reception reference with prominent “ŚRĪ SAVĀ / UPPER J.N.” signage for a different property. Held from the served directory pending a client-approved lobby visual. |
| `culture/godavari.webp` | `nashik/godavari-river-ghats.webp` | 1672 × 941 | 1.777:1 | 328,324 | River steps, temple structures and everyday activity at the water’s edge. Reference for the Godavari and Panchavati story. |
| `culture/paithani.webp` | `nashik/yeola-paithani-weaving.webp` | 1672 × 941 | 1.777:1 | 178,246 | Handloom weaving with a gold textile border and peacock motifs. Reference for the Yeola Paithani story. |
| `culture/sahyadri.webp` | `nashik/sahyadri-escarpment.webp` | 1672 × 940 | 1.779:1 | 293,458 | Layered green escarpment, rocky trail and distant ridges. Landscape reference for the Sahyadri story. |
| `culture/vineyard.webp` | `nashik/nashik-grape-cultivation.webp` | 1672 × 941 | 1.777:1 | 261,886 | Grower tending bunches of green grapes in a vineyard. Reference for Nashik’s agricultural enterprise. |
| `offices/office-01.webp` | `offices/panoramic-office-concept.webp` | 1600 × 960 | 1.667:1 | 153,242 | Conceptual office with panoramic glazing, open work areas and lounge seating. |
| `offices/office-02.webp` | `offices/corporate-boardroom-concept.webp` | 1920 × 1080 | 1.778:1 | 179,478 | Conceptual wood-panelled boardroom with pendant lighting and a skyline backdrop. |
| `offices/office-03.webp` | `offices/sunlit-workspace-concept.webp` | 1376 × 768 | 1.792:1 | 107,780 | Conceptual sunlit workstations, timber finishes and glass partitions. |
| `showrooms/showroom-01.webp` | `showrooms/street-facing-retail-reference.webp` | 2560 × 1536 | 1.667:1 | 562,624 | Glazed high-street retail corner at dusk with storefront signage. Reference only. Use captions to avoid any implication of project tenancy. Prioritize responsive variants because this is the largest still. |
| `showrooms/showroom-02.webp` | `showrooms/illuminated-showroom-concept.webp` | 1920 × 1200 | 1.600:1 | 330,140 | Warmly lit glass storefronts with display shelving, stylized signage and shoppers. Preferred showroom concept. |

Eleven already-compressed WebP masters were copied byte-for-byte to descriptive filenames under `public/images/`, totaling 2,684,622 bytes. Next.js image optimization can produce responsive derivatives at delivery time. The original crops remain available for consistent source coordinates. Culture, office and retail visuals should be captioned as conceptual or reference imagery. Their exact provenance and AI generation status require confirmation before a more specific credit or label is applied.

## Hero source

| Source | Container | Dimensions | Aspect ratio | Frame rate | Duration | Bytes |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| `videos/hero.mp4` | MP4 with H.264 video (`avc1`) and MPEG-4 audio (`mp4a`) | 1280 × 720 | 16:9 | 24 fps constant, 480 video samples | 20.000 s video, 20.032 s container | 18,374,095 |

The MP4 is fast-start (metadata precedes media). Decoded samples show a dusk exterior, a push toward the glazed entrance, and a corner office interior by roughly 16 seconds. The office is a conceptual visual. FFprobe 9.1 confirmed 480 H.264 video frames, a constant 24 fps, the 1280 × 720 raster and a 20.000-second video stream. The container runs 20.032 seconds with AAC audio. SHA-256 of the source matched the Phase 1 inventory after extraction.

## Phase 2 generated hero media

| Asset | Served path | Dimensions | Count | Bytes |
| --- | --- | ---: | ---: | ---: |
| Desktop sequence | `/frames/hero/desktop-15fps-q82-e06afde5e72d/frame-0000.webp` through `frame-0299.webp` | 1280 × 720 | 300 | 21,607,554 |
| Desktop poster, identical to the first frame | `/images/hero/dattachhatra-dusk-e06afde5e72d.webp` | 1280 × 720 | 1 | 89,820 |
| Mobile poster, centred crop from the opening frame | `/images/hero/dattachhatra-dusk-mobile.webp` | 720 × 720 | 1 | 64,094 |
| **Total served media** | | | **302** | **21,761,468** |

The [runtime manifest](public/frames/hero/manifest.json) records the sequence geometry, frame count, relative URLs and sizes. The selected desktop median is 82,248 bytes per frame and the largest frame is 90,266 bytes. FFmpeg 9.1 used libwebp quality 82, compression level 5 and Lanczos scaling. Frames and posters contain imagery only.

The site also uses a 48 × 48 favicon derived from the supplied opening shot at `src/app/favicon.ico`. It adds 6,150 bytes outside the hero media total.

| Comparison | Dimensions | Frames | Bytes |
| --- | ---: | ---: | ---: |
| Desktop 12 fps | 1280 × 720 | 240 | 17,386,466 |
| Desktop 15 fps | 1280 × 720 | 300 | 21,607,554 |
| Desktop 24 fps | 1280 × 720 | 480 | 34,589,318 |
| Mobile 8 fps | 640 × 640 | 160 | 6,810,416 |

The comparison candidates total 80,393,754 bytes and remain in ignored local storage. See [project status](PROJECT_STATUS.md) for the measured browser comparison and [asset processing in the README](README.md#asset-processing) for portable commands.

## Phase 3 homepage usage

The Soul of Nashik presents the Godavari riverfront, Nashik grape cultivation, Yeola Paithani weaving and Sahyadri escarpment in that order. Each figure identifies the image as a conceptual visual. Display crops preserve the ghats and waterline, the grower and grape clusters, the hands and woven border, and the ridge and foreground trail.

Architectural Excellence presents the existing evening and daylight renders as proposed development visualizations. Both display at their native aspect ratios. The evening render retains the full 1600 × 1105 reference frame at the Explore the Tower anchor. All six Phase 3 figures use responsive, lazy-loaded Next.js Image elements backed by the existing WebP files.

## Phase 4.1 orbital source and local candidate

`resources/videos/tower-orbit.mp4` is a 1,526,211-byte conceptual orbital visualization made from the evening render. FFprobe confirmed H.264, 1120 × 720, 96 decoded frames at constant 24 fps, and 4.000 seconds. It has one video stream. The roof is cropped, and the video cannot verify floor count or exact geometry.

The 96 native-size quality-84 WebPs and the identical-to-frame-zero poster are local review assets under `.phase4-work/prototype/`. The sequence is 7,889,056 bytes and the poster is 81,726 bytes. Source videos and existing public media were preserved. See the [technical report](.phase4-work/TECHNICAL_REPORT.md).

## Phase 4 production tower explorer

The procedural model uses CSS surfaces and typed configuration. It has no external model, image texture, video or frame-sequence requests. The approved architectural renders still appear in Architectural Excellence. The orbital source and its Phase 4.1 derivatives remain preserved for historical technical review.

## Phase 5 commercial and location imagery

Six supplied WebPs were added to `public/images/` using the same folder and filename as the source. Dimensions and checksums were preserved. Responsive encodes are served by Next.js Image, while viewer-sized variants are requested on demand.

| Source relative to resources | Served path relative to public/images | Dimensions | Aspect ratio | Bytes | Observed content |
| --- | --- | --- | --- | ---: | --- |
| configurations/showroom-configuration.webp | configurations/showroom-configuration.webp | 2336 × 1752 | 1.333 | 206,684 | Isometric showroom shell, display fixtures and glass perimeter |
| configurations/office-configuration.webp | configurations/office-configuration.webp | 2043 × 2016 | 1.013 | 270,174 | Open office interior perspective with desk rows and monitors |
| configurations/mixed-commercial-configuration.webp | configurations/mixed-commercial-configuration.webp | 2336 × 1752 | 1.333 | 385,258 | Isometric mixture of workstations, enclosed spaces and display areas |
| locations/nashik-cityscape.webp | locations/nashik-cityscape.webp | 1672 × 941 | 1.777 | 302,904 | Conceptual city panorama and regional landscape |
| locations/nashik-connectivity.webp | locations/nashik-connectivity.webp | 1672 × 941 | 1.777 | 288,756 | Conceptual aerial road corridor |
| locations/nashik-business-district.webp | locations/nashik-business-district.webp | 1672 × 941 | 1.777 | 317,484 | Conceptual business streetscape |

The six master copies total 1,771,260 bytes. Location images are AI-generated conceptual illustrations inspired by Nashik. The office configuration image is captioned as an interior perspective. The expected offices/office-interior-04.webp is absent. The workspace selector uses the existing sunlit office, panoramic general office as a shared-work illustration, and boardroom. The two showroom images and both approved tower renders are reused. The unrelated lobby remains excluded.

## Missing or pending

- Client-approved unbranded lobby imagery for the Common areas gallery. The tower entrance visible in the evening render can cover this category in the prototype.
- Client-cleared plan drawings and verified mappings to selectable zones. The REBCO listing references a CAD sheet, and the workspace contains no plan file. Use the request state until assets are supplied and approved. [REBCO project listing](https://rebcoindia.com/projects/dattachhatra-commercial-tower)
- Asset ownership, credits, usage permissions and which conceptual files are AI-generated.
- The supplied culture set covers the riverfront, weaving, mountain landscape and grape cultivation. Kumbh Mela and industrial enterprise can be covered through verified editorial copy until suitable visuals are available.
- No assets were generated or downloaded from reference sites.
