"use client";

import styles from "./Sections.module.css";

import Image from "next/image";
import { motion } from "framer-motion";

const PILLARS = [
  {
    logo: "/logos/rust.png",
    title: "Rust all the way down",
    body: "The editor, renderer, physics, and plugins are all standard Rust. Your project is a Cargo workspace with an ECS core — no managed runtime, no garbage collector. An optional bytecode VM for visual scripts calls into Rust-backed dynamic libraries, giving you rapid iteration without sacrificing native performance.",
    tag: "Cargo workspace",
    border: "hover:border-orange-500/20",
    glow: "hover:shadow-[0_0_40px_rgba(234,88,12,0.05)]",
  },
  {
    logo: "/logos/wgpu.png",
    title: "Helio — GPU-driven renderer",
    body: "Helio is Pulsar's custom wgpu renderer built from scratch. A GPU-driven pipeline with compute-shader culling and virtual geometry keeps CPU cost nearly flat as scene size grows — hundreds of millions of source triangles stream through at interactive rates. Zero-copy texture sharing keeps pixel data in VRAM through the full compositor stack.",
    tag: "wgpu · Vulkan · DX12 · Metal",
    border: "hover:border-[#0ea5e9]/20",
    glow: "hover:shadow-[0_0_40px_rgba(14,165,233,0.05)]",
  },
  {
    logo: "/logos/rapier.png",
    title: "Rapier3D physics",
    body: "Pure-Rust physics running on a dedicated background thread at a fixed 60 TPS — fully decoupled from the render loop. Rigid bodies, collision detection, joints, and constraints, all deterministic and WASM-compatible.",
    tag: "Background-threaded · 60 TPS",
    border: "hover:border-purple-500/20",
    glow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.05)]",
  },
];

export default function TechPillars() {
  return (
    <section id="features" className={styles.techPillars}>
      <div className={styles.inner}>
        {/* Section header — editorial, anchored */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <p className={styles.label}>

              Core Technology
            </p>
            <h2 className={styles.heading}>
              A stack chosen {" "}
              deliberately.
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-[color:var(--muted)] text-sm leading-relaxed max-w-[260px] text-sm "
          >
            Every component exists because it makes the engine better — not because it was trendy.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="divide-y divide-white/15 border-y border-white/15">
          {PILLARS.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={styles.pillar}
            >
              {/* Index + logo row */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-md bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                  <Image
                    src={p.logo}
                    alt=""
                    width={22}
                    height={22}
                    className="object-contain"
                  />
                </div>
                <span className="text-sm text-[color:var(--muted)]">
                  0{i + 1}
                </span>
              </div>

              <h3 className="text-white font-semibold text-xl tracking-tight leading-snug">
                {p.title}
              </h3>
              <p className="text-[color:var(--muted)] text-base leading-7">
                {p.body}
              </p>

              {/* Tag */}
              <div className="text-[color:var(--accent-text)]">
                <span className="inline-block text-sm text-[color:var(--muted)] ">
                  {p.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
