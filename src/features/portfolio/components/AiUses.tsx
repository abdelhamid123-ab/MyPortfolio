"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aiUses } from "../data";

const TERMINAL_LINES = [
  "research market signals — niche: éducation digitale",
  "brainstorm 20 hooks pour carrousel Q4",
  "analyse concurrents × format d'engagement",
  "draft captions → ton: marque, voix: humaine",
  "automate calendrier → Metricool",
];

function Terminal() {
  const [run, setRun] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setRun(true);
      return;
    }
    const root = document.getElementById("ia");
    const el = document.getElementById("aiTerminal");
    if (!root || !el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRun(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`ai__terminal mono ${run ? "is-run" : ""}`} data-reveal aria-hidden="true">
      <div className="ai__terminal-bar">
        <span className="ai__dot" />
        <span className="ai__dot" />
        <span className="ai__dot" />
        <span className="ai__terminal-title">minds://workflow</span>
      </div>
      <div className={`ai__terminal-body ${run ? "" : ""}`} id="aiTerminal">
        {TERMINAL_LINES.map((line) => (
          <p key={line}>
            <span className="ai__prompt">$</span> {line}
          </p>
        ))}
        <p>
          <span className="ai__prompt">$</span> monitor + itérer →{" "}
          <span className="ai__ok">OK ✓</span>
        </p>
      </div>
    </div>
  );
}

export function AiUses() {
  const { lang, t } = useLanguage();
  const revealRef = useReveal<HTMLDivElement>();
  const uses = aiUses[lang];

  return (
    <section className="section section--paper-deep" id="ia">
      <div className="container" ref={revealRef}>
        <SectionHeading num="06" label={t("ai.label")} title={t("ai.title")} />
        <p className="section-head__intro" data-reveal>
          {t("ai.lead")}
        </p>

        <div className="ai__grid">
          <Terminal />

          <ul className="ai__uses" data-reveal>
            {uses.map((use, i) => (
              <li
                className="ai__use"
                data-reveal
                style={{ "--d": `${0.06 * i}s` } as React.CSSProperties}
                key={use.cmd}
              >
                <span className="ai__use-cmd">{use.cmd}</span>
                <p className="ai__use-text">{use.d}</p>
              </li>
            ))}
          </ul>
        </div>

        <p className="ai__note mono" data-reveal>
          {t("ai.note")}
        </p>
      </div>
    </section>
  );
}
