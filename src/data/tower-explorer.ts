export const towerOverview = {
  label: "Building overview",
  eyebrow: "Commercial Excellence",
  heading: "Explore Your Next Business Address.",
  description: "A destination for retail, modern workspaces and ambitious businesses.",
};

export const towerLevels = [
  {
    id: "ground", label: "Ground level", name: "Retail & showrooms", center: 100, height: 66,
    eyebrow: "Ground Level · Retail & Showrooms", heading: "A Destination for Business.",
    description: "Expansive glass frontage and inviting commercial spaces designed to showcase your brand.",
  },
  {
    id: "modern", label: "Level 01", name: "Modern offices", center: 42, height: 50,
    eyebrow: "Level 01 · Office Spaces", heading: "Space to Build Your Ambition.",
    description: "Contemporary workspaces for growing businesses and professional teams.",
  },
  {
    id: "coworking", label: "Level 02", name: "Co-working spaces", center: -8, height: 50,
    eyebrow: "Level 02 · Co-working Spaces", heading: "Work. Connect. Collaborate.",
    description: "Flexible workspaces designed around collaboration and productivity.",
  },
  {
    id: "corporate", label: "Level 03", name: "Corporate offices", center: -58, height: 50,
    eyebrow: "Level 03 · Corporate Offices", heading: "Elevate Your Business.",
    description: "Sophisticated commercial workspaces for established enterprises.",
  },
  {
    id: "premium", label: "Level 04", name: "Premium offices", center: -108, height: 50,
    eyebrow: "Level 04 · Premium Offices", heading: "A Higher Perspective.",
    description: "Refined executive workspaces with an elevated architectural presence.",
  },
] as const;

export type TowerLevel = (typeof towerLevels)[number];
export type TowerLevelId = TowerLevel["id"];
