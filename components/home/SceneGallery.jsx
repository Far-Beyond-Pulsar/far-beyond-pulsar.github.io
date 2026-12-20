"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./Sections.module.css";

export default function SceneGallery({ images, title }) {
  const [index, setIndex] = useState(0);
  const [src, caption] = images[index];
  const step = (delta) => setIndex(i => (i + delta + images.length) % images.length);

  return (
    <figure className={styles.gallery} aria-label={title}>
      <a href={src} aria-label={`Open full-size image: ${caption}`}>
        <Image fill sizes="(min-width: 1380px) 1240px, 90vw" src={src} alt={caption} />
      </a>
      <figcaption>
        <span aria-live="polite">{caption}</span>
        <button onClick={() => step(-1)} aria-label={`Previous ${title} image`}><ArrowLeft size={19} /></button>
        <span>{index + 1} / {images.length}</span>
        <button onClick={() => step(1)} aria-label={`Next ${title} image`}><ArrowRight size={19} /></button>
      </figcaption>
    </figure>
  );
}
