"use client";

import { useRef, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const TRAITS = [
  { t: "about.t1.t", d: "about.t1.d" },
  { t: "about.t2.t", d: "about.t2.d" },
  { t: "about.t3.t", d: "about.t3.d" },
];

function Fact({
  value,
  suffix,
  text,
  labelKey,
}: {
  value?: number;
  suffix?: string;
  text?: string;
  labelKey: string;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<number | null>(value ?? null);

  useEffect(() => {
    if (value === undefined) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const duration = 1200;
    const animate = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(eased * value));
        if (progress < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [value]);

  return (
    <div className="fact">
      <dt className="fact__num">
        {text ? (
          <span className="fact__num--text">{text}</span>
        ) : (
          <span ref={ref}>{(display ?? value) as number}</span>
        )}
        {suffix && <span className="fact__suffix">{suffix}</span>}
      </dt>
      <dd className="fact__label mono">{t(labelKey)}</dd>
    </div>
  );
}

export function About() {
  const { t } = useLanguage();
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section className="section" id="profil">
      <div className="container" ref={revealRef}>
        <SectionHeading num="01" label={t("about.label")} title={t("about.title")} />

        <div className="about__grid">
          <div className="about__text" data-reveal>
            <p>{t("about.p1")}</p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </div>

          <dl className="about__facts" data-reveal>
            <Fact value={7} suffix="+" labelKey="about.fact1" />
            <Fact value={4} labelKey="about.fact2" />
            <Fact value={2025} labelKey="about.fact3" />
            <Fact text="AI" labelKey="about.fact4" />
          </dl>
        </div>

        <ul className="traits" data-reveal>
          {TRAITS.map((tr, i) => (
            <li className="trait" key={tr.t}>
              <span className="trait__index mono">T{i + 1}</span>
              <h3 className="trait__title">{t(tr.t)}</h3>
              <p className="trait__text">{t(tr.d)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
