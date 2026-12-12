import type { Metadata } from "next";

import { RouteContent } from "@/components/layout/route-content";
import { Gallery } from "@/components/sections/gallery";

export const metadata: Metadata = { title: "Architectural Gallery | Dattachhatra Commercial Tower" };

export default function GalleryPage() {
  return <RouteContent>
    <Gallery />
  </RouteContent>;
}
