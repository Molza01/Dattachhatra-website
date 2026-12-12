import type { Metadata } from "next";

import { CommercialBehavior } from "@/components/interactive/commercial-behavior";
import { RouteContent } from "@/components/layout/route-content";
import { Location } from "@/components/sections/location";

export const metadata: Metadata = { title: "Location & Connectivity | Dattachhatra Commercial Tower" };

export default function LocationPage() {
  return <RouteContent>
    <Location />
    <CommercialBehavior />
  </RouteContent>;
}
