export type ProjectImage = {
  src: `/images/${string}.webp`;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const towerEvening = {
  src: "/images/architecture/dattachhatra-tower-evening.webp",
  width: 1600,
  height: 1105,
  alt: "The tower’s illuminated glass façade and stepped entrance at dusk",
  caption: "Evening architectural render",
} as const satisfies ProjectImage;

export const towerDaylight = {
  src: "/images/architecture/dattachhatra-tower-daylight.webp",
  width: 1600,
  height: 1129,
  alt: "The tower’s reflective glass façades and vertical fins in daylight",
  caption: "Daylight architectural render",
} as const satisfies ProjectImage;
