import { GalleryBrowser } from "@/components/interactive/gallery-browser";
import { CommercialSection } from "./commercial-editorial";

export function Gallery() {
  return <CommercialSection id="gallery" eyebrow="A Closer Perspective" title="Every Detail. A Statement.">
    <GalleryBrowser />
  </CommercialSection>;
}
