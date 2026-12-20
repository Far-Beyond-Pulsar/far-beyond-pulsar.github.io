"use client";

import styles from "./Sections.module.css";

import EditorTour from "./EditorTour";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const FEATURES = [
  "Visual blueprint scripting backed by a Rust-native bytecode VM",
  "Multi-panel layout — dockable viewport, asset browser, terminal, profiler",
  "Integrated Rust Analyzer LSP for in-editor code intelligence",
  "Live scene editing with real-time physics preview at fixed 60 TPS",
  "Plugin system — extend the editor with hot-reloadable Rust DLLs",
  "Built-in database editor and project-level asset management",
];

export default function EditorPreview() {
  return (
    <section className={styles.editorPreview}>
      <div className={styles.inner}>
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-16 items-center">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
          >
            <p className={styles.label}>

              The Editor
            </p>
            <h2 className={styles.heading}>
              A professional environment,
              {" "}
              without the lock-in.
            </h2>
            <p className="text-[color:var(--muted)] text-base leading-relaxed mb-8">
              Pulsar's editor is built on GPUI — the same GPU-accelerated UI framework that
              powers the Zed editor. It runs in its own thread, meaning a game crash never
              takes down your workspace. Everything you see can be replaced or extended with a
              compiled Rust plugin.
            </p>

            <details className={styles.expand}>
              <summary>Editor features</summary>
              <ul className="space-y-3">
                {FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-[3px] flex-shrink-0 w-4 h-4 rounded-full bg-[#0ea5e9]/15 border border-[#0ea5e9]/30 flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-[color:var(--accent-text)]" />
                    </span>
                    <span className="text-sm text-[color:var(--muted)] leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </details>
          </motion.div>

          {/* Right — screenshot */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative"
          >
            <EditorTour />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
