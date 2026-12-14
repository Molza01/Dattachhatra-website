import type { Metadata } from "next";

import { RouteContent } from "@/components/layout/route-content";
import { Offices } from "@/components/sections/offices";

export const metadata: Metadata = { title: "Offices & Working Spaces | Dattachhatra Commercial Tower" };

export default function OfficesPage() {
  return <RouteContent>
    <Offices />
  </RouteContent>;
}
