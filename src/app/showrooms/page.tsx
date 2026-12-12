import type { Metadata } from "next";

import { CommercialBehavior } from "@/components/interactive/commercial-behavior";
import { RouteContent } from "@/components/layout/route-content";
import { Showrooms } from "@/components/sections/showrooms";

export const metadata: Metadata = { title: "Showrooms | Dattachhatra Commercial Tower" };

export default function ShowroomsPage() {
  return <RouteContent>
    <Showrooms />
    <CommercialBehavior />
  </RouteContent>;
}
