import type { CSSProperties } from "react";
import { coreStack, technologies } from "@/data/skills";
import TechnologyMark from "./TechnologyMark";
import styles from "./TechnologyShowcase.module.css";

const tile = "M148 137 222 90Q240 79 258 90L332 137Q347 147 332 157L258 203Q240 214 222 203L148 157Q133 147 148 137Z";
const rim = "M140 149V159Q140 166 149 172L222 219Q240 230 258 219L331 172Q340 166 340 159V149L258 203Q240 214 222 203Z";

export default function CoreStack() {
  return (
    <figure className={styles.core} aria-label="Full-stack technology illustration">
      <svg className={styles.coreArt} viewBox="0 0 480 340" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="skills-layer" x2="0.8" y2="1">
            <stop stopColor="#37246d" />
            <stop offset=".52" stopColor="#4f2498" />
            <stop offset="1" stopColor="#bd73f5" />
          </linearGradient>
          <linearGradient id="skills-rim">
            <stop stopColor="#6d30cb" />
            <stop offset=".5" stopColor="#f3acff" />
            <stop offset="1" stopColor="#6526b2" />
          </linearGradient>
          <linearGradient id="skills-orbit" x2="1" y2="1">
            <stop stopColor="#f288ff" />
            <stop offset=".57" stopColor="#742bcd" stopOpacity=".28" />
            <stop offset="1" stopColor="#b64cff" />
          </linearGradient>
          <radialGradient id="skills-platform" r=".55">
            <stop stopColor="#fff2ff" />
            <stop offset=".22" stopColor="#e483ff" />
            <stop offset=".52" stopColor="#8a2ad8" />
            <stop offset="1" stopColor="#3a1267" />
          </radialGradient>
          <radialGradient id="skills-aura">
            <stop stopColor="#ac31ed" stopOpacity=".47" />
            <stop offset="1" stopColor="#ac31ed" stopOpacity="0" />
          </radialGradient>
          <filter id="skills-orbit-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <ellipse cx="240" cy="178" rx="193" ry="135" fill="url(#skills-aura)" />
        <ellipse cx="240" cy="307" rx="153" ry="28" fill="url(#skills-aura)" />
        <ellipse cx="239" cy="311" rx="143" ry="24" fill="#1b0c39" />
        <ellipse cx="239" cy="300" rx="143" ry="23" fill="url(#skills-platform)" stroke="#bc69ff" strokeOpacity=".68" />
        <ellipse cx="239" cy="300" rx="96" ry="16" fill="none" stroke="#d284ff" strokeOpacity=".42" />
        <ellipse cx="239" cy="154" rx="202" ry="111" fill="none" stroke="url(#skills-orbit)" strokeWidth="1.4" filter="url(#skills-orbit-glow)" />
        <ellipse className={styles.orbitalTrace} data-ambient-shape cx="239" cy="154" rx="202" ry="111" fill="none" stroke="#efb4ff" strokeWidth="2" pathLength="100" strokeDasharray="3 47" filter="url(#skills-orbit-glow)" />
        {[84, 44, 0].map((offset) => (
          <g key={offset} transform={`translate(0 ${offset})`}>
            <path d={rim} fill="url(#skills-rim)" opacity={offset === 84 ? ".6" : "1"} />
            <path d={tile} fill="url(#skills-layer)" stroke="#da94ff" strokeWidth="1.4" opacity={offset === 84 ? ".7" : "1"} />
          </g>
        ))}
        <path d="m224 134-21 13 21 13m32-26 21 13-21 13m-8-32-15 38" fill="none" stroke="#fbebff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#skills-orbit-glow)" />
      </svg>
      <ul className={styles.nodes} aria-label="Core technologies" role="list">
        {coreStack.map(({ id, x, y }, index) => (
          <li key={id} className={styles.node} style={{ "--x": `${x}%`, "--y": `${y}%`, "--phase": `-${index * 0.68}s` } as CSSProperties}>
            <span className={styles.nodeBadge} data-ambient-shape><TechnologyMark id={id} size={35} /></span>
            <span className="sr-only">{technologies[id].name}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
