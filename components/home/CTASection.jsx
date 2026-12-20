"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import Image from "next/image";
import styles from "./Sections.module.css";

export default function CTASection() {
  return (
    <section className={styles.closing}>
      <Image src="/screenshots/render-mountains.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div className={styles.inner}>
        {/* Kicker */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className={styles.label}
        >
          14 / Get Involved
          <span className="h-3 w-px bg-white/15 ml-1" />
          <span className="text-[color:var(--accent-text)] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse-dot" />
            In active development
          </span>
        </motion.div>

        <div className="flex flex-col gap-8">
          {/* Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h2 className={styles.heading}>
              Help shape
              <br />
              the engine.
            </h2>
            <p className="text-white text-base leading-relaxed max-w-lg">
              Pulsar's core systems are still being designed. The best time to influence
              its direction — and learn along the way — is right now.
            </p>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col sm:flex-row  items-stretch gap-3  shrink-0"
          >
            <Link
              href="/docs/docs/getting-started/installation/windows"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-sky-100 text-[color:var(--landing-bg)] text-sm font-semibold rounded transition-colors"
            >
              Build from source
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://github.com/orgs/Far-Beyond-Pulsar/discussions"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/[0.12] hover:border-white/[0.22] bg-white/[0.04] hover:bg-white/[0.07] text-white hover:text-white text-sm font-semibold rounded transition-all"
            >
              <Github className="w-4 h-4" />
              Join discussions
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
