"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { rotatorWords } from "@/features/portfolio/data";
import { useReveal } from "@/hooks/useReveal";

const TICKER = ["UX/UI", "PRODUCT DESIGN", "USER EXPERIENCE", "WIREFRAMES", "PROTOTYPES", "ACCESSIBILITY", "SEO", "ANALYTICS"];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdelhamid-bennaoum-2830b5399/", a11y: "hero.soc.linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/themktminds/", a11y: "hero.soc.ig" },
  { label: "WhatsApp", href: "https://wa.me/212705644819", a11y: "hero.soc.wa" },
  { label: "E-mail", href: "mailto:abdeelhameeed@gmail.com", a11y: "hero.soc.mail" },
];

const TITLE_WORDS = [
  { key: "hero.w1", cls: "", i: 0 },
  { key: "hero.w2", cls: "hero__word--accent", i: 1 },
  { key: "hero.w3", cls: "", i: 2 },
];

export function Hero() {
  const { lang, t } = useLanguage();
  const revealRef = useReveal();
  const [rotIdx, setRotIdx] = useState(0);
  const [heroInView, setHeroInView] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setRotIdx((i) => (i + 1) % rotatorWords[lang].length);
    }, 2400);
    return () => clearInterval(id);
  }, [lang]);

  useEffect(() => {
    if (typeof window.matchMedia !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHeroInView(true);
    } else {
      const tid = setTimeout(() => setHeroInView(true), 60);
      return () => clearTimeout(tid);
    }
  }, []);

  return (
    <section className={`hero ${heroInView ? "is-inview" : ""}`} id="top" ref={revealRef as React.RefObject<HTMLElement>}>
      <div className="container">
        <p className="hero__status mono" data-reveal>
          <span className="pulse" aria-hidden="true" />
          <span>{t("hero.status")}</span>
        </p>

        <div className="hero__grid">
          <div className="hero__content">
            <p className="hero__kicker mono" data-reveal>
              <span>{t("hero.kicker")}</span>
              <span className="hero__kicker-sep" aria-hidden="true">—</span>
              <span className="hero__rotator" aria-hidden="true">
                {rotatorWords[lang][rotIdx]}
              </span>
            </p>

            <h1 className="hero__title">
              {TITLE_WORDS.map((w) => (
                <span className="hero__line" key={w.key}>
                  <span
                    className={`hero__word ${w.cls}`}
                    style={{ "--i": w.i } as React.CSSProperties}
                    dangerouslySetInnerHTML={{ __html: t(w.key) }}
                  />
                </span>
              ))}
            </h1>

            <p className="hero__lead" data-reveal>{t("hero.lead")}</p>

            <div className="hero__actions" data-reveal>
              <Link href="#travaux" className="btn btn--solid btn--lg">
                <span>{t("hero.cta1")}</span>
                <span className="btn__arrow" aria-hidden="true">↓</span>
              </Link>
              <span className="btn btn--ghost btn--lg is-disabled" aria-disabled="true" title="CV à ajouter au projet">
                <span>{t("hero.cta2")}</span>
                <span className="btn__arrow" aria-hidden="true">↧</span>
              </span>
            </div>

            <ul className="hero__socials" data-reveal aria-label="Réseaux sociaux">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={t(s.a11y)}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__visual" data-reveal>
            <div className="hero__frame">
              <Image
                src="/assets/img/photo.webp"
                alt="Abdelhamid Bennaoum, étudiant en Communication Digitale à Casablanca"
                fill
                priority
                sizes="(max-width: 860px) 100vw, 36vw"
              />
              <span className="hero__frame-tag mono">{t("hero.photoTag")}</span>
            </div>
            <span className="hero__stamp mono" aria-hidden="true">
              SIGNAL<br />▼ ON
            </span>
          </div>
        </div>
      </div>

      <div className="hero__ticker mono" aria-hidden="true">
        <div className="hero__ticker-track">
          {[...TICKER, ...TICKER].map((word, i) => (
            <span key={i}>
              {word}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
