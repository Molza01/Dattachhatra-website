"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useRef, useState } from "react";

import { galleryFilters, galleryItems } from "@/data/commercial";
import styles from "../sections/commercial.module.css";
import { CommercialLightbox } from "./commercial-lightbox";

export function GalleryBrowser() {
  const [filter, setFilter] = useState<(typeof galleryFilters)[number]>("All");
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const entries = galleryItems.filter(({ category }) => filter === "All" || category === filter);

  return <>
    <div className={styles.selectorChoices} role="group" aria-label="Gallery filters">
      {galleryFilters.map((category) => <button key={category} type="button" aria-pressed={filter === category}
        aria-controls="gallery-images" onClick={() => setFilter(category)}>{category}</button>)}
    </div>
    <div id="gallery-images" className={styles.gallery}>
      {entries.map(({ image }, position) => <figure key={image.src}>
        <button type="button" aria-label={"Expand " + image.alt} onClick={(event) => {
          opener.current = event.currentTarget;
          setIndex(position);
        }}>
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 850px) 55vw, 90vw" loading={position === 0 ? "eager" : "lazy"} />
          <span><Maximize2 size={17} aria-hidden="true" /></span>
        </button>
        <figcaption>{image.caption}</figcaption>
      </figure>)}
    </div>
    <CommercialLightbox images={entries.map(({ image }) => image)} index={index} onIndex={setIndex}
      onClose={() => setIndex(null)} opener={opener} label="Architectural gallery viewer" />
  </>;
}
