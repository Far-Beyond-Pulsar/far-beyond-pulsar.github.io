"use client";

import SceneGallery from "./SceneGallery";
import styles from "./Sections.module.css";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const STATS = [
  { value: "400M+", label: "source triangles in the demo scene" },
  { value: "~3M", label: "triangles actually rasterized per frame" },
  { value: "3", label: "tiers: hardware, software, dense" },
];

const GALLERY = [
  ["/screenshots/helio-6.webp", "VG Museum — full scene"],
  ["/screenshots/helio-3.webp", "Scanned statue, full detail"],
  ["/screenshots/helio-4.webp", "Cluster LOD up close"],
  ["/screenshots/helio-2.webp", "Dense asset instancing"],
  ["/screenshots/helio-8.webp", "Sub-pixel error tolerance"],
  ["/screenshots/helio-9.webp", "Macro view, no popping"],
];


export default function HelioShowcase() {
  return (
    <section className={styles.helioShowcase}>
      <div className={styles.inner}>
        <motion.div
          className="max-w-2xl mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <p className={styles.label}>

            Helio Renderer
          </p>
          <h2 className={styles.heading}>
            Not enough triangles?
            {" "}
            Not a problem.
          </h2>
          <p className="text-[color:var(--muted)] text-base leading-relaxed">
            Helio's virtual geometry selects detail per cluster on the GPU, so scanned,
            film-grade assets render at full fidelity without hand-built LODs. Every shot
            below is captured live from Helio's VG Museum demo.
          </p>
          <a
            href="https://pulsarnative.com/blog/2026-10-22-virtual-geometry"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-5 text-sm text-[color:var(--accent-text)] hover:text-[color:var(--accent-text)] font-semibold transition-colors"
          >
            Read: Not Enough Triangles
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className={styles.metrics}>
          {STATS.map((s) => (
            <div key={s.label} className="bg-transparent p-5 sm:p-7">
              <div className="text-xl font-semibold tracking-tight text-white mb-1.5">{s.value}</div>
              <div className="text-sm sm:text-sm text-[color:var(--muted)] leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <SceneGallery images={GALLERY} title="Helio" />
      </div>
    </section>
  );
}
