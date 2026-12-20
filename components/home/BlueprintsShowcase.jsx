"use client";

import styles from "./Sections.module.css";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function BlueprintsShowcase() {
  return (
    <section className={styles.blueprintsShowcase}>
      <div className={styles.inner}>
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-16 items-center">
          {/* Left — screenshot */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative overflow-hidden border border-white/[0.09]  bg-transparent">
              <div className="flex items-center gap-1.5 px-4 py-2.5 bg-transparent border-b border-white/[0.07]">
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#0ea5e9]/60" />
                <span className="ml-3 text-sm text-[color:var(--muted)] ">Blueprint Editor — player_controller.bp</span>
              </div>
              <Image
                src="/screenshots/editor-blueprints.webp"
                alt="Visual Blueprints"
                width={2200}
                height={1078}
                className="w-full h-auto"
              />
              <div className="flex items-center justify-between px-4 py-2 border-t border-white/[0.07] bg-transparent">
                <span className="text-sm text-[color:var(--muted)] ">node graph</span>
                <span className="text-sm text-[color:var(--muted)] ">#[blueprint]</span>
              </div>
            </div>
          </motion.div>

          {/* Right — text */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="order-1 lg:order-2"
          >
            <p className={styles.label}>

              Visual Scripting
            </p>
            <h2 className={styles.heading}>
              Blueprints that compile
              {" "}
              to native Rust.
            </h2>
            <p className="text-[color:var(--muted)] text-base leading-relaxed mb-6">
              Visual blueprint graphs are a first-class frontend for Rust code.
              Annotate any function with <code className="text-sm text-[color:var(--accent-text)] bg-white/[0.04] px-1.5 py-0.5 rounded">#[blueprint]</code> and
              it appears as a node in the graph editor. Pure functions, exec-flow nodes, events, and
              control flow are all supported out of the box.
            </p>
            <p className="text-[color:var(--muted)] text-base leading-relaxed mb-8">
              At runtime, blueprints execute through a lightweight bytecode VM that calls directly
              into Rust-backed dynamic libraries — giving designers fast iteration without touching
              source, and engineers full native performance where it counts.
            </p>
            <a
              href="/docs"
              className="inline-flex items-center gap-2 text-sm text-[color:var(--accent-text)] hover:text-[color:var(--accent-text)] font-semibold transition-colors"
            >
              Read the Blueprint docs
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
