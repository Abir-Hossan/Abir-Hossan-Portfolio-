"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { technologies, technologyCategories, type TechnologyId } from "@/data/skills";
import TechnologyMark from "./TechnologyMark";
import styles from "./TechnologyShowcase.module.css";

const pointerQuery = "(min-width: 821px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const cardEntrance: Variants = {
  active: (index: number) => ({ opacity: 1, y: 0, transition: { duration: 0.32, delay: index * 0.035, ease: "easeOut" } }),
  inactive: { opacity: 0, y: 7, transition: { duration: 0.15, ease: "easeIn" } },
};

function moveSpotlight(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || !window.matchMedia(pointerQuery).matches) return;

  const target = event.currentTarget;
  const bounds = target.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
  target.style.setProperty("--spot-x", `${x * 100}%`);
  target.style.setProperty("--spot-y", `${y * 100}%`);
  target.style.setProperty("--tilt-x", `${(0.5 - y) * 9}deg`);
  target.style.setProperty("--tilt-y", `${(x - 0.5) * 9}deg`);
}

function resetSpotlight(event: PointerEvent<HTMLDivElement>) {
  for (const property of ["--spot-x", "--spot-y", "--tilt-x", "--tilt-y"]) {
    event.currentTarget.style.removeProperty(property);
  }
}

function TechnologyCard({ id }: { id: TechnologyId }) {
  const { name, description, color } = technologies[id];

  return (
    <div
      className={styles.cardFrame}
      style={{ "--brand": color } as CSSProperties}
      onPointerMove={moveSpotlight}
      onPointerLeave={resetSpotlight}
    >
      <div className={styles.card}>
        <span className={styles.cardIcon}><TechnologyMark id={id} /></span>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function TechnologyTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = technologyCategories.length - 1;
    const positions: Record<string, number> = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    };
    if (!Object.hasOwn(positions, event.key)) return;

    event.preventDefault();
    const next = positions[event.key];
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className={styles.categories} data-skill-reveal>
      <div className={styles.tabs} role="tablist" aria-label="Technology categories">
        {technologyCategories.map(({ id, label }, index) => {
          const selected = active === index;
          return (
            <button
              className={styles.tab}
              key={id}
              type="button"
              role="tab"
              id={`skills-tab-${id}`}
              aria-selected={selected}
              aria-controls={`skills-panel-${id}`}
              tabIndex={selected ? 0 : -1}
              ref={(node) => { tabs.current[index] = node; }}
              onClick={() => setActive(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {selected && (
                <motion.span
                  className={styles.selectedTab}
                  layoutId={reduced ? undefined : "skills-category-indicator"}
                  transition={{ type: "spring", stiffness: 420, damping: 37 }}
                  aria-hidden="true"
                />
              )}
              <span className={styles.tabLabel}>{label}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.panels}>
        {technologyCategories.map(({ id, featured }, index) => {
          const selected = active === index;
          return (
            <div
              className={styles.panel}
              key={id}
              id={`skills-panel-${id}`}
              role="tabpanel"
              aria-labelledby={`skills-tab-${id}`}
              aria-hidden={!selected}
              inert={!selected}
              tabIndex={selected ? 0 : -1}
              data-active={selected}
            >
              <ul className={styles.cardGrid} role="list" style={{ "--columns": featured.length } as CSSProperties}>
                {featured.map((technology, position) => (
                  <motion.li
                    className={styles.cardItem}
                    style={{ "--reveal-offset": `${position * 8}%` } as CSSProperties}
                    key={technology}
                    custom={position}
                    variants={reduced ? undefined : cardEntrance}
                    initial={false}
                    animate={reduced ? { opacity: 1, y: 0, transition: { duration: 0 } } : selected ? "active" : "inactive"}
                  >
                    <TechnologyCard id={technology} />
                  </motion.li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
