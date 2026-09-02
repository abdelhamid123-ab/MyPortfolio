"use client";

import { useLanguage } from "@/context/LanguageContext";

export function SiteFooter() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__copy">
          {t("footer.rights").replace("{year}", String(year))}
        </p>
        <p className="site-footer__loc mono">{t("footer.loc")}</p>
        <button
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {t("footer.top")}
        </button>
      </div>
    </footer>
  );
}
