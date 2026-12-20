"use client";

import Image from "next/image";
import { useState } from "react";

import styles from "./Landing.module.css";

const tools = [
  ["ocean", "Level editor", "Inspect the ocean and lighting in the viewport."],
  ["terrain", "Voxel terrain", "View the terrain from above."],
  ["interior", "Scene authoring", "Arrange props and lighting in an interior."],
  ["nebula", "Viewport", "Inspect the sky against the world grid."],
  ["forest", "Forest", "Place trees, shape terrain and check the lighting from the player’s point of view."],
  ["blueprints", "Visual scripting", "Connect nodes to define how objects respond to events in your scene."],
  ["materials", "Material graph", "Combine textures and shader inputs, then inspect the surface in the preview."],
  ["assets", "Asset browser", "Browse project files alongside the viewport and bring models into a scene."],
];

export default function EditorTour() {
  const [active, select] = useState(0);
  const [image, name] = tools[active];
  return (
    <figure className={styles.tour}>
      <a href={`/screenshots/editor-${image}.webp`} aria-label={`Open full-size ${name} screenshot`}>
        <Image width={1600} height={900} alt={name} src={`/screenshots/editor-${image}.webp`} />
      </a>
      <figcaption aria-live="polite">{tools[active][2]}</figcaption>
      <div role="group" aria-label="Editor screenshots">
        {tools.map(([id, label], index) => (
          <button key={id} aria-pressed={active === index} onClick={() => select(index)}>
            {label}
          </button>
        ))}
      </div>
    </figure>
  );
}
