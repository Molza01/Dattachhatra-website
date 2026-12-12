import { CommercialSelector } from "@/components/interactive/commercial-selector";
import { CommercialSection } from "./commercial-editorial";
import styles from "./commercial.module.css";

export function Configurations() {
  return <CommercialSection id="configurations" eyebrow="Spaces With Possibilities" title="Designed Around Your Vision."
    intro="Explore illustrative commercial space arrangements that demonstrate how different business environments could be envisioned.">
    <CommercialSelector mode="configurations" />
    <p className={styles.disclosure}>Illustrative space configurations. Not official architectural floor plans. Actual layouts, dimensions and availability are subject to verification.</p>
  </CommercialSection>;
}
