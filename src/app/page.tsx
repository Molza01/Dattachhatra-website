import { EditorialMotion } from "@/components/interactive/editorial-motion";
import { OverviewOverlap } from "@/components/interactive/overview-overlap";
import { ArchitecturalExcellence } from "@/components/sections/architectural-excellence";
import { CinematicHero } from "@/components/sections/cinematic-hero";
import { NashikCulture } from "@/components/sections/nashik-culture";
import { ProjectOverview } from "@/components/sections/project-overview";

export default function Home() {
  return <>
    <CinematicHero />
    <OverviewOverlap>
      <ProjectOverview />
      <NashikCulture />
    </OverviewOverlap>
    <ArchitecturalExcellence />
    <EditorialMotion />
  </>;
}
