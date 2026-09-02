"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/useReveal";
import { submitContact } from "../services/api";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdelhamid-bennaoum-2830b5399/" },
  { label: "Instagram", href: "https://www.instagram.com/themktminds/" },
  { label: "WhatsApp", href: "https://wa.me/212622579414" },
];

type FormStatus = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUIRED_FIELDS = ["name", "email", "subject", "message"] as const;

export function Contact() {
  const { t } = useLanguage();
  const revealRef = useReveal<HTMLDivElement>();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [invalid, setInvalid] = useState<Set<string>>(new Set());

  const setField = (field: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    const bad = new Set<string>();
    const { name, email, subject, message } = form;
    if (!name.trim()) { errs.push(t("form.err.name")); bad.add("name"); }
    if (!email.trim()) { errs.push(t("form.err.email")); bad.add("email"); }
    else if (!EMAIL_RE.test(email)) { errs.push(t("form.err.emailFormat")); bad.add("email"); }
    if (!subject.trim()) { errs.push(t("form.err.subject")); bad.add("subject"); }
    if (!message.trim()) { errs.push(t("form.err.message")); bad.add("message"); }
    setInvalid(bad);

    const errorsEl = document.getElementById("formErrors");
    const statusEl = document.getElementById("formStatus");
    if (errs.length > 0) {
      if (errorsEl) errorsEl.textContent = errs.join(" · ");
      if (statusEl) statusEl.hidden = true;
      return;
    }

    if (errorsEl) errorsEl.textContent = "";
    setStatus("sending");
    try {
      if (form.website) {
        setStatus("success");
        if (statusEl) { statusEl.hidden = false; statusEl.textContent = t("form.ok"); }
        return;
      }
      const res = await submitContact(form);
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "", website: "" });
        if (statusEl) { statusEl.hidden = false; statusEl.textContent = t("form.ok"); }
      } else {
        setStatus("error");
        if (statusEl) { statusEl.hidden = false; statusEl.textContent = t("form.error"); }
      }
    } catch {
      setStatus("error");
      if (statusEl) { statusEl.hidden = false; statusEl.textContent = t("form.error"); }
    } finally {
      setStatus("idle");
    }
  };

  const fieldClass = (name: string) =>
    `form__field${invalid.has(name) ? " is-invalid" : ""}`;

  return (
    <section className="contact" id="contact">
      <div className="container" ref={revealRef}>
        <header className="contact__head" data-reveal>
          <p className="mono section-head__label">
            <span className="section-head__num">08</span>
            <span>{t("contact.label")}</span>
          </p>
          <h2
            className="contact__title"
            dangerouslySetInnerHTML={{ __html: t("contact.title") }}
          />
          <p className="contact__lead">{t("contact.lead")}</p>
        </header>

        <div className="contact__grid">
          <div className="contact__info" data-reveal>
            <a className="contact__mail" href="mailto:abdeelhameeed@gmail.com">
              abdeelhameeed@gmail.com
              <span className="btn__arrow" aria-hidden="true">↗</span>
            </a>

            <ul className="contact__channels">
              <li>
                <span className="mono contact__channel-label">{t("contact.social")}</span>
                <div className="contact__channel-links">
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  ))}
                </div>
              </li>
              <li>
                <span className="mono contact__channel-label">{t("contact.phone")}</span>
                <a className="contact__channel-links" href="tel:+212622579414">
                  +212 622-579414
                </a>
              </li>
              <li>
                <span className="mono contact__channel-label">{t("contact.loc")}</span>
                <span className="contact__channel-links">{t("contact.base")}</span>
              </li>
            </ul>

            <p className="contact__note mono" data-reveal>
              {t("contact.reply")}
            </p>
          </div>

          <form className="contact__form" onSubmit={submit} noValidate data-reveal>
            <div className="form__row">
              <div className={fieldClass("name")}>
                <label htmlFor="f-name">{t("form.name")}</label>
                <input
                  type="text"
                  id="f-name"
                  name="name"
                  autoComplete="name"
                  placeholder={t("form.namePh")}
                  value={form.name}
                  onChange={(e) => setField("name", e.target.value)}
                />
              </div>
              <div className={fieldClass("email")}>
                <label htmlFor="f-email">{t("form.email")}</label>
                <input
                  type="email"
                  id="f-email"
                  name="email"
                  autoComplete="email"
                  placeholder={t("form.emailPh")}
                  value={form.email}
                  onChange={(e) => setField("email", e.target.value)}
                />
              </div>
            </div>
            <div className={fieldClass("subject")}>
              <label htmlFor="f-subject">{t("form.subject")}</label>
              <input
                type="text"
                id="f-subject"
                name="subject"
                placeholder={t("form.subjectPh")}
                value={form.subject}
                onChange={(e) => setField("subject", e.target.value)}
              />
            </div>
            <div className={fieldClass("message")}>
              <label htmlFor="f-message">{t("form.message")}</label>
              <textarea
                id="f-message"
                name="message"
                rows={5}
                placeholder={t("form.messagePh")}
                value={form.message}
                onChange={(e) => setField("message", e.target.value)}
              />
            </div>
            <div className="form__field form__field--honey" aria-hidden="true">
              <label htmlFor="f-website">Website</label>
              <input
                type="text"
                id="f-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setField("website", e.target.value)}
              />
            </div>
            <div className="form__errors" id="formErrors" role="alert" aria-live="polite" />
            <button
              type="submit"
              className="btn btn--solid btn--lg btn--full"
              disabled={status === "sending"}
            >
              <span>{status === "sending" ? t("form.sending") : t("form.send")}</span>
              <span className="btn__arrow" aria-hidden="true">→</span>
            </button>
            <p className="form__status mono" id="formStatus" role="status" aria-live="polite" hidden />
          </form>
        </div>
      </div>

      <div className="contact__marquee mono" aria-hidden="true">
        <div className="contact__marquee-track">
          <span>{t("contact.mq1")}</span><i>✦</i>
          <span>{t("contact.mq2")}</span><i>✦</i>
          <span>{t("contact.mq3")}</span><i>✦</i>
          <span>{t("contact.mq1")}</span><i>✦</i>
          <span>{t("contact.mq2")}</span><i>✦</i>
          <span>{t("contact.mq3")}</span><i>✦</i>
        </div>
      </div>
    </section>
  );
}
