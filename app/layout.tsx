import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const siteUrl = "https://abdelhamidbennaoum.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Abdelhamid Bennaoum | Digital Marketer & Content Creator",
  description:
    "Abdelhamid Bennaoum — Digital Marketer & Content Creator based in Casablanca, Morocco. Projects in digital marketing, AI, content creation and UX.",
  authors: [{ name: "Abdelhamid Bennaoum" }],
  keywords:
    "Abdelhamid Bennaoum, digital marketing, content creator, AI marketing, social media, branding, content strategy, UX, Casablanca, Morocco",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      fr: "/",
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Abdelhamid Bennaoum | Digital Marketer & Content Creator",
    description:
      "Digital Marketer & Content Creator based in Casablanca, Morocco. Projects in digital marketing, AI, content creation and UX.",
    images: [{ url: "/assets/img/og-card.webp", width: 1200, height: 630 }],
    siteName: "Abdelhamid Bennaoum — Portfolio",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdelhamid Bennaoum | Digital Marketer & Content Creator",
    description:
      "Digital Marketer & Content Creator based in Casablanca, Morocco. Projects in digital marketing, AI, content creation and UX.",
    images: ["/assets/img/og-card.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#EBE8DF",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Abdelhamid Bennaoum",
  url: siteUrl + "/",
  email: "mailto:abdeelhameeed@gmail.com",
  telephone: "+212622579414",
  jobTitle: "Digital Marketer & Content Creator",
  description:
    "Abdelhamid Bennaoum is a Digital Marketer and Content Creator based in Casablanca, Morocco, focused on digital marketing, AI, content creation and UX.",
  image: siteUrl + "/assets/img/photo.webp",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Casablanca",
    addressCountry: "MA",
  },
  knowsAbout: [
    "Digital Marketing",
    "Content Creation",
    "Artificial Intelligence",
    "UX",
    "Social Media Strategy",
    "Content Strategy",
    "SEO",
    "Personal Branding",
  ],
  knowsLanguage: ["ar", "fr", "en", "zh"],
  sameAs: [
    "https://ma.linkedin.com/in/abdelhamid-bennaoum-2830b5399/",
    "https://www.instagram.com/themktminds/",
  ],
  alumniOf: { "@type": "CollegeOrUniversity", name: "ISGI" },
};

const creativeWorkJsonLd = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: "Marketing Minds",
  description:
    "Educational page about digital marketing, digital tools and artificial intelligence, created by Abdelhamid Bennaoum.",
  creator: {
    "@type": "Person",
    name: "Abdelhamid Bennaoum",
    url: siteUrl + "/",
  },
  keywords: ["digital marketing", "content creation", "social media", "AI", "education"],
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Abdelhamid Bennaoum — Portfolio",
  url: siteUrl + "/",
  description:
    "Portfolio of Abdelhamid Bennaoum, Digital Marketer & Content Creator based in Casablanca, Morocco.",
  author: { "@type": "Person", name: "Abdelhamid Bennaoum" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        {/* Google tag (gtag.js) — GA4 */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-LBCHPL5J8K"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-LBCHPL5J8K');`,
          }}
        />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P56LGH8R');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              personJsonLd,
              creativeWorkJsonLd,
              webSiteJsonLd,
            ]),
          }}
        />
      </head>
      <body>
        {/* GTM noscript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P56LGH8R"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
