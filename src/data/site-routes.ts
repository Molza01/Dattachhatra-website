export const mainNavigation = [
  { text: "Overview", href: "/" },
  { text: "Architecture", href: "/#architecture" },
  { text: "Explore Tower", href: "/explore-tower" },
  { text: "Showrooms", href: "/showrooms" },
  { text: "Offices", href: "/offices" },
  { text: "Gallery", href: "/gallery" },
  { text: "Location", href: "/location" },
] as const;

export const footerNavigation: readonly { text: string; href: string }[] = [
  { text: "Home", href: "/" },
  ...mainNavigation.slice(1, 5),
  { text: "Configurations", href: "/explore-tower#configurations" },
  ...mainNavigation.slice(5),
  { text: "Enquiry", href: "/enquiry" },
];

export const legacyAnchors: Readonly<Partial<Record<string, string>>> = {
  "#tower-explorer": "/explore-tower",
  "#showrooms": "/showrooms",
  "#offices": "/offices",
  "#configurations": "/explore-tower#configurations",
  "#gallery": "/gallery",
  "#location": "/location",
  "#enquiry": "/enquiry",
  "#enquiries": "/enquiry",
};
