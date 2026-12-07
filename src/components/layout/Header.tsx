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

    const desktop = window.matchMedia("(min-width: 801px)");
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
        <div className={styles.lighting} aria-hidden="true">
          <svg className={styles.wave} viewBox="0 0 580 104" preserveAspectRatio="none" focusable="false">
            <defs>
              <linearGradient id="header-wave-glow">
                <stop stopColor="#6922c3" stopOpacity="0" />
                <stop offset=".43" stopColor="#a339fb" stopOpacity=".58" />
                <stop offset=".68" stopColor="#7a24e0" stopOpacity=".43" />
                <stop offset="1" stopColor="#4f199c" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 15C151-42 203-5 284 51C365 107 434 110 580 65C433 139 331 118 258 67C173 8 133-11 0 24Z" fill="url(#header-wave-glow)" />
            <path d="M0 15C151-42 203-5 284 51C365 107 434 110 580 65" fill="none" stroke="url(#header-wave-glow)" strokeWidth="2" />
          </svg>
        </div>
        <a className={styles.brand} href="#home" aria-label="Abir Hossan home" onClick={handleNavigation}>
          <Image src="/images/identity/abir-hossan-signature.svg" alt="" width={1000} height={383} unoptimized priority />
        </a>

        <nav
          id="primary-navigation"
          className={styles.navigation}
          data-open={menuOpen}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              aria-current={activeSection === item.href ? "location" : undefined}
              href={item.href}
              onClick={handleNavigation}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a
            className={styles.resume}
            href={site.resumePath}
            download="Abir_Hossan_Resume.pdf"
          >
            <ArrowDownToLine size={17} aria-hidden="true" /> <span>Resume</span>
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
        </div>
      </div>
    </header>
  );
}
