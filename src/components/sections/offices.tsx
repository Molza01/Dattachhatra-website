import { CommercialSelector } from "@/components/interactive/commercial-selector";
import { CommercialSection } from "./commercial-editorial";

export function Offices() {
  return <CommercialSection id="offices" tone="dark" eyebrow="Upper Levels · Workspaces" title="Spaces That Inspire Ambition."
    intro="From focused individual work to collaborative business environments, discover the possibilities of contemporary commercial spaces shaped around the way ambitious professionals work.">
    <CommercialSelector mode="workspaces" />
  </CommercialSection>;
}
