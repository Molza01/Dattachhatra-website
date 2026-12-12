import { EnquiryForm } from "@/components/interactive/enquiry-form";
import type { Interest } from "@/data/enquiry-interest";
import { towerEvening } from "@/data/media";
import { CommercialSection, EditorialImage } from "./commercial-editorial";
import styles from "./commercial.module.css";

export function Enquiry({ initialInterest }: { initialInterest: Interest | "" }) {
  return <CommercialSection id="enquiry" tone="dark" eyebrow="Let’s Connect" title="Your Next Chapter Begins Here."
    intro="Discover the possibilities for your business at Dattachhatra Commercial Tower. Tell us about the commercial space you envision.">
    <div className={styles.enquiry}>
      <EditorialImage image={{ ...towerEvening, caption: "Proposed development visualization · Evening exterior" }}
        sizes="(min-width: 850px) 40vw, 90vw" eager />
      <EnquiryForm key={initialInterest} initialInterest={initialInterest} />
    </div>
  </CommercialSection>;
}
