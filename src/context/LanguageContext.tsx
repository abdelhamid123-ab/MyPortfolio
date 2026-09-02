"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { translations, type Lang } from "@/features/portfolio/data";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");

  useEffect(() => {
    const isLang = (v: string | null): v is Lang => v === "fr" || v === "en";
    let next: Lang | null = null;
    try {
      const query = new URLSearchParams(window.location.search).get("lang");
      if (isLang(query)) next = query;
    } catch {
      /* ignore */
    }
    if (!next) {
      try {
        const stored = window.localStorage.getItem("minds-lang");
        if (isLang(stored)) next = stored;
      } catch {
        /* ignore */
      }
    }
    if (!next) {
      try {
        const nav = window.navigator.language?.toLowerCase() ?? "";
        next = nav.startsWith("en") ? "en" : "fr";
      } catch {
        next = "fr";
      }
    }
    if (next) {
      setLang(next);
      document.documentElement.lang = next;
    }
  }, []);

  const changeLang = (next: Lang) => {
    setLang(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("minds-lang", next);
    } catch {
      /* ignore */
    }
  };

  const t = (key: string): string => {
    const dict = (translations[lang] ?? translations.fr) as Record<string, string>;
    const fr = translations.fr as Record<string, string>;
    return dict[key] ?? fr[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
