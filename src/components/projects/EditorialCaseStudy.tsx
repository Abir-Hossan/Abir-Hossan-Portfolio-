import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, type LucideIcon } from "lucide-react";
import styles from "./EditorialCaseStudy.module.css";

type Screenshot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  description: string;
  preview?: boolean;
};

type CaseStudyLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  primary?: boolean;
};

export type CaseStudy = {
  id: string;
  title: string;
  category: string;
  description: string;
  links: CaseStudyLink[];
  hero: Screenshot;
  overview: string[];
  gallery: Screenshot[];
  galleryNote?: string;
  features: readonly (readonly [string, string])[];
  implementation: { title: string; content: string; href: string; link: string }[];
  workflowTitle: string;
  workflow: readonly (readonly [string, string])[];
  workflowNote: string;
  stack: readonly (readonly [string, string])[];
};

function ProjectLinks({ links }: { links: CaseStudyLink[] }) {
  return (
    <div className="case-study-actions">
      {links.map(({ label, href, icon: Icon, primary }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`case-study-button ${primary ? "case-study-primary" : "case-study-secondary"}`}
        >
          {label} <Icon size={15} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}



function ScreenshotFigure({ shot, hero = false }: { shot: Screenshot; hero?: boolean }) {
  return (
    <figure className={styles.figure}>
      <a className={shot.preview ? `${styles.imageLink} ${styles.preview}` : styles.imageLink} href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full image: ${shot.label}`}>
        <Image
          src={shot.src}
          width={shot.width}
          height={shot.height}
          alt={shot.alt}
          sizes={hero ? "(max-width: 1120px) 100vw, 1040px" : "(max-width: 700px) 100vw, 520px"}
          priority={hero}
        />
      </a>
      <figcaption className={styles.caption}>
        <strong>{shot.label}</strong>
        <span>{shot.description}</span>
      </figcaption>
    </figure>
  );
}

export default function EditorialCaseStudy({ study }: { study: CaseStudy }) {
  const { id, title, category, description, links, hero, overview, gallery, galleryNote, features, implementation, workflow, workflowTitle, workflowNote, stack } = study;
  return (
    <main className={`case-study-page ${styles.page}`}>
      <div className="case-study-lighting" aria-hidden="true">
        <div className="case-study-glow case-study-glow-one" />
      </div>
      <article className="case-study-container">
        <nav className="case-study-topbar" aria-label="Project navigation">
          <Link href="/#projects" className="case-study-back">
            <ArrowLeft size={15} aria-hidden="true" /> Back to Featured Projects
          </Link>
        </nav>

        <header className={styles.hero}>
          <div className="case-study-hero-copy">
            <p className="case-study-eyebrow">{category}</p>
            <h1>{title}<span>.</span></h1>
            <p className="case-study-lead">{description}</p>
          </div>
          <ProjectLinks links={links} />
        </header>
        <ScreenshotFigure shot={hero} hero />

        <section className={styles.section} aria-labelledby={`${id}-overview`}>
          <h2 id={`${id}-overview`}>Project overview</h2>
          {overview.map((paragraph) => <p key={paragraph} className={styles.intro}>{paragraph}</p>)}
        </section>

        <section className={`${styles.section} ${styles.reveal}`} aria-labelledby={`${id}-interface`}>
          <h2 id={`${id}-interface`}>Interface showcase</h2>
          <div className={styles.gallery}>
            {gallery.map((shot) => <ScreenshotFigure key={shot.src} shot={shot} />)}
          </div>
          {galleryNote && <p className={styles.note}>{galleryNote}</p>}
        </section>

        <section className={`${styles.section} ${styles.reveal}`} aria-labelledby={`${id}-features`}>
          <h2 id={`${id}-features`}>Core features</h2>
          <div className={styles.features}>
            {features.map(([name, detail]) => (
              <div key={name} className={styles.panel}><h3>{name}</h3><p>{detail}</p></div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.reveal}`} aria-labelledby={`${id}-implementation`}>
          <h2 id={`${id}-implementation`}>Technical implementation</h2>
          <div className={styles.implementation}>
            {implementation.map(({ title: area, content, href, link }) => (
              <div key={area} className={styles.panel}>
                <h3>{area}</h3><p>{content}</p>
                <a className={styles.source} href={href} target="_blank" rel="noopener noreferrer">{link} <ArrowUpRight size={14} aria-hidden="true" /></a>
              </div>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.reveal}`} aria-labelledby={`${id}-engineering`}>
          <h2 id={`${id}-engineering`}>{workflowTitle}</h2>
          <ol className={styles.workflow}>
            {workflow.map(([step, detail]) => (
              <li key={step}><h3>{step}</h3><p>{detail}</p></li>
            ))}
          </ol>
          <p className={styles.note}>{workflowNote}</p>
        </section>

        <section className={styles.section} aria-labelledby={`${id}-stack`}>
          <h2 id={`${id}-stack`}>Technology stack</h2>
          <ul className={styles.stack} role="list">
            {stack.map(([technology, mark]) => (
              <li key={technology}>
                <svg width="20" height="20" aria-hidden="true" focusable="false" fill="currentColor">
                  <use href={`/images/projects/salonbook-stack.svg#${mark}`} />
                </svg>
                {technology}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.footer} aria-labelledby={`${id}-links`}>
          <h2 id={`${id}-links`}>Project links</h2>
          <ProjectLinks links={links} />
        </section>
      </article>
    </main>
  );
}
