"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { navigation, site } from "@/data/site";
import styles from "./Header.module.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#home");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navigation.flatMap(({ href }) => {
      const element = document.getElementById(href.slice(1));
      return element ? [{ href, element }] : [];
    });
    let frame: number | undefined;

    function updateActiveSection() {
      frame = undefined;
      header.current?.toggleAttribute("data-scrolled", window.scrollY > 12);
      const threshold = (header.current?.getBoundingClientRect().bottom ?? 0) + 34;
      const root = document.documentElement;
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      const current = atEnd
        ? sections.at(-1)
        : sections.findLast(({ element }) => element.getBoundingClientRect().top <= threshold);
      setActiveSection(current?.href ?? "#home");
    }

    function scheduleUpdate() {
      if (frame === undefined) frame = window.requestAnimationFrame(updateActiveSection);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    const main = document.getElementById("main");
    if (main) observer.observe(main);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      observer.disconnect();
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 961px)");
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggle.current?.focus();
    }
    function handleOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    }
    function handleResize(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("pointerdown", handleOutside);
    desktop.addEventListener("change", handleResize);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("pointerdown", handleOutside);
      desktop.removeEventListener("change", handleResize);
    };
  }, [menuOpen]);

  function handleNavigation(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setMenuOpen(false);
    if (!menuOpen) return;

    const section = document.getElementById(event.currentTarget.hash.slice(1));
    if (!section) return;
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }

  return (
    <header className={styles.header} ref={header}>
      <div className={styles.bar}>
        <a className={styles.brand} href="#home" aria-label="Abir Hossan home" onClick={handleNavigation}>
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/images/identity/abir-hossan-signature-still.svg" />
            <Image src="/images/identity/abir-hossan-signature.svg" alt="" width={1000} height={383} unoptimized priority />
          </picture>
        </a>
        <button
          ref={toggle}
          className={styles.toggle}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>

        <nav
          id="primary-navigation"
          className={styles.navigation}
          data-open={menuOpen}
          aria-label="Main navigation"
        >
          <ul className={styles.links} role="list">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  aria-current={activeSection === item.href ? "location" : undefined}
                  href={item.href}
                  onClick={handleNavigation}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className={styles.resume}
            href={site.resumePath}
            download="Abir_Hossan_Resume.pdf"
            onClick={() => {
              if (menuOpen) {
                setMenuOpen(false);
                toggle.current?.focus({ preventScroll: true });
              }
            }}
          >
            <ArrowDownToLine size={17} aria-hidden="true" /> <span>Resume</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
