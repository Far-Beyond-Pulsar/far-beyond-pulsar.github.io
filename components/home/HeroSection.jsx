"use client";

import { videoUrl } from "@/lib/media.config";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play, ArrowDown, ArrowUpRight, Github } from "lucide-react";
import styles from "./Landing.module.css";

const scenes = [
  ["planet", "Orbit to ground"],
  ["beach", "Rocky coast"],
  ["mountains", "Mountain range"],
  ["ocean", "Open water"],
  ["bazaar", "Bazaar"],
];

export default function HeroSection() {
  const [active, select] = useState(0);
  const [scene, title] = scenes[active];
  const video = useRef(null);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const flythrough = scene === "planet" && !failed;

  useEffect(() => {
    setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const clip = video.current;
    if (!clip || paused) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) clip.play().catch(() => setPaused(true));
      else clip.pause();
    });
    observer.observe(clip);
    return () => {
      observer.disconnect();
      clip.pause();
    };
  }, [flythrough, paused]);

  return (
    <section className={styles.hero} aria-label="Pulsar engine renders">
      <Image key={scene} fill priority sizes="100vw" alt=""
        src={`/screenshots/render-${scene}.webp`}
        className={scene === "beach" ? styles.coast : styles.scene} />
      {flythrough && (
        <video ref={video} className={styles.film} muted playsInline loop preload="none"
          poster="/screenshots/render-planet.webp" aria-hidden="true">
          <source src={videoUrl("planet-descent.webm")} type="video/webm" />
          <source src={videoUrl("planet-descent.mp4")} type="video/mp4" onError={() => setFailed(true)} />
        </video>
      )}
      <div className={styles.frame}>
        <div className={styles.copy}>
          <h1>Pulsar</h1>
          <p>An open-source game engine built entirely in Rust.</p>
          <div className={styles.actions}>
            <a href="#blog">Explore the engine <ArrowDown size={17} /></a>
            <a href="https://github.com/Far-Beyond-Pulsar/Pulsar-Native">
              <Github size={18} /> View source <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className={styles.gallery}>
          <span aria-live="polite">{flythrough ? "Pre-rendered" : "Rendered in Pulsar"} <i>/</i> {scene === "planet" && failed ? "Planet" : title}</span>
          <div role="group" aria-label="Choose a scene">
            {flythrough && (
              <button className={styles.playback} aria-label={paused ? "Play flythrough" : "Pause flythrough"}
                onClick={() => setPaused(!paused)}>
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
            {scenes.map(([id, name], index) => (
              <button key={id} data-scene={id} aria-label={name} aria-pressed={active === index}
                onClick={() => select(index)}>
                <Image fill sizes="94px" alt="" src={`/screenshots/render-${id}.webp`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
