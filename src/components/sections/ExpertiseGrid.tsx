import {
  ArrowUpRight,
  Database,
  Layers as Layers3,
  PanelsTopLeft,
  type LucideIcon,
} from "lucide-react";
import styles from "./ExpertiseGrid.module.css";

type Expertise = {
  id: string;
  icon: LucideIcon;
  category: string;
  title: string;
  description: string;
  technologies: readonly string[];
  footer?: string;
};

const expertise: readonly Expertise[] = [
  {
    id: "full-stack",
    icon: Layers3,
    category: "01 / CORE EXPERTISE",
    title: "Full-Stack Development",
    description:
      "Building complete web applications with modern frontend technologies, reliable backend services, and efficient database integration.",
    technologies: ["Next.js", "React", "TypeScript", "Node.js"],
    footer: "END-TO-END DEVELOPMENT",
  },
  {
    id: "backend",
    icon: Database,
    category: "02 / BACKEND",
    title: "Backend Engineering",
    description:
      "Developing REST APIs, authentication systems, and structured database architectures for reliable applications.",
    technologies: ["Express.js", "PostgreSQL", "MongoDB", "Drizzle ORM"],
  },
  {
    id: "product",
    icon: PanelsTopLeft,
    category: "03 / PRODUCT DEVELOPMENT",
    title: "Product Engineering",
    description:
      "Creating responsive interfaces with clean code, intuitive interactions, and maintainable architecture.",
    technologies: ["Tailwind CSS", "UI/UX", "Git", "Vercel"],
  },
];

function ExpertiseCard({
  id,
  icon: Icon,
  category,
  title,
  description,
  technologies,
  footer,
}: Expertise) {
  const headingId = `expertise-${id}`;

  return (
    <article
      className={footer ? `${styles.card} ${styles.featured}` : styles.card}
      aria-labelledby={headingId}
    >
      <header className={styles.cardHeader}>
        <p className={styles.category}>{category}</p>
        <Icon className={styles.icon} size={24} strokeWidth={1.65} aria-hidden="true" />
      </header>

      <div className={styles.content}>
        <h3 id={headingId} className={styles.title}>
          {title}
        </h3>
        <p className={styles.description}>{description}</p>

        <ul className={styles.badges} role="list" aria-label="Technologies and skills">
          {technologies.map((technology) => (
            <li key={technology} className={styles.badge}>
              {technology}
            </li>
          ))}
        </ul>
      </div>

      {footer && (
        <footer className={styles.cardFooter}>
          <span>{footer}</span>
          <ArrowUpRight className={styles.arrow} size={18} aria-hidden="true" />
        </footer>
      )}
    </article>
  );
}

export default function ExpertiseGrid() {
  return (
    <div className={styles.grid}>
      {expertise.map((item) => (
        <ExpertiseCard key={item.id} {...item} />
      ))}
    </div>
  );
}
