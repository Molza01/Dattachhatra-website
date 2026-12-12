import Image from "next/image";

import { nashikChapters } from "@/data/nashik-culture";

import styles from "./phase-three.module.css";

function CultureChapter({
  chapter,
  index,
}: {
  chapter: (typeof nashikChapters)[number];
  index: number;
}) {
  const { id, title, text, image } = chapter;
  const sizes = {
    heritage: "(min-width: 1680px) 985px, (min-width: 800px) 59vw, 90vw",
    growth: "(min-width: 1680px) 735px, (min-width: 800px) 44vw, 90vw",
    craft: "(min-width: 1680px) 860px, (min-width: 1024px) 52vw, (min-width: 800px) 59vw, 90vw",
    horizons: "(min-width: 1680px) 1490px, 90vw",
  }[id];

  return (
    <li className={styles.chapter} data-chapter={id}>
      <div className={styles.chapterCopy} data-editorial-reveal>
        <span className={styles.chapterNumber} aria-hidden="true">0{index + 1}</span>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <figure className={styles.cultureFigure} data-editorial-reveal>
        <div className={styles.cultureImage}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            data-editorial-parallax={id === "heritage" || id === "horizons" ? "" : undefined}
          />
        </div>
        <figcaption>{image.caption}</figcaption>
      </figure>
    </li>
  );
}

function CulturalTransition() {
  return (
    <div className={styles.cultureTransition} data-editorial-reveal>
      <h3>From a Timeless City,<br /><em>A New Vision Emerges.</em></h3>
      <p>
        In a city where heritage and enterprise coexist, Dattachhatra Commercial Tower
        presents a contemporary vision for business in Nashik.
      </p>
    </div>
  );
}

export function NashikCulture() {
  return (
    <section id="nashik" aria-labelledby="nashik-title" className={styles.culture}>
      <div className={styles.inner}>
        <header className={styles.sectionHeader} data-editorial-reveal>
          <p className={styles.eyebrow}>The Soul of Nashik</p>
          <h2 id="nashik-title">A Legacy of Heritage.<br /><em>A Horizon of Possibilities.</em></h2>
          <p className={styles.lead}>
            Shaped by the river, enriched by craftsmanship and driven by enterprise,
            Nashik carries its traditions into a future it continues to make its own.
          </p>
        </header>

        <ol className={styles.chapters} role="list">
          {nashikChapters.map((chapter, index) => <CultureChapter key={chapter.id} chapter={chapter} index={index} />)}
        </ol>

        <CulturalTransition />
      </div>
    </section>
  );
}
