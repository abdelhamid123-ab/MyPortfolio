"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/useReveal";
import { Modal } from "@/components/ui/Modal";
import { projects, type Project } from "../data";

export function Works() {
  const { lang, t } = useLanguage();
  const revealRef = useReveal<HTMLDivElement>();
  const [selected, setSelected] = useState<Project | null>(null);
  const priority = ["alinqa", "flousi", "marketing-minds"];
  const orderedProjects = projects
    .filter((project) => !["bloom-books", "bloom-site"].includes(project.id))
    .sort((a, b) => {
    const ai = priority.indexOf(a.id);
    const bi = priority.indexOf(b.id);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });

  return (
    <section className="section" id="travaux">
      <div className="container" ref={revealRef}>
        <header className="section-head section-head--split" data-reveal>
          <div>
            <p className="mono section-head__label">
              <span className="section-head__num">03</span>
              <span>{t("work.label")}</span>
            </p>
            <h2
              className="section-head__title"
              dangerouslySetInnerHTML={{ __html: t("work.title") }}
            />
          </div>
          <p className="section-head__aside mono" data-reveal>
            {t("work.aside")}
          </p>
        </header>
      </div>

      <div className="work-list" role="list">
        {orderedProjects.map((project, i) => {
          const data = project[lang];
          return (
            <article
              className="work-item"
              data-reveal
              style={{ "--d": `${(i % 4) * 0.06}s` } as React.CSSProperties}
              key={project.id}
              role="listitem"
            >
              <span className="work-item__num">P{String(i + 1).padStart(2, "0")}</span>
              <h3 className="work-item__title">{data.title}</h3>
              <span className="work-item__cat">{data.cat}</span>
              <div className="work-item__meta">
                <span className="work-item__role">{data.role}</span>
                <span className="work-item__tools">{data.tools.join(" · ")}</span>
              </div>
              <span className="work-item__arrow" aria-hidden="true">↗</span>
              <button
                className="work-item__btn"
                type="button"
                aria-label={`${data.title} — ${data.cat}`}
                onClick={() => setSelected(project)}
              />
            </article>
          );
        })}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} labelledBy="modalTitle">
        {selected && <ProjectDetail project={selected} />}
      </Modal>
    </section>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  const { lang, t } = useLanguage();
  const data = project[lang];

  return (
    <>
      <img className="modal__cover" src={project.cover} alt={data.title} loading="lazy" />
      <div className="modal__content">
        <p className="mono modal__cat">{data.cat}</p>
        <h3 className="modal__title" id="modalTitle">{data.title}</h3>
        <p className="modal__desc">{data.role}</p>

        <div className="modal__section">
          <h4>{t("work.objective")}</h4>
          <p>{data.objective}</p>
        </div>
        <div className="modal__section">
          <h4>{t("work.contribution")}</h4>
          <p>{data.contribution}</p>
        </div>
        <div className="modal__section">
          <h4>{t("work.steps")}</h4>
          <ul className="modal__list">
            {data.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="modal__section">
          <h4>{t("work.tools")}</h4>
          <div className="modal__tools">
            {data.tools.map((tool) => (
              <span className="modal__tool" key={tool}>{tool}</span>
            ))}
          </div>
        </div>
        <div className="modal__section modal__result">
          <h4>{t("work.result")}</h4>
          <p>{data.result}</p>
        </div>
        <div className="modal__section">
          <h4>{t("work.learned")}</h4>
          <p>{data.learned}</p>
        </div>

        <div className="modal__cta">
          {project.featured && (
            <a className="btn btn--solid" href="#etudes">
              {t("work.case")}
            </a>
          )}
          <a
            className="btn btn--ghost"
            href={`mailto:abdeelhameeed@gmail.com?subject=${encodeURIComponent(
              "Projet — " + data.title
            )}`}
          >
              {t("nav.cta")}
          </a>
        </div>
      </div>
    </>
  );
}
