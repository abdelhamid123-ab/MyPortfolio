"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journey } from "../data";

export function Journey() {
  const { lang, t } = useLanguage();
  const revealRef = useReveal<HTMLDivElement>();
  const steps = journey[lang];

  return (
    <section className="section" id="parcours">
      <div className="container" ref={revealRef}>
        <SectionHeading num="07" label={t("journey.label")} title={t("journey.title")} />
        <ol className="journey">
          {steps.map((step, i) => (
            <li
              className="journey__item"
              data-reveal
              style={{ "--d": `${0.06 * i}s` } as React.CSSProperties}
              key={`${step.y}-${step.t}`}
            >
              <span className="journey__year">{step.y}</span>
              <div>
                <h3 className="journey__title">{step.t}</h3>
                <p className="journey__role">{step.r}</p>
                <p className="journey__text">{step.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
