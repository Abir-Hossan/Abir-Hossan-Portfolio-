"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ProjectsEffects({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = root.current;
    if (!grid) return;

    const desktopMotion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cards = grid.querySelectorAll<HTMLElement>("[data-project-card]");

    function moveSpotlight(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !desktopMotion.matches || !(event.target instanceof Element)) return;

      const card = event.target.closest<HTMLElement>("[data-project-card]");
      if (!card) return;

      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
    }

    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && !reducedMotion.matches) {
      observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          if (!reducedMotion.matches) target.setAttribute("data-project-revealed", "");
          currentObserver.unobserve(target);
        });
      }, { threshold: 0.12 });
      cards.forEach((card) => observer?.observe(card));
    }

    function syncSpotlight() {
      if (!grid) return;
      if (desktopMotion.matches) grid.addEventListener("pointermove", moveSpotlight, { passive: true });
      else grid.removeEventListener("pointermove", moveSpotlight);
    }

    syncSpotlight();
    desktopMotion.addEventListener("change", syncSpotlight);
    return () => {
      observer?.disconnect();
      desktopMotion.removeEventListener("change", syncSpotlight);
      grid.removeEventListener("pointermove", moveSpotlight);
    };
  }, []);

  return <div className={className} ref={root}>{children}</div>;
}
