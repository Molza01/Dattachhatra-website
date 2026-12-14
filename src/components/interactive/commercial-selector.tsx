"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useRef, useState } from "react";

import { configurations, workspaces } from "@/data/commercial";
import { enquiryHref } from "@/data/enquiry-interest";
import { CommercialLink } from "../sections/commercial-editorial";
import styles from "../sections/commercial.module.css";
import { CommercialLightbox } from "./commercial-lightbox";

export function CommercialSelector({ mode }: { mode: "workspaces" | "configurations" }) {
  const contained = mode === "configurations";
  const DetailHeading = contained ? "h3" : "h2";
  const items = contained ? configurations : workspaces;
  const [view, setView] = useState({ selected: 0, shown: 0, previous: -1, failed: false, loading: true, request: 0 });
  const [expanded, setExpanded] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const layers = contained ? [view.selected] : [...new Set([view.previous, view.shown, view.selected])].filter((index) => index >= 0);
  const images = items.map(({ image }) => image);

  return <div className={styles.selector} data-selector={mode}>
    <div className={styles.selectorChoices} role="group" aria-label={contained ? "Commercial configurations" : "Workspace categories"}>
      {items.map(({ title }, index) => <button type="button" key={title} aria-pressed={index === view.selected}
        onClick={() => setView((current) => contained
          ? index === current.selected ? current
            : { selected: index, shown: index, previous: -1, failed: false, loading: true, request: current.request + 1 }
          : index === current.previous
          ? { ...current, selected: index, shown: index, previous: current.shown, failed: false }
          : { ...current, selected: index, failed: false })}>{title}</button>)}
    </div>
    <figure className={styles.selectorFigure}>
      <div className={styles.selectorMedia} data-contained={contained} aria-busy={contained ? view.loading : undefined}>
        {layers.map((index) => {
          const image = items[index].image;
          const layer = contained ? view.failed ? "pending" : "shown"
            : index === view.shown ? "shown" : index === view.selected ? "pending" : "previous";
          return <Image key={image.src} src={image.src} alt={layer === "shown" ? image.alt : ""} aria-hidden={layer !== "shown"}
            fill sizes="(min-width: 1500px) 960px, (min-width: 850px) 61vw, 90vw" data-layer={layer} loading={index === 0 ? "eager" : "lazy"}
            onLoad={() => setView((current) => contained
              ? current.request === view.request && current.selected === index
                ? { ...current, loading: false, failed: false } : current
              : current.selected === index && current.shown !== index
                ? { ...current, shown: index, previous: current.shown, failed: false } : current)}
            onError={() => setView((current) => current.selected === index && (!contained || current.request === view.request)
              ? { ...current, loading: false, failed: true } : current)}
          />;
        })}
      </div>
      <figcaption>{items[view.shown].image.caption}</figcaption>
    </figure>
    <div className={styles.selectorDetails}>
      <div className={styles.selectorStack} aria-live="polite" aria-atomic="true">
        {items.map((entry, index) => <div key={entry.title} aria-hidden={index !== view.selected}>
          <DetailHeading>{entry.title}</DetailHeading>
          <p>{entry.description}</p>
          {"highlights" in entry && <ul>{entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
        </div>)}
      </div>
      {view.failed && <p role="status">This image is temporarily unavailable.</p>}
      {contained
        ? <button type="button" className={styles.cta} ref={opener} onClick={() => setExpanded(view.selected)}>
          View Configuration <Maximize2 size={16} aria-hidden="true" />
        </button>
        : <CommercialLink href={enquiryHref(workspaces[view.selected].title)}>Explore Office Possibilities</CommercialLink>}
    </div>
    {contained && <CommercialLightbox images={images} index={expanded} onIndex={setExpanded}
      onClose={() => setExpanded(null)} opener={opener} label="Configuration viewer" />}
  </div>;
}
