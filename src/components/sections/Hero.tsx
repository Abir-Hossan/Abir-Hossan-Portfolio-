import Image from "next/image";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-role">{site.role}</p>
        <h1 id="hero-title">{site.name}</h1>
        <p className="hero-lead">
          I build web apps with booking flows, dashboards, and APIs.
        </p>
        <p className="hero-description">
          One of my recent projects is StudioSpace, a marketplace where people
          can find creative spaces and send booking requests.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View my work <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="button button-outline" href="#contact">
            Get in touch
          </a>
        </div>

        <ul className="hero-socials" aria-label="Social profiles">
          <li>
            <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <Github size={17} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <Linkedin size={17} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} aria-label="Email Abir">
              <Mail size={17} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>

      <Image
        src="/images/hero/abir-hossan.webp"
        alt="Abir Hossan wearing a black mask and black hoodie"
        width={1261}
        height={1247}
        priority
        sizes="(max-width: 432px) calc(100vw - 28px), (max-width: 760px) 396px, (max-width: 1100px) 42vw, 440px"
        className="hero-portrait-image"
      />
    </section>
  );
}
