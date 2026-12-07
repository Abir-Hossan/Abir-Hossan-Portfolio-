import SectionHeading from "@/components/ui/SectionHeading";
import ExpertiseGrid from "./ExpertiseGrid";

export default function About() {
  return (
    <section id="about" className="about section-shell section-pad">
      <SectionHeading
        eyebrow="ABOUT ME"
        title={
          <>
            Turning Ideas Into
            <br />
            <span className="gradient-text">Real Digital Experiences</span>
          </>
        }
        description="I'm Abir Hossan, a Full-Stack Developer working across frontend and backend development. I build practical features such as search filters, booking systems, dashboards, and REST APIs. I enjoy turning complex requirements into intuitive user experiences while keeping the underlying code clean, efficient, and maintainable."
      />

      <ExpertiseGrid />
    </section>
  );
}
