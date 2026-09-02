"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caseStudies, type CaseStudy } from "../data";

const STEPS = [
  { field: "challenge", i18n: "cases.challenge" },
  { field: "strategy", i18n: "cases.strategy" },
  { field: "execution", i18n: "cases.execution" },
  { field: "result", i18n: "cases.result" },
  { field: "learned", i18n: "cases.learned" },
] as const;

export function CaseStudies() {
  const { lang, t } = useLanguage();
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section className="section section--ink" id="etudes">
      <div className="container" ref={revealRef}>
        <SectionHeading num="04" label={t("cases.label")} title={t("cases.title")} onInk />
      </div>

      <div className="cases">
        {caseStudies.map((cs: CaseStudy) => {
          const data = cs[lang];
          return (
            <article className="case" data-reveal key={cs.id}>
              <header className="case__head">
                <span className="case__number">{cs.num}</span>
                <h3 className="case__title">{data.title}</h3>
                <span className="mono cap__tag case__tag">{data.tag}</span>
                <p
                  className="case__intro serif"
                  style={{ marginTop: "1rem", fontSize: "1.25rem", color: "var(--accent)" }}
                >
                  {data.intro}
                </p>
                <div className="case__cover">
                  <img src={cs.cover} alt={data.title} loading="lazy" />
                </div>
              </header>

              <div className="case__steps">
                {STEPS.map((step, idx) => (
                  <div className="case__step" key={step.field}>
                    <span className="case__step-num">0{idx + 1}</span>
                    <div>
                      <h4 className="case__step-title">{t(step.i18n)}</h4>
                      <p className="case__step-text">{data[step.field]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
