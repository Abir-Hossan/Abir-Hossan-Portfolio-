import ContactForm from "@/components/contact/ContactForm";
import ContactLinks from "@/components/contact/ContactLinks";
import styles from "@/components/contact/ContactFooter.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
      <div className={styles.contactDecor} aria-hidden="true" />
      <div className={styles.contactInner}>
        <div className={styles.intro}>
          <div className={styles.eyebrow}><span>Contact</span></div>
          <h2 id="contact-heading">
            Let&apos;s Create<br /> Something<br /> <em>Meaningful.</em>
          </h2>
          <p>Have a project in mind? I&apos;d love to hear about it. Let&apos;s discuss your idea and turn it into a real product.</p>
          <ContactLinks />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
