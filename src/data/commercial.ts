import { towerDaylight, towerEvening, type ProjectImage } from "./media";

const media = (src: ProjectImage["src"], width: number, height: number, alt: string, caption: string): ProjectImage =>
  ({ src, width, height, alt, caption });

import { interests, type Interest } from "./enquiry-interest";

export const showroomImages = [
  media("/images/showrooms/street-facing-retail-reference.webp", 2560, 1536, "Glazed commercial corner with warm storefront lighting at dusk", "Conceptual showroom visualization · Street frontage"),
  media("/images/showrooms/illuminated-showroom-concept.webp", 1920, 1200, "Illuminated display shelves behind glass shopfronts", "Conceptual showroom interior · Display and arrival"),
];

const officeCaption = "Conceptual office interior";
export const workspaces = [
  {
    title: interests[1],
    description: "Sunlit workstations and glass partitions suggest an open, focused setting for professional teams.",
    image: media("/images/offices/sunlit-workspace-concept.webp", 1376, 768, "Sunlit workstations along a tall glazed façade", officeCaption),
  },
  {
    title: interests[2],
    description: "An open office visualization suggests how shared tables and informal seating could support collaborative work.",
    image: media("/images/offices/panoramic-office-concept.webp", 1600, 960, "Open office with shared tables, lounge seating and panoramic glazing", officeCaption),
  },
  {
    title: interests[3],
    description: "A warm, wood-panelled meeting room illustrates a more formal setting for client conversations and team decisions.",
    image: media("/images/offices/corporate-boardroom-concept.webp", 1920, 1080, "A long meeting table in a wood-panelled boardroom", officeCaption),
  },
] satisfies { title: Interest; description: string; image: ProjectImage }[];

export const configurations = [
  {
    title: "Premium Retail & Showrooms",
    description: "An isometric study of how a glazed showroom could balance product display with customer conversations.",
    highlights: ["Open retail presentation", "Display zones", "Customer consultation", "Glass-fronted spaces"],
    image: media("/images/configurations/showroom-configuration.webp", 2336, 1752, "Isometric showroom with a glazed perimeter and display fixtures", "Illustrative configuration · Isometric showroom"),
  },
  {
    title: "Corporate Office Configuration",
    description: "An interior perspective shows an open workstation arrangement. Meeting and private work areas are potential uses.",
    highlights: ["Open workstations", "Private office possibilities", "Meeting spaces", "Collaborative areas"],
    image: media("/images/configurations/office-configuration.webp", 2043, 2016, "Open office perspective with rows of desks and monitors", "Illustrative configuration · Office interior perspective"),
  },
  {
    title: "Mixed Commercial Configuration",
    description: "An isometric study of how customer-facing areas and professional workspaces could be arranged together.",
    highlights: ["Combined commercial uses", "Customer-facing environments", "Professional workspaces", "Flexible arrangements"],
    image: media("/images/configurations/mixed-commercial-configuration.webp", 2336, 1752, "Isometric mixed commercial arrangement with workstations, rooms and display areas", "Illustrative configuration · Mixed commercial isometric"),
  },
];

export const galleryFilters = ["All", "Architecture", "Workspaces", "Showrooms"] as const;
type GalleryCategory = (typeof galleryFilters)[number];
export const galleryItems: { category: Exclude<GalleryCategory, "All">; image: ProjectImage }[] = [
  { category: "Architecture", image: { ...towerEvening, caption: "Proposed development visualization · Evening exterior" } },
  { category: "Workspaces", image: workspaces[2].image },
  { category: "Showrooms", image: showroomImages[1] },
  { category: "Workspaces", image: workspaces[0].image },
  { category: "Architecture", image: { ...towerDaylight, caption: "Proposed development visualization · Daylight exterior" } },
  { category: "Workspaces", image: workspaces[1].image },
  { category: "Showrooms", image: showroomImages[0] },
];

export const locationThemes = [
  {
    title: "A Growing Urban Landscape",
    description: "Nashik’s urban character provides the wider context for a contemporary commercial address.",
    image: media("/images/locations/nashik-cityscape.webp", 1672, 941, "Illustrated city blocks stretching toward a range of hills", "Conceptual Nashik-inspired cityscape"),
  },
  {
    title: "Connected Possibilities",
    description: "Accessibility and regional connectivity shape how people and businesses work across a city.",
    image: media("/images/locations/nashik-connectivity.webp", 1672, 941, "Illustrated multi-lane urban road leading toward hills", "Conceptual Nashik-inspired connectivity"),
  },
  {
    title: "An Environment for Enterprise",
    description: "A contemporary commercial streetscape imagines places for work, services and everyday business activity.",
    image: media("/images/locations/nashik-business-district.webp", 1672, 941, "Illustrated business street with glazed offices and a landscaped pavement", "Conceptual Nashik-inspired business district"),
  },
];
