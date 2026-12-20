"use client";

import Link from "next/link";
import { ArrowRight, Github, MessageSquare } from "lucide-react";

export default function FollowBand() {
  return (
    <section className="px-[5%] py-9 border-y border-white/[0.07] bg-transparent">
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p className="text-sm text-[color:var(--accent-text)] mb-2">
            Beta expected Q1–Q2 2027
          </p>
          <p className="text-white text-base font-semibold tracking-tight">
            Like what you see? Follow along as it comes together.
          </p>
        </div>
        <div className="flex flex-wrap gap-6">
          <Link
            href="/download"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-sky-100 text-[color:var(--landing-bg)] text-sm font-semibold rounded transition-colors"
          >
            Try the Hub preview
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="https://github.com/Far-Beyond-Pulsar/Pulsar-Native"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-2.5 text-white hover:text-white text-sm font-semibold rounded transition-all"
          >
            <Github className="w-4 h-4" />
            Star on GitHub
          </a>
          <a
            href="https://github.com/orgs/Far-Beyond-Pulsar/discussions"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 py-2.5 text-white hover:text-white text-sm font-semibold rounded transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            Discussions
          </a>
        </div>
      </div>
    </section>
  );
}
