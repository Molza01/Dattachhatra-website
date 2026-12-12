import type { ProjectImage } from "@/data/media";

type NashikChapter = {
  id: string;
  title: string;
  text: string;
  image: ProjectImage;
};

export const nashikChapters = [
  {
    id: "heritage",
    title: "Rooted in Heritage",
    text: "Along the Godavari, temple courtyards and riverside ghats have long been part of Nashik’s spiritual life. The river still threads through the old city, connecting daily life with generations of tradition.",
    image: {
      src: "/images/nashik/godavari-river-ghats.webp",
      width: 1672,
      height: 941,
      alt: "Stone steps and temple towers beside a river, with people gathering at the water’s edge",
      caption: "Conceptual visual · Godavari riverfront",
    },
  },
  {
    id: "growth",
    title: "Cultivating Growth",
    text: "The patience of the vineyard has its counterpart in Nashik’s enterprise. Grape cultivation and industry both contribute to a district whose economy has grown from the skills of its growers and makers.",
    image: {
      src: "/images/nashik/nashik-grape-cultivation.webp",
      width: 1672,
      height: 941,
      alt: "A grower tending green grapes beneath a canopy of vines",
      caption: "Conceptual visual · Nashik grape cultivation",
    },
  },
  {
    id: "craft",
    title: "Crafted with Precision",
    text: "In Yeola, Paithani weaving turns silk thread into intricate borders and motifs. The care given to each small detail is what gives the finished textile its character.",
    image: {
      src: "/images/nashik/yeola-paithani-weaving.webp",
      width: 1672,
      height: 941,
      alt: "Hands working at a wooden loom above a gold silk border with a woven peacock",
      caption: "Conceptual visual · Yeola Paithani weaving",
    },
  },
  {
    id: "horizons",
    title: "Beyond Horizons",
    text: "The ridges of the Sahyadri shape the western reaches of Nashik district. Their long escarpments and open views are an enduring part of a region that continues to look outward.",
    image: {
      src: "/images/nashik/sahyadri-escarpment.webp",
      width: 1672,
      height: 940,
      alt: "A rocky path below layered green ridges and a broad escarpment",
      caption: "Conceptual visual · Sahyadri landscape",
    },
  },
] as const satisfies readonly NashikChapter[];
