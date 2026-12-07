import { Check, CodeXml, Infinity, Layers3, ShieldCheck, Star, Zap } from "lucide-react";
import CoreStack from "@/components/skills/CoreStack";
import SkillsMotion from "@/components/skills/SkillsMotion";
import TechnologyTabs from "@/components/skills/TechnologyTabs";
import styles from "@/components/skills/TechnologyShowcase.module.css";

const features = ["Modern & Scalable Architecture", "Secure & Maintainable Code", "Real-World Project Experience"];
const values = [
  { title: "Modern Stack", description: "Industry-standard tools", icon: Zap },
  { title: "End-to-End Development", description: "From UI to database", icon: Layers3 },
  { title: "Clean & Scalable", description: "Maintainable architecture", icon: Infinity },
  { title: "Production Ready", description: "Build · Deploy · Iterate", icon: ShieldCheck },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.showcase} aria-labelledby="skills-heading">
      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.waveTop} />
        <span className={styles.waveBottom} />
        <span className={styles.particles} />
      </div>
      <div className={styles.shell}>
        <header className={styles.intro} data-skill-reveal>
          <p className={styles.kicker}><CodeXml size={19} aria-hidden="true" /> Technology Showcase</p>
          <h2 id="skills-heading">Technologies I <span>Work With</span></h2>
          <p className={styles.summary}>A modern and reliable tech stack for building scalable, secure, and high-performance web applications from frontend to backend.</p>
        </header>

        <TechnologyTabs>
          <article className={styles.feature} aria-labelledby="skills-feature-heading">
            <div className={styles.featureCopy}>
              <p className={styles.featureBadge}><Star size={14} aria-hidden="true" /> Core Expertise</p>
              <h3 id="skills-feature-heading">Full-Stack<br /> Development</h3>
              <p className={styles.featureDescription}>Designing and building end-to-end web applications with modern technologies and best practices.</p>
              <ul className={styles.features} role="list">
                {features.map((feature) => <li key={feature}><span><Check size={12} aria-hidden="true" /></span>{feature}</li>)}
              </ul>
            </div>
            <SkillsMotion><CoreStack /></SkillsMotion>
          </article>
        </TechnologyTabs>

        <ul className={styles.values} role="list" aria-label="Development principles">
          {values.map(({ title, description, icon: Icon }) => (
            <li key={title}>
              <span className={styles.valueIcon}><Icon size={23} aria-hidden="true" /></span>
              <div><strong>{title}</strong><p>{description}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
