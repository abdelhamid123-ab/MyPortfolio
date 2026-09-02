"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { caps } from "../data";

export function Capacities() {
  const { lang, t } = useLanguage();
  const revealRef = useReveal<HTMLDivElement>();
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (key: string) => {
    setOpen((prev) => (prev === key ? null : key));
  };

  return (
    <section className="section section--paper-deep" id="capacites">
      <div className="container" ref={revealRef}>
        <SectionHeading num="02" label={t("caps.label")} title={t("caps.title")} />
        <p className="section-head__hint mono" data-reveal>
          {t("caps.hint")}
        </p>

        <ul className="caps" data-reveal aria-label="Domaines de compétences">
          {caps.map((cap, i) => {
            const data = cap[lang];
            const isOpen = open === cap.key;
            return (
              <li className="cap" key={cap.key}>
                <button
                  className="cap__trigger"
                  onClick={() => toggle(cap.key)}
                  aria-expanded={isOpen}
                  aria-controls={`cap-${cap.key}`}
                  id={`cap-btn-${cap.key}`}
                >
                  <span className="cap__num">{cap.n}</span>
                  <span className={`cap__name ${i % 3 === 1 ? "cap__name--serif" : ""}`}>
                    {data.name}
                  </span>
                  <span className="cap__plus" aria-hidden="true" />
                </button>
                <div
                  className="cap__panel"
                  id={`cap-${cap.key}`}
                  role="region"
                  aria-labelledby={`cap-btn-${cap.key}`}
                >
                  <div className="cap__panel-inner">
                    <div className="cap__panel-content">
                      {data.tags.map((tag) => (
                        <span className="cap__tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                      <span className="cap__tagline">{data.tagline}</span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
