import { showroomImages } from "@/data/commercial";
import { enquiryHref, interests } from "@/data/enquiry-interest";
import { CommercialLink, CommercialSection, EditorialImage } from "./commercial-editorial";
import styles from "./commercial.module.css";

export function Showrooms() {
  return (
    <CommercialSection id="showrooms" eyebrow="Ground Level · Retail & Showrooms" title="A Landmark for Your Brand."
      intro="Make your business presence unmistakable. Explore the possibilities of premium retail environments, expressive storefronts and welcoming commercial spaces designed around your brand’s ambitions.">
      <div className={styles.retail}>
        <div className={styles.retailLead}><EditorialImage image={showroomImages[0]} sizes="(min-width: 850px) 63vw, 90vw" motion eager /></div>
        <div className={styles.retailAside}>
          <EditorialImage image={showroomImages[1]} sizes="(min-width: 850px) 29vw, 90vw" />
          <h2>From storefront to experience.</h2>
          <p>Envision a flagship, a brand showroom or a customer-facing space where display and hospitality meet.</p>
          <CommercialLink href={enquiryHref(interests[0])}>Explore Retail Possibilities</CommercialLink>
        </div>
      </div>
    </CommercialSection>
  );
}
