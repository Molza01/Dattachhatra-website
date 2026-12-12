import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import type { ProjectImage } from "@/data/media";

import styles from "./commercial.module.css";

export function CommercialSection({ id, eyebrow, title, intro, tone = "ivory", children }: {
  id: string; eyebrow: string; title: string; intro?: string; tone?: "ivory" | "dark" | "blue"; children: ReactNode;
}) {
  const Heading = id === "configurations" ? "h2" : "h1";
  return (
    <section id={id} className={styles.section} data-commercial-tone={tone} aria-labelledby={id + "-title"} tabIndex={-1}>
      <div className={styles.inner}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <Heading id={id + "-title"}>{title}</Heading>
          {intro && <p className={styles.intro}>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function EditorialImage({ image, sizes, motion = false, eager = false }: { image: ProjectImage; sizes: string; motion?: boolean; eager?: boolean }) {
  return <figure className={styles.figure}>
    <div className={styles.imageFrame} data-commercial-motion={motion || undefined}>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} loading={eager ? "eager" : "lazy"} />
    </div>
    <figcaption>{image.caption}</figcaption>
  </figure>;
}

export function CommercialLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className={styles.cta}>
    {children}<ArrowUpRight size={16} aria-hidden="true" />
  </Link>;
}
