import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ReactNode } from "react";
import ProjectsEffects from "@/components/projects/ProjectsEffects";
import SectionHeading from "@/components/ui/SectionHeading";
import { featuredProject, secondaryProjects, type Project } from "@/data/projects";
import { site } from "@/data/site";
import styles from "./Projects.module.css";

function TechnologyList({ technologies }: { technologies: readonly string[] }) {
  return (
    <ul className={styles.technologies} role="list" aria-label="Technologies">
      {technologies.map((technology) => <li key={technology}>{technology}</li>)}
    </ul>
  );
}

function ExternalProjectLink({
  href, children, primary = false, source = false,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
  source?: boolean;
}) {
  const Icon = source ? Github : ExternalLink;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={primary ? styles.primaryLink : styles.projectLink}
    >
      {children} <Icon size={14} aria-hidden="true" />
    </a>
  );
}

function SalonBookSources() {
  return (
    <>
      <ExternalProjectLink href={featuredProject.frontendUrl} source>Frontend source</ExternalProjectLink>
      <ExternalProjectLink href={featuredProject.backendUrl} source>Backend source</ExternalProjectLink>
    </>
  );
}

function CaseStudyLink({ id, title }: { id: string; title: string }) {
  return (
    <Link href={`/projects/${id}`} className={styles.projectLink} aria-label={`View ${title} case study`}>
      Case Study <ArrowUpRight size={14} aria-hidden="true" />
    </Link>
  );
}

function FeaturedCard() {
  const { id, title, category, description, technologies, liveUrl, highlights, screenshots } = featuredProject;

  return (
    <article className={`${styles.card} ${styles.featured}`} id={`project-${id}`} aria-labelledby={`${id}-title`} data-project-card>
      <div className={styles.featureMedia}>
        <div className={styles.primaryImage}>
          <Image src={screenshots.home.src} alt={screenshots.home.alt} fill sizes="(max-width: 1023px) 100vw, 670px" />
        </div>
        <div className={styles.inset}>
          <div className={styles.insetImage}>
            <Image src={screenshots.catalogue.src} alt={screenshots.catalogue.alt} fill sizes="(max-width: 679px) 120px, 230px" />
          </div>
          <span>Service catalogue</span>
        </div>
      </div>
      <div className={styles.featureBody}>
        <p className={styles.category}>{category}</p>
        <h3 className={styles.featureTitle} id={`${id}-title`}>{title}</h3>
        <p className={styles.featureDescription}>{description}</p>
        <ul className={styles.highlights} role="list" aria-label="SalonBook highlights">
          {highlights.map(({ title: highlight }) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <TechnologyList technologies={technologies} />
        <div className={styles.actions}>
          <CaseStudyLink id={id} title={title} />
          <ExternalProjectLink href={liveUrl} primary>Live demo</ExternalProjectLink>
          <SalonBookSources />
        </div>
      </div>
    </article>
  );
}

function SecondaryCard({ project }: { project: Project }) {
  const headingId = `${project.id}-title`;

  return (
    <article className={`${styles.card} ${styles.secondary}`} id={`project-${project.id}`} aria-labelledby={headingId} data-project-card>
      <div className={styles.secondaryImage}>
        <Image src={project.image} alt={`${project.title} application screenshot`} fill sizes="(max-width: 679px) 100vw, (max-width: 1023px) 50vw, 420px" />
      </div>
      <div className={styles.secondaryBody}>
        <p className={styles.category}>{project.category}</p>
        <h3 className={styles.secondaryTitle} id={headingId}>{project.title}</h3>
        <p>{project.description}</p>
        <p>{project.highlights}</p>
        <TechnologyList technologies={project.technologies} />
        <div className={styles.actions}>
          <CaseStudyLink id={project.id} title={project.title} />
          <ExternalProjectLink href={project.liveUrl}>Live demo</ExternalProjectLink>
          <ExternalProjectLink href={project.githubUrl} source>Source code</ExternalProjectLink>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-shell section-pad projects">
      <SectionHeading
        eyebrow="MY WORK"
        title="Featured Projects"
        description="Three web applications with live demos and source code."
      />
      <ProjectsEffects className={styles.grid}>
        <FeaturedCard />
        <div className={styles.secondaryGrid}>
          {secondaryProjects.map((project) => <SecondaryCard key={project.id} project={project} />)}
        </div>
      </ProjectsEffects>
      <div className={styles.more}>
        <a className={styles.projectLink} href={site.github} target="_blank" rel="noopener noreferrer">
          View more projects on GitHub <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
