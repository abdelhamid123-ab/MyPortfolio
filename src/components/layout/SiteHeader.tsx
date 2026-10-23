"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const NAV_DESKTOP = [
  { href: "#profil", num: "01", key: "nav.about" },
  { href: "#capacites", num: "02", key: "nav.skills" },
  { href: "#travaux", num: "03", key: "nav.work" },
  { href: "#etudes", num: "04", key: "nav.cases" },
  { href: "#demarche", num: "05", key: "nav.process" },
  { href: "#contact", num: "08", key: "nav.contact" },
];

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const links = document.querySelectorAll<HTMLElement>(".site-nav__link");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
            links.forEach((l) =>
              l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`)
            );
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [lang]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const toggleLang = () => setLang(lang === "fr" ? "en" : "fr");

  return (
    <>
      <header
        className={`site-header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}
        id="siteHeader"
      >
        <div className="container site-header__inner">
          <Link
            className="brand"
            href="#top"
            aria-label="Abdelhamid Bennaoum — retour en haut"
          >
            <span className="brand__mark">AB</span>
            <span className="brand__name">{t("brand.name")}</span>
            <span className="brand__tag">{t("brand.tag")}</span>
          </Link>

          <nav className="site-nav" aria-label="Navigation principale">
            <ul className="site-nav__list">
              {NAV_DESKTOP.map((item) => (
                <li key={item.key}>
                  <Link className="site-nav__link" href={item.href}>
                    <span className="site-nav__num">{item.num}</span>
                    <span>{t(item.key)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <button
              className="lang-toggle"
              onClick={toggleLang}
              aria-pressed={lang === "en"}
              aria-label={t("a11y.lang")}
            >
              <span className="lang-toggle__current">FR</span>
              <span className="lang-toggle__sep">/</span>
              <span>EN</span>
            </button>
            <Link className="btn btn--solid btn--sm site-header__cta" href="#contact">
              {t("nav.cta")}
            </Link>
            <button
              className="nav-burger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu is-open" id="mobileMenu">
          <nav aria-label="Menu mobile">
            <ul className="mobile-menu__list">
              {NAV_DESKTOP.map((item) => (
                <li key={item.key}>
                  <a href={item.href} onClick={() => setMenuOpen(false)}>
                    <span className="site-nav__num">{item.num}</span>
                    <span>{t(item.key)}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-menu__foot">
              <a href="assets/documents/CV-Abdelhamid-Bennaoum.pdf" download>
                {t("mobile.cv")}
              </a>
              <span className="mono">{t("mobile.loc")}</span>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
