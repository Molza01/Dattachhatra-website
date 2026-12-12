import Image from "next/image";

import type { ProjectImage } from "@/data/media";

type ArchitecturalPreviewProps = {
  image: ProjectImage;
};

export function ArchitecturalPreview({ image }: ArchitecturalPreviewProps) {
  return (
    <figure className="architecture-preview" data-overview-reveal>
      <div className="architecture-preview-image">
        <Image
          alt={image.alt}
          height={image.height}
          sizes="(min-width: 1700px) 790px, (min-width: 1024px) 52vw, 90vw"
          src={image.src}
          width={image.width}
        />
      </div>
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}
