import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";
import styles from "./ContactFooter.module.css";

const contacts = [
  { name: "Email", address: site.email, href: `mailto:${site.email}`, icon: Mail, external: false },
  { name: "GitHub", address: site.github.replace("https://", ""), href: site.github, icon: Github, external: true },
  { name: "LinkedIn", address: site.linkedin.replace("https://www.", "").replace(/\/$/, ""), href: site.linkedin, icon: Linkedin, external: true },
];

export default function ContactLinks({ compact = false }: { compact?: boolean }) {
  const links = compact ? [...contacts.slice(1), contacts[0]] : contacts;

  return (
    <ul className={compact ? styles.socials : styles.contactLinks} role="list">
      {links.map(({ name, address, href, icon: Icon, external }) => (
        <li key={name}>
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={compact ? name : undefined}
          >
            <span className={styles.iconBox}><Icon size={compact ? 22 : 19} aria-hidden="true" /></span>
            {!compact && (
              <>
                <strong>{name}</strong>
                <span className={styles.address}>{address}</span>
                <ArrowUpRight className={styles.linkArrow} size={17} aria-hidden="true" />
              </>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
