"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "../data";

export function Process() {
  const { lang, t } = useLanguage();
  const revealRef = useReveal<HTMLDivElement>();
  const steps = process[lang];

  return (
    <section className="section" id="demarche">
      <div className="container" ref={revealRef}>
        <SectionHeading num="05" label={t("process.label")} title={t("process.title")} />
        <ol className="process">
          {steps.map((step, i) => (
            <li
              className="process__item"
              data-reveal
              style={{ "--d": `${0.07 * i}s` } as React.CSSProperties}
              key={i}
            >
              <span className="process__num">0{i + 1}</span>
              <h3 className="process__title">{step.t}</h3>
              <p className="process__text">{step.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
