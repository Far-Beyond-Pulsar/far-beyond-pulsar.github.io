"use client";

import SceneGallery from "./SceneGallery";
import styles from "./Sections.module.css";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { videoUrl } from "@/lib/media.config";
import { motion } from "framer-motion";

const STATS = [
  { value: "0.1–1 m", label: "exact voxels" },
  { value: "64³", label: "cells per GPU-built chunk" },
  { value: "< 6 ms", label: "terrain GPU budget · 1440p · RTX 3060 (target)" },
];

const SPECS = [
  ["Planets", "Earth-sized cube-sphere planets, finite planes, or effectively infinite planes."],
  ["Chunk trees", "64³-cell chunks generated on the GPU and streamed as a cut of an octree per cube face."],
  ["Destructible", "Brushes from a single voxel up to the whole planet. An edit shows on the next frame."],
  ["Terrain layers", "Ordered layer stacks with presets (Earth, moon, desert, flat), craters, erosion, rivers, lakes and climate maps."],
  ["Caves & cliffs", "Generated cave networks, tunnels, chambers, ledges and overhangs."],
  ["Features", "Procedural trees, rocks and buildings, generated wherever a cell is asked for."],
  ["One world, two consumers", "CPU (collision, ray casts, edits) and GPU (generation, drawing) evaluate the same integer field, bit for bit."],
];

const GALLERY = [
  ["/screenshots/editor-forest.webp", "Voxel forest and mountains in the editor"],
  ["/screenshots/render-ridges.webp", "Eroded voxel ridgelines in low sun"],
  ["/screenshots/render-planet.webp", "A voxel planet seen from orbit, with clouds"],
  ["/screenshots/editor-terrain.webp", "Snow-capped voxel mountains from above"],
  ["/screenshots/editor-voxel.webp", "Terraced voxel hillside with pines"],
  ["/screenshots/editor-desert.webp", "Desert dunes and rock outcrops"],
  ["/screenshots/editor-hillside.webp", "Pine-covered voxel slopes"],
  ["/screenshots/editor-valley.webp", "A voxel valley below distant peaks"],
];

/** The pre-rendered flythrough: plays while on screen, falls back to its poster. */
function Clip({ poster, alt, className = "" }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || failed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [failed]);

  return (
    <div className={`relative overflow-hidden border border-white/[0.09] bg-transparent ${className}`}>
      {failed ? (
        <Image src={poster} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      ) : (
        <video
          ref={ref}
          className="absolute inset-0 w-full h-full object-cover"
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
        >
          {/* Tried in order: the browser skips a source whose type it cannot
              play, or whose file fails to load, and moves to the next. */}
          <source src={videoUrl("planet-descent.webm")} type='video/webm; codecs="vp9"' />
          <source src={videoUrl("planet-descent.mp4")} type='video/mp4; codecs="avc1.640028"' onError={() => setFailed(true)} />
        </video>
      )}
      <span className="absolute left-3 bottom-3 px-2 py-1 bg-black/60 backdrop-blur-sm text-sm text-[color:var(--muted)]">
        Pre-rendered · orbit to ground
      </span>
    </div>
  );
}

export default function VoxelShowcase() {
  return (
    <section className={styles.voxelShowcase}>
      <div className={styles.inner}>
        <motion.div
          className="max-w-2xl mb-12"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <p className={styles.label}>

            Voxel Worlds
          </p>
          <h2 className={styles.heading}>
            Dig anything,
            {" "}
            anywhere.
          </h2>
          <p className="text-[color:var(--muted)] text-base leading-relaxed">
            Destructible voxel terrain is a first-party plugin. Worlds are built from exact voxels,
            generated on the GPU and drawn from chunk trees — the goal is that you never see detail
            arrive or levels switch, from the ground to orbit.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="grid grid-cols-2 gap-3">
            <Clip
              poster="/screenshots/render-mountains.webp"
              alt="A flight from orbit down to a voxel planet's mountains"
              className="col-span-2 aspect-[16/10]"
            />
          </div>

          <div>
            <div className={styles.metrics}>
              {STATS.map((s) => (
                <div key={s.label} className="bg-transparent p-4">
                  <div className="text-xl font-semibold tracking-tight text-white mb-1">{s.value}</div>
                  <div className="text-sm text-[color:var(--muted)] leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
            <details className={styles.expand}>
              <summary>Terrain specifications</summary>
              <dl className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {SPECS.map(([k, v]) => (
                <div key={k} className="py-3.5 grid sm:grid-cols-[130px_1fr] gap-x-4 gap-y-1">
                  <dt className="text-sm text-[color:var(--accent-text)]">{k}</dt>
                  <dd className="text-sm text-[color:var(--muted)] leading-relaxed">{v}</dd>
                </div>
              ))}
              </dl>
            </details>
          </div>
        </div>

        <details className={styles.expand}>
          <summary>Explore voxel landscapes</summary>
          <SceneGallery images={GALLERY} title="terrain" />
        </details>
      </div>
    </section>
  );
}
