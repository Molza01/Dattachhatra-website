import { TowerControls } from "@/components/interactive/tower-controls";

import styles from "./tower-explorer.module.css";

export function TowerExplorer() {
  return (
    <section id="tower-explorer" className={styles.section} aria-labelledby="tower-explorer-title" tabIndex={-1}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Dattachhatra Commercial Tower</p>
          <h1 id="tower-explorer-title">Discover the Possibilities <em>Within.</em></h1>
          <p className={styles.intro}>Select a level to explore the building.</p>
        </header>
        <TowerControls />
        <p className={styles.disclosure}>
          Illustrative model and proposed space categories. Not an official architectural floor schedule.
        </p>
      </div>
    </section>
  );
}
