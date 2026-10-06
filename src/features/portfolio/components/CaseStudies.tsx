"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Modal } from "@/components/ui/Modal";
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
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  return (
    <section className="section section--ink" id="etudes">
      <div className="container" ref={revealRef}>
        <SectionHeading num="04" label={t("cases.label")} title={t("cases.title")} onInk />
      </div>

      <div className="cases container">
        {caseStudies.map((cs: CaseStudy) => {
          const data = cs[lang];
          return (
            <article className="case" data-reveal key={cs.id}>
              <div className="case__body">
                <figure className="case__cover">
                  <img src={cs.cover} alt={data.title} loading="lazy" />
                  <figcaption className="case__caption mono">
                    <span>{data.title}</span>
                    <span>{cs.num} / 02</span>
                  </figcaption>
                </figure>

                <div className="case__preview">
                  <div className="case__meta">
                    <span className="case__number" aria-hidden="true">
                      {cs.num}
                    </span>
                    <span className="mono case__label">{t("cases.label")}</span>
                  </div>
                  <span className="mono case__tag">{data.tag}</span>
                  <h3 className="case__title">{data.title}</h3>
                  <p className="case__intro serif">{data.intro}</p>
                  <button
                    className="case__cta"
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setSelected(cs)}
                  >
                    <span>{t("work.case")}</span>
                    <span className="case__cta-icon" aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        labelledBy="caseModalTitle"
        closeLabel={t("a11y.close")}
      >
        {selected && <CaseStudyDetail caseStudy={selected} />}
      </Modal>
    </section>
  );
}

function CaseStudyDetail({ caseStudy }: { caseStudy: CaseStudy }) {
  const { lang, t } = useLanguage();
  const data = caseStudy[lang];

  return (
    <div className="case-modal">
      <div className="case-modal__hero">
        <img src={caseStudy.cover} alt="" />
        <div className="case-modal__overlay">
          <p className="mono case-modal__tag">{data.tag}</p>
          <h3 className="case-modal__title" id="caseModalTitle">{data.title}</h3>
          <p className="case-modal__intro serif">{data.intro}</p>
        </div>
      </div>

      <ol className="case-modal__steps">
        {STEPS.map((step, idx) => (
          <li className="case-modal__step" key={step.field}>
            <span className="case-modal__step-num">0{idx + 1}</span>
            <div>
              <h4 className="case-modal__step-title">{t(step.i18n)}</h4>
              <p className="case-modal__step-text">{data[step.field]}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
