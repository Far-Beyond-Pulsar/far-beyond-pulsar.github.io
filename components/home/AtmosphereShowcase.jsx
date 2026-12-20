"use client";

import styles from "./Sections.module.css";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const CARDS = [
  {
    src: "/screenshots/render-beach.webp",
    tag: "pulsar.sky",
    title: "Sky & weather",
    body: "A planet's air: atmosphere, the sun's colour through it, sun disc, aerial perspective and clouds. Presets give you Earth-like skies, and voxel worlds can tell the sky about the ground they sit on.",
  },
  {
    src: "/screenshots/render-ocean.webp",
    tag: "pulsar.water",
    title: "Ocean & water",
    body: "A camera-centred FFT ocean with Fresnel/GGX sun reflection and glints, refraction, Beer–Lambert extinction, foam, caustics and underwater light shafts. Shore waves are driven by a terrain-derived coastline map.",
    href: "https://pulsarnative.com/blog/2026-11-06-water-is-a-volume",
    cta: "Read: Water Is a Volume",
  },
  {
    src: "/screenshots/render-bazaar.webp",
    tag: "lights · fog · gi",
    title: "Lighting that holds together",
    body: "Local and directional lights with shadows and IES profiles, froxel-based volumetric fog, and world-space diffuse global illumination from a camera-centred probe clipmap.",
  },
];

const CHIPS = [
  ["Camera Lens", "Real lens prescriptions, spectral rays, pupil functions"],
  ["Corona", "GPU-native particle system"],
  ["Decals", "Projected onto surfaces"],
  ["Post Volumes", "Blended post-process settings"],
  ["Portals", "Openings that show another place"],
  ["Foliage & Wind", "Placed and drawn on the GPU"],
];

export default function AtmosphereShowcase() {
  return (
    <section className={styles.atmosphereShowcase}>
      <div className={styles.inner}>
        <motion.div
          className="max-w-2xl mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <p className={styles.label}>

            Atmosphere, Water &amp; Light
          </p>
          <h2 className={styles.heading}>
            Worlds that feel
            {" "}
            like places.
          </h2>
          <p className="text-[color:var(--muted)] text-base leading-relaxed">
            Each of these is its own plugin with its own renderer feature — switch it off in your
            project and the frame simply draws without it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {CARDS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-transparent">
                <Image src={c.src} alt={c.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="py-6">
                <span className="text-sm text-[color:var(--accent-text)]">{c.tag}</span>
                <h3 className="text-white font-semibold text-xl tracking-tight mt-2 mb-3">{c.title}</h3>
                <p className="text-[color:var(--muted)] text-base leading-relaxed">{c.body}</p>
                {c.href && (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-4 text-sm text-[color:var(--accent-text)] hover:text-[color:var(--accent-text)] transition-colors">
                    {c.cta}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <details className={styles.expand}>
          <summary>More rendering features</summary>
          <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7">
            {CHIPS.map(([t, d]) => (
              <div key={t} className="border-t border-white/15 py-4">
                <div className="text-sm text-white font-semibold">{t}</div>
                <div className="text-sm text-[color:var(--muted)] mt-0.5">{d}</div>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
