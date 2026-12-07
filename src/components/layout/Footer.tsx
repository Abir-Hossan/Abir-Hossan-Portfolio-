import Image from "next/image";
import ContactLinks from "@/components/contact/ContactLinks";
import FooterYear from "@/components/contact/FooterYear";
import styles from "@/components/contact/ContactFooter.module.css";
import { navigation, site } from "@/data/site";

const services = [
  "Web Application Development",
  "API & Backend Development",
  "Database Design & Integration",
  "Deployment & DevOps",
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerColumns}>
          <div className={styles.identity}>
            <div className={styles.identityHeader}>
              <picture>
                <source media="(prefers-reduced-motion: reduce)" srcSet="/images/identity/abir-hossan-signature-still.svg" />
                <Image src="/images/identity/abir-hossan-signature.svg" width={1000} height={383} alt="" unoptimized />
              </picture>
              <div>
                <p><strong>{site.name}</strong></p>
                <p>{site.role}</p>
              </div>
            </div>
            <p>Building modern, scalable, and user-centric web applications.</p>
          </div>
          <nav className={styles.footerGroup} aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            <ul role="list">
              {navigation.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </nav>
          <div className={styles.footerGroup}>
            <h2>Services</h2>
            <ul role="list">
              {services.map((service) => <li key={service}>{service}</li>)}
            </ul>
          </div>
          <div className={styles.footerGroup}>
            <h2>Stay Connected</h2>
            <ContactLinks compact />
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© <FooterYear initialYear={new Date().getFullYear()} /> {site.name}. All rights reserved.</p>
          <p className={styles.availability}>Available for new opportunities</p>
        </div>
      </div>
    </footer>
  );
}
