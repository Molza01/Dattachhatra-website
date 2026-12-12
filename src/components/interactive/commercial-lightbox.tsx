"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef, type RefObject } from "react";
import type { ProjectImage } from "@/data/media";
import styles from "../sections/commercial.module.css";

export function CommercialLightbox({ images, index, onIndex, onClose, opener, label }: {
  images: readonly ProjectImage[]; index: number | null; onIndex: (index: number) => void;
  onClose: () => void; opener: RefObject<HTMLButtonElement | null>; label: string;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const image = index === null ? undefined : images[index];

  useEffect(() => {
    const dialog = modal.current;
    if (image && dialog && !dialog.open) {
      dialog.showModal();
      close.current?.focus();
    }
  }, [image]);

  function advance(step: number) {
    if (index !== null && images.length > 1) onIndex((index + step + images.length) % images.length);
  }

  return <dialog ref={modal} className={styles.lightbox} data-commercial-modal data-lenis-prevent aria-label={label}
    onClose={() => { onClose(); opener.current?.focus({ preventScroll: true }); }}
    onKeyDown={(event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        advance(event.key === "ArrowLeft" ? -1 : 1);
      }
    }}>
    <div className={styles.lightbar}>
      <span>{label}</span>
      <button ref={close} type="button" aria-label="Close image viewer" onClick={() => modal.current?.close()}><X aria-hidden="true" size={22} /></button>
    </div>
    {image && <figure className={styles.lightfigure}>
      <div className={styles.lightimage}>
        <Image key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1300px) 1240px, 94vw" loading="eager" />
      </div>
      <figcaption aria-live="polite">{image.caption}{index !== null && images.length > 1 && <span>Image {index + 1} of {images.length}</span>}</figcaption>
    </figure>}
    {images.length > 1 && <div className={styles.lightcontrols}>
      <button type="button" aria-label="Previous image" onClick={() => advance(-1)}><ArrowLeft size={21} aria-hidden="true" /></button>
      <button type="button" aria-label="Next image" onClick={() => advance(1)}><ArrowRight size={21} aria-hidden="true" /></button>
    </div>}
  </dialog>;
}
