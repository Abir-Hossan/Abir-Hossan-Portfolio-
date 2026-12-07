import CoreStack from "@/components/skills/CoreStack";
import SkillsMotion from "@/components/skills/SkillsMotion";
import TechnologyMark from "@/components/skills/TechnologyMark";
import TechnologyTabs from "@/components/skills/TechnologyTabs";
import styles from "@/components/skills/TechnologyShowcase.module.css";
import { technologies, technologyCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className={`section-pad ${styles.showcase}`} aria-labelledby="skills-heading">
      <div className="section-shell">
        <header className={styles.intro} data-skill-reveal>
          <p className="eyebrow">My Technology Stack</p>
          <h2 id="skills-heading">Technologies &amp; Tools <span>Behind My Work</span></h2>
          <p>A curated collection of technologies, frameworks, and tools I use to build modern, scalable, and reliable web applications.</p>
        </header>

        <SkillsMotion><CoreStack /></SkillsMotion>

        <TechnologyTabs />

        <section className={styles.toolkit} aria-labelledby="skills-toolkit" data-skill-reveal>
          <h3 id="skills-toolkit">The Complete Toolkit</h3>
          <div className={styles.toolkitGroups}>
            {technologyCategories.map(({ id, shortLabel, featured, additional = [] }) => (
              <div key={id} className={styles.toolkitGroup}>
                <h4>{shortLabel}</h4>
                <ul role="list">
                  {[...featured, ...additional].map((technology) => (
                    <li key={technology}>
                      <TechnologyMark id={technology} size={15} />
                      {technologies[technology].name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
