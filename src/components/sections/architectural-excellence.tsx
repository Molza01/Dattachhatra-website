import Image from "next/image";

import { towerDaylight, towerEvening, type ProjectImage } from "@/data/media";

import styles from "./phase-three.module.css";

function TowerRender({ image, evening = false }: { image: ProjectImage; evening?: boolean }) {
  return (
    <figure
      className={styles.towerRender}
      id={evening ? "tower-preview" : undefined}
      tabIndex={evening ? -1 : undefined}
      data-editorial-reveal
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={evening
          ? "(min-width: 1680px) 1370px, (min-width: 800px) 82vw, 90vw"
          : "(min-width: 1680px) 750px, (min-width: 800px) 46vw, 90vw"}
      />
      <figcaption>
        <span>{image.caption}</span>
        <span>Proposed development visualization</span>
      </figcaption>
    </figure>
  );
}

export function ArchitecturalExcellence() {
  return (
    <section id="architecture" aria-labelledby="architecture-title" tabIndex={-1} className={styles.architecture}>
      <div className={styles.inner}>
        <header className={styles.sectionHeader} data-editorial-reveal>
          <p className={styles.eyebrow}>Architectural Excellence</p>
          <h2 id="architecture-title">Architecture That<br /><em>Reflects Ambition.</em></h2>
          <p className={styles.lead}>
            Glass turns a clean corner above a broad stepped entrance. At dusk, horizontal
            bands of light trace the façade and carry its geometry down to the street.
          </p>
        </header>

        <div className={styles.evening}>
          <TowerRender image={towerEvening} evening />
        </div>

        <div className={styles.daylight}>
          <div className={styles.architectureCopy} data-editorial-reveal>
            <h3>Precision in Daylight.</h3>
            <p>
              Reflective glazing and dark vertical fins give the tower a distinct profile.
              Tall panes at street level give the frontage an open character.
            </p>
          </div>
          <TowerRender image={towerDaylight} />
        </div>

        <div className={styles.architectureTransition} data-editorial-reveal>
          <h3>Discover the Possibilities Within.</h3>
          <p>Proposed showrooms and corporate offices bring the commercial vision into focus.</p>
        </div>
      </div>
    </section>
  );
}
