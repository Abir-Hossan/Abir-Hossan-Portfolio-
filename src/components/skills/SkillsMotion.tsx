"use client";

import { useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import styles from "./TechnologyShowcase.module.css";

export default function SkillsMotion({ children }: { children: ReactNode }) {
  const core = useRef<HTMLDivElement>(null);
  const visible = useInView(core);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <div ref={core} className={styles.presentation} data-ambient={visible && !paused && !reduced ? "running" : "paused"}>
      {children}
      <button
        className={styles.motionControl}
        type="button"
        aria-label={paused ? "Resume decorative animation" : "Pause decorative animation"}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
      </button>
    </div>
  );
}
