"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Send } from "lucide-react";
import styles from "./ContactFooter.module.css";

type Submission = {
  status: "idle" | "sending" | "success" | "error";
  message: string;
};

const fallbackError = "Your message could not be sent. Please try again or email Abir directly.";

export default function ContactForm() {
  const [submission, setSubmission] = useState<Submission>({ status: "idle", message: "" });
  const inFlight = useRef(false);
  const sending = submission.status === "sending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    const form = event.currentTarget;
    const nameField = form.elements.namedItem("name") as HTMLInputElement;
    const messageField = form.elements.namedItem("message") as HTMLTextAreaElement;
    const fields = new FormData(form);
    const payload = {
      name: nameField.value.trim(),
      email: String(fields.get("email") ?? "").trim(),
      message: messageField.value.trim(),
      website: String(fields.get("website") ?? ""),
    };

    if (payload.name.length < 2 || payload.message.length < 10) {
      const field = payload.name.length < 2 ? nameField : messageField;
      field.setCustomValidity(field === nameField ? "Enter at least two characters for your name." : "Enter at least ten characters for your message.");
      field.reportValidity();
      return;
    }

    inFlight.current = true;
    setSubmission({ status: "sending", message: "Sending your message…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null) as { ok?: boolean; error?: string } | null;

      if (!response.ok || result?.ok !== true) {
        setSubmission({ status: "error", message: result?.error || fallbackError });
        return;
      }

      form.reset();
      setSubmission({ status: "success", message: "Thanks for reaching out. Your message has been sent." });
    } catch {
      setSubmission({ status: "error", message: fallbackError });
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form className={styles.form} action="/api/contact" method="post" onSubmit={handleSubmit} aria-labelledby="contact-form-heading" aria-describedby="contact-form-description">
      <div className={styles.formHeader}>
        <span className={styles.iconBox}><Send size={24} aria-hidden="true" /></span>
        <div>
          <h3 id="contact-form-heading">Send a Message</h3>
          <p id="contact-form-description">Tell me about your project, idea, or opportunity.</p>
        </div>
      </div>
      <div className={styles.formFields}>
        <label>
          <span>Name <b aria-hidden="true">*</b></span>
          <input name="name" autoComplete="name" placeholder="Your name" minLength={2} maxLength={100} required readOnly={sending} onInput={(event) => event.currentTarget.setCustomValidity("")} />
        </label>
        <label>
          <span>Email <b aria-hidden="true">*</b></span>
          <input name="email" autoComplete="email" type="email" placeholder="you@example.com" maxLength={254} required readOnly={sending} />
        </label>
        <label className={styles.messageField}>
          <span>Message <b aria-hidden="true">*</b></span>
          <textarea name="message" placeholder="Tell me about your project, requirements, or idea..." rows={4} minLength={10} maxLength={5000} required readOnly={sending} onInput={(event) => event.currentTarget.setCustomValidity("")} />
        </label>
      </div>
      <label className="sr-only" aria-hidden="true">
        Leave this field empty
        <input name="website" autoComplete="off" tabIndex={-1} maxLength={200} />
      </label>
      <button className={styles.submit} type="submit" disabled={sending}>
        <Send size={20} aria-hidden="true" />
        {sending ? "Sending…" : "Send Message"}
        <ArrowRight className={styles.submitArrow} size={20} aria-hidden="true" />
      </button>
      <p className={styles.feedback} data-state={submission.status} role="status" aria-atomic="true">{submission.message}</p>
    </form>
  );
}
