import { locationThemes } from "@/data/commercial";
import { CommercialSection, EditorialImage } from "./commercial-editorial";
import styles from "./commercial.module.css";

export function Location() {
  return <CommercialSection id="location" tone="blue" eyebrow="Nashik · A City of Opportunity" title="At the Heart of Opportunity."
    intro="Rooted in a city shaped by enterprise, culture and evolving urban ambitions, Dattachhatra Commercial Tower represents a vision for the next chapter of commercial opportunity in Nashik.">
    <div className={styles.location}>
      {locationThemes.map(({ title, description, image }, index) => <article key={title}>
        <EditorialImage image={image} sizes={index === 0 ? "90vw" : "(min-width: 850px) 44vw, 90vw"} motion={index === 0} eager={index === 0} />
        <div className={styles.locationCopy}>
          <span aria-hidden="true">0{index + 1}</span>
          <div><h2>{title}</h2><p>{description}</p></div>
        </div>
      </article>)}
    </div>
    <p className={styles.disclosure}>Conceptual location imagery inspired by Nashik. Images do not represent verified property surroundings.</p>
  </CommercialSection>;
}
