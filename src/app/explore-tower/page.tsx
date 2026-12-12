import type { Metadata } from "next";

import { RouteContent } from "@/components/layout/route-content";
import { TowerExplorer } from "@/components/sections/tower-explorer";
import { Configurations } from "@/components/sections/configurations";

export const metadata: Metadata = { title: "Explore Tower | Dattachhatra Commercial Tower" };

export default function TowerExplorerPage() {
  return <RouteContent>
    <TowerExplorer />
    <Configurations />
  </RouteContent>;
}
