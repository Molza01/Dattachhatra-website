import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { OverviewReveal } from "@/components/interactive/overview-reveal";
import { towerDaylight } from "@/data/media";
import { project } from "@/data/project";
import { ArchitecturalPreview } from "./architectural-preview";

export function ProjectOverview() {
  return (
    <section id="overview" className="overview" aria-labelledby="overview-title" tabIndex={-1}>
      <div className="overview-inner">
        <div className="overview-grid">
          <div className="overview-copy" data-overview-reveal>
            <p className="overview-eyebrow">The overview</p>
            <h2 id="overview-title">A New Address <em>for Modern Ambition.</em></h2>
            <p className="overview-summary">
              Dattachhatra Commercial Tower is under construction in Nashik.
              The vision brings proposed ground-floor showrooms and upper-floor corporate offices
              together behind a contemporary glass façade.
            </p>
            <a className="overview-link" href="#architecture">
              Discover the architecture <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.7} />
            </a>
          </div>

          <div className="overview-architecture">
            <div>
              <ArchitecturalPreview image={towerDaylight} />
            </div>
          </div>
        </div>

        <dl className="overview-details">
          <div>
            <dt>Showrooms</dt>
            <dd>Proposed street-facing spaces for premium retail.</dd>
          </div>
          <div>
            <dt>Corporate offices</dt>
            <dd>Proposed upper-floor spaces for contemporary work.</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{project.city}, {project.region}, {project.country}</dd>
          </div>
        </dl>

        <div className="overview-enquiries">
          <p className="overview-enquiries-title">Project enquiries</p>
          <p><Link href="/enquiry">Open the demonstration enquiry.</Link></p>
        </div>
      </div>
      <OverviewReveal />
    </section>
  );
}
