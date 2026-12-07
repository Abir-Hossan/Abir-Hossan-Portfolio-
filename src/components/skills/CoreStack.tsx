import type { CSSProperties } from "react";
import { Layers3 } from "lucide-react";
import { coreStack, technologies } from "@/data/skills";
import TechnologyMark from "./TechnologyMark";
import styles from "./TechnologyShowcase.module.css";

export default function CoreStack() {
  return (
    <figure className={styles.core} data-skill-reveal>
      <figcaption className={styles.hub}>
        <Layers3 aria-hidden="true" size={25} strokeWidth={1.6} />
        <span>Full-Stack<br /> Development</span>
      </figcaption>
      <div className={styles.coreField} aria-hidden="true">
        <div className={styles.grid} />
        <div className={styles.halo} data-ambient-shape />
        <div className={styles.orbitTrack} />
        <div className={styles.rotor} data-ambient-shape />
        <svg className={styles.connections} viewBox="0 0 100 100" preserveAspectRatio="none">
          {coreStack.map(({ id, x, y }) => (
            <line key={id} x1={x} y1={y} x2="50" y2="49" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className={styles.hubShape} />
      </div>
      <ul className={styles.nodes} aria-label="Core technologies" role="list">
        {coreStack.map(({ id, x, y }, index) => (
          <li key={id} className={styles.node} style={{ "--x": `${x}%`, "--y": `${y}%`, "--phase": `-${index * 0.74}s` } as CSSProperties}>
            <span className={styles.nodeBadge} data-ambient-shape><TechnologyMark id={id} size={21} /></span>
            <span className={styles.nodeLabel}>{technologies[id].name}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
