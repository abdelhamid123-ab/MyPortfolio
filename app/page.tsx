"use client";

import { useEffect } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  Hero,
  About,
  Capacities,
  Works,
  CaseStudies,
  Process,
  AiUses,
  Journey,
} from "@/features/portfolio/components";
import { Contact } from "@/features/contact/components/Contact";
import { useReveal } from "@/hooks/useReveal";
import { useLanguage } from "@/context/LanguageContext";
import { Cursor } from "@/components/ui/Cursor";

function PageState() {
  const { lang } = useLanguage();
  useReveal(lang);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        document.body.classList.toggle("is-scrolled", window.scrollY > 12);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}

export default function Home() {
  return (
    <div>
      <PageState />
      <Cursor />
      <a className="skip-link" href="#main">
        Aller au contenu principal / Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Capacities />
        <Works />
        <CaseStudies />
        <Process />
        <AiUses />
        <Journey />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
