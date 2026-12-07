"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowUpRight, Box, Database, Layers3, Monitor, Pause, Play, Wrench } from "lucide-react";
import { completeStack, technologies, technologyGroups, type TechnologyId } from "@/data/skills";
import TechnologyMark from "./TechnologyMark";
import styles from "./TechnologyShowcase.module.css";

type Group = keyof typeof technologyGroups;
type Filter = Group | "all";

const icons = { all: Layers3, frontend: Monitor, backend: Database, tools: Wrench, deployment: Box };
const defaultGroups = ["frontend", "backend", "tools"] as const;
const filters: readonly Filter[] = ["all", ...defaultGroups, "deployment"];
const label = (filter: Filter) => filter === "all" ? "All Technologies" : technologyGroups[filter].tab;

function CategoryCard({ group, selected, onSelect }: { group: Group; selected: boolean; onSelect: (group: Group) => void }) {
  const { heading, description, badges } = technologyGroups[group];
  const Icon = icons[group];

  return (
    <article className={styles.categoryCard}>
      <span className={styles.categoryIcon}><Icon size={27} aria-hidden="true" /></span>
      <div className={styles.categoryContent}>
        <h3>{heading}</h3>
        <p>{description}</p>
        <ul className={styles.badges} role="list" aria-label={`${heading} technologies`}>
          {badges.map((id) => <li key={id}><TechnologyMark id={id} size={16} /><span>{technologies[id].name}</span></li>)}
        </ul>
      </div>
      <button className={styles.categoryArrow} type="button" aria-label={selected ? "Show all technologies" : `Filter by ${label(group)}`} onClick={() => onSelect(group)}>
        <ArrowUpRight size={17} aria-hidden="true" />
      </button>
    </article>
  );
}

function TechnologyRail({ ids, filter }: { ids: readonly TechnologyId[]; filter: Filter }) {
  const track = useRef<HTMLUListElement>(null);
  const lastFilter = useRef<Filter | null>(null);
  const [paused, setPaused] = useState(false);
  const [canLoop, setCanLoop] = useState(false);

  useEffect(() => {
    const current = track.current;
    if (!current) return;
    const element = current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover: hover)");
    let cycle = 0;
    let position = element.scrollLeft;
    let displayed = position;
    let previousTime = 0;
    let frame = 0;
    let visible = false;
    let touching = false;

    function animate(time: number) {
      const seconds = previousTime ? Math.min(time - previousTime, 50) / 1000 : 0;
      previousTime = time;
      if (!touching && !(hover.matches && element.matches(":hover")) && document.activeElement !== element) {
        if (Math.abs(element.scrollLeft - displayed) > 1) position = element.scrollLeft;
        position -= seconds * 25;
        // Both copies share the same spacing, so wrapping is visually seamless.
        if (position < 0) position += cycle;
        element.scrollLeft = position;
        displayed = element.scrollLeft;
      }
      frame = requestAnimationFrame(animate);
    }

    function schedule() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      if (visible && cycle && !paused) frame = requestAnimationFrame(animate);
    }

    function measure() {
      const wasLooping = element.hasAttribute("data-loop");
      element.toggleAttribute("data-loop", !reducedMotion.matches);
      const first = element.querySelector<HTMLElement>("li");
      const copy = element.querySelector<HTMLElement>("[data-copy]");
      const distance = first && copy ? copy.offsetLeft - first.offsetLeft : 0;
      const allowed = !reducedMotion.matches && distance > 0 && distance >= element.clientWidth - 1;
      cycle = allowed ? distance : 0;
      element.toggleAttribute("data-loop", allowed);
      setCanLoop(allowed);
      if (lastFilter.current !== filter || wasLooping !== allowed) element.scrollLeft = allowed ? cycle : 0;
      lastFilter.current = filter;
      position = displayed = element.scrollLeft;
      schedule();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(element);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    intersection.observe(element);
    const startTouch = () => { touching = true; };
    const endTouch = () => { touching = false; };
    element.addEventListener("touchstart", startTouch, { passive: true });
    element.addEventListener("touchend", endTouch, { passive: true });
    element.addEventListener("touchcancel", endTouch, { passive: true });
    reducedMotion.addEventListener("change", measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      element.removeEventListener("touchstart", startTouch);
      element.removeEventListener("touchend", endTouch);
      element.removeEventListener("touchcancel", endTouch);
      reducedMotion.removeEventListener("change", measure);
    };
  }, [filter, paused]);

  function move(direction: -1 | 1) {
    const element = track.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: direction * element.clientWidth * 0.77, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <section className={styles.rail} aria-labelledby="skills-rail-title">
      <div className={styles.railHeading}>
        <h3 id="skills-rail-title">{filter === "all" ? "Complete Technology Stack" : `${label(filter)} Stack`}</h3>
        {canLoop && <button className={styles.railPlayback} type="button" aria-label={paused ? "Resume the technology carousel" : "Pause the technology carousel"} aria-controls="skills-rail" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>}
      </div>
      <div className={styles.railBody}>
        <ul
          id="skills-rail"
          className={styles.track}
          ref={track}
          role="list"
          tabIndex={0}
          aria-label="Technology carousel"
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }}
        >
          {ids.map((id) => <li key={id} title={technologies[id].description}><TechnologyMark id={id} size={29} /><span>{technologies[id].name}</span></li>)}
          {ids.map((id) => <li key={`copy-${id}`} data-copy aria-hidden="true"><TechnologyMark id={id} size={29} /><span>{technologies[id].name}</span></li>)}
        </ul>
      </div>
    </section>
  );
}

export default function TechnologyTabs({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<Filter>("all");
  const tabs = useRef<Partial<Record<Filter, HTMLButtonElement>>>({});
  const groups = active === "all" ? defaultGroups : [active];
  const ids = active === "all" ? completeStack : [...technologyGroups[active].badges, ...technologyGroups[active].extra];

  function select(filter: Filter, focus = false) {
    setActive(filter);
    if (focus) tabs.current[filter]?.focus();
  }

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = filters.length - 1;
    const destinations: Record<string, number> = { ArrowLeft: (index + last) % filters.length, ArrowRight: (index + 1) % filters.length, Home: 0, End: last };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    select(filters[destinations[event.key]], true);
  }

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="Technology categories">
        {filters.map((filter, index) => {
          const Icon = icons[filter];
          return (
            <button
              key={filter}
              id={`skills-tab-${filter}`}
              type="button"
              role="tab"
              aria-selected={filter === active}
              aria-controls="skills-panel"
              tabIndex={filter === active ? 0 : -1}
              ref={(node) => { if (node) tabs.current[filter] = node; }}
              onClick={() => select(filter)}
              onKeyDown={(event) => handleKeys(event, index)}
            >
              <Icon size={18} aria-hidden="true" /> {label(filter)}
            </button>
          );
        })}
      </div>
      <div id="skills-panel" role="tabpanel" tabIndex={0} aria-labelledby={`skills-tab-${active}`}>
        <div className={styles.composition} data-skill-reveal>
          {children}
          <div className={styles.categoryStack} data-filter={active} key={active}>
            {groups.map((group) => <CategoryCard key={group} group={group} selected={active === group} onSelect={(next) => select(active === next ? "all" : next, true)} />)}
          </div>
        </div>
        <TechnologyRail ids={ids} filter={active} />
      </div>
    </>
  );
}
