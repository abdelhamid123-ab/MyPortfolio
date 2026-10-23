export type Lang = "fr" | "en";

export interface Localized {
  fr: string;
  en: string;
}

const translations = {
  fr: {
    "a11y.skip": "Aller au contenu principal",
    "a11y.lang": "Passer en anglais",
    "a11y.close": "Fermer",
    "brand.name": "Abdelhamid Bennaoum",
    "brand.tag": "UX/UI · Product Design",
    "nav.about": "Profil",
    "nav.skills": "Capacités",
    "nav.work": "Travaux",
    "nav.process": "Démarche",
    "nav.contact": "Contact",
    "nav.cases": "Études de cas",
    "nav.cta": "Discutons",
    "mobile.cv": "Télécharger le CV",
    "mobile.loc": "Casablanca, Maroc",
    "hero.status": "Stage PFE · disponible dès le 15 mars 2027",
    "hero.kicker": "UX/UI Designer · Product Thinker",
    "hero.lead":
      "Étudiant en Communication Digitale et passionné par l’UX/UI Design, je conçois des expériences intuitives, accessibles et centrées sur l’utilisateur. Je relie créativité, réflexion UX et stratégie digitale pour répondre à de vrais besoins.",
    "hero.cta1": "Explorer mes projets",
    "hero.cta2": "Télécharger mon CV",
    "hero.w1": 'DESIGNING DIGITAL',
    "hero.w2": 'EXPERIENCES',
    "hero.w3": 'THAT MATTER<span class="hero__dot">.</span>',
    "hero.photoTag": "base · Casablanca, MA",
    "hero.soc.linkedin": "Profil LinkedIn",
    "hero.soc.ig": "Compte Instagram",
    "hero.soc.wa": "Contacter sur WhatsApp",
    "hero.soc.mail": "Envoyer un e-mail",
    "about.label": "Profil",
    "about.title": 'Entre conception produit et stratégie digitale, <em class="serif">je cherche le sens avant l’effet.</em>',
    "about.p1":
      "Je suis Abdelhamid, étudiant en Communication Digitale à Casablanca. Je développe aujourd’hui ma pratique en UX/UI et Product Design, tout en m’appuyant sur mes bases en marketing, SEO et analytics.",
    "about.p2":
      "Une année en Chine m’a appris à être autonome, adaptable et curieux. Aujourd’hui, je combine cette ouverture culturelle avec une méthode : écouter, comprendre, créer, tester, améliorer.",
    "about.p3":
      "Mon approche : clarifier le problème, organiser l’information, concevoir une réponse lisible puis l’améliorer. Je distingue ce que j’ai déjà pratiqué de ce que je continue à apprendre.",
    "about.fact1": "projets réels & académiques",
    "about.fact2": "langues parlées",
    "about.fact3": "fondation Marketing Minds",
    "about.fact4": "dans mon workflow quotidien",
    "about.t1.t": "Créatif",
    "about.t1.d": "Des idées transformées en visuels, en mots et en concepts qui racontent une histoire.",
    "about.t2.t": "Organisé",
    "about.t2.d": "Calendriers éditoriaux, objectifs clairs, pipeline structuré : rien n’est laissé au hasard.",
    "about.t3.t": "Curieux",
    "about.t3.d": "Veille permanente sur les tendances, les outils et les nouvelles pratiques digitales.",
    "caps.label": "Capacités",
    "caps.title": 'Huit domaines. Un même objectif : <em class="serif">envoyer le bon signal.</em>',
    "caps.hint": "↑ cliquez pour ouvrir chaque domaine",
    "work.label": "Travaux",
    "work.title": 'Des projets où le design répond à <em class="serif">un besoin concret.</em>',
    "work.aside": "(UX/UI · Product · Digital)",
    "work.role": "Mon rôle",
    "work.objective": "Objectif",
    "work.contribution": "Ma contribution",
    "work.steps": "Étapes du travail",
    "work.tools": "Outils",
    "work.result": "Résultat & impact",
    "work.learned": "Ce que j’ai appris",
    "work.cta": "Ouvrir le projet",
    "work.case": "Étude de cas complète",
    "work.close": "Fermer",
    "cases.label": "Études de cas",
    "cases.title": 'Deux projets racontés <em class="serif">de bout en bout.</em>',
    "cases.challenge": "Le défi",
    "cases.strategy": "La stratégie",
    "cases.execution": "L’exécution",
    "cases.result": "Le résultat",
    "cases.learned": "Ce que j’ai appris",
    "process.label": "Démarche",
    "process.title": 'Une démarche claire, <em class="serif">adaptée au niveau de preuve disponible.</em>',
    "ai.label": "IA & Technologie",
    "ai.title": 'L’IA est mon copilote, <em class="serif">pas ma signature.</em>',
    "ai.lead":
      "Je ne demande pas à l’IA de créer à ma place — je l’utilise pour aller plus vite, plus loin et plus précis : recherche, idées, analyse, création, automatisation, expérimentation.",
    "ai.note": "Règle d’or : l’humain décide, l’IA accélère. Le goût, le jugement et la stratégie restent humains.",
    "journey.label": "Parcours",
    "journey.title": 'Une trajectoire qui n’a pas <em class="serif">attendu le diplôme.</em>',
    "contact.label": "Contact",
    "contact.title": 'Une idée ? <em class="serif">Construisons-la.</em>',
    "contact.lead":
      "Stage, freelance, collaboration ou simple échange sur le digital — ma boîte mail est ouverte.",
    "contact.social": "Réseaux",
    "contact.phone": "Téléphone",
    "contact.loc": "Base",
    "contact.base": "Casablanca, Maroc — remote-friendly",
    "contact.reply": "Réponse sous 24 h — souvent moins.",
    "contact.mq1": "VOUS AVEZ UNE IDÉE",
    "contact.mq2": "VOUS AVEZ UN PROJET",
    "contact.mq3": "PARLONS-EN",
    "form.name": "Nom",
    "form.email": "E-mail",
    "form.subject": "Sujet",
    "form.message": "Message",
    "form.send": "Envoyer le message",
    "form.namePh": "Votre nom",
    "form.emailPh": "vous@exemple.com",
    "form.subjectPh": "Stage, projet, collaboration…",
    "form.messagePh": "Parlez-moi de votre projet.",
    "footer.rights": "© {year} Abdelhamid Bennaoum. Conçu & codé à la main.",
    "footer.loc": "33°34′ N — 7°35′ W · Casablanca",
    "footer.top": "↑ Haut",
    "form.err.name": "Merci d’indiquer votre nom.",
    "form.err.email": "Merci d’indiquer votre e-mail.",
    "form.err.emailFormat": "Le format de l’e-mail est invalide.",
    "form.err.subject": "Merci d’indiquer un sujet.",
    "form.err.message": "Merci d’écrire un message.",
    "form.ok": "Merci ! Votre message a bien été envoyé.",
    "form.sending": "Envoi…",
    "form.error": "Une erreur est survenue. Écrivez-moi directement : abdeelhameeed@gmail.com",
    "form.fail": "Merci de corriger les champs indiqués.",
  },
  en: {
    "a11y.skip": "Skip to main content",
    "a11y.lang": "Switch to French",
    "a11y.close": "Close",
    "brand.name": "Abdelhamid Bennaoum",
    "brand.tag": "UX/UI · Product Design",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.work": "Work",
    "nav.process": "Process",
    "nav.contact": "Contact",
    "nav.cases": "Case studies",
    "nav.cta": "Let's talk",
    "mobile.cv": "Download CV",
    "mobile.loc": "Casablanca, Morocco",
    "hero.status": "PFE internship · available March 15, 2027",
    "hero.kicker": "UX/UI Designer · Product Thinker",
    "hero.lead":
      "Digital Communication student passionate about UX/UI Design. I design intuitive, accessible and user-centered experiences, combining creativity, UX thinking and digital strategy to address real needs.",
    "hero.cta1": "Explore my projects",
    "hero.cta2": "Download my résumé",
    "hero.w1": 'DESIGNING DIGITAL',
    "hero.w2": 'EXPERIENCES',
    "hero.w3": 'THAT MATTER<span class="hero__dot">.</span>',
    "hero.photoTag": "base · Casablanca, MA",
    "hero.soc.linkedin": "LinkedIn profile",
    "hero.soc.ig": "Instagram account",
    "hero.soc.wa": "Message on WhatsApp",
    "hero.soc.mail": "Send an email",
    "about.label": "About",
    "about.title": 'Where product design meets digital strategy, <em class="serif">meaning comes before effect.</em>',
    "about.p1":
      "I’m Abdelhamid, a Digital Communication student in Casablanca. I am developing my UX/UI and Product Design practice while building on foundations in marketing, SEO and analytics.",
    "about.p2":
      "A year in China taught me to be self-reliant, adaptable and curious. Today I combine that cultural openness with a method: listen, understand, create, test, improve.",
    "about.p3":
      "My approach: clarify the problem, organize information, design a legible response, then improve it. I distinguish between practices I have used and those I am still learning.",
    "about.fact1": "real & academic projects",
    "about.fact2": "languages spoken",
    "about.fact3": "Marketing Minds founded",
    "about.fact4": "in my daily workflow",
    "about.t1.t": "Creative",
    "about.t1.d": "Ideas turned into visuals, words and concepts that tell a story.",
    "about.t2.t": "Organized",
    "about.t2.d": "Editorial calendars, clear goals, structured pipeline: nothing left to chance.",
    "about.t3.t": "Curious",
    "about.t3.d": "Constant watch on trends, tools and new digital practices.",
    "caps.label": "Skills",
    "caps.title": 'Eight domains. One goal: <em class="serif">send the right signal.</em>',
    "caps.hint": "↑ click to open each domain",
    "work.label": "Work",
    "work.title": 'Projects where design answers <em class="serif">a real need.</em>',
    "work.aside": "(UX/UI · Product · Digital)",
    "work.role": "My role",
    "work.objective": "Objective",
    "work.contribution": "My contribution",
    "work.steps": "Working steps",
    "work.tools": "Tools",
    "work.result": "Result & impact",
    "work.learned": "What I learned",
    "work.cta": "Open project",
    "work.case": "Full case study",
    "work.close": "Close",
    "cases.label": "Case studies",
    "cases.title": 'Two projects told <em class="serif">from start to finish.</em>',
    "cases.challenge": "The challenge",
    "cases.strategy": "The strategy",
    "cases.execution": "The execution",
    "cases.result": "The result",
    "cases.learned": "What I learned",
    "process.label": "Process",
    "process.title": 'A clear process, <em class="serif">adapted to the available evidence.</em>',
    "ai.label": "AI & Technology",
    "ai.title": 'AI is my copilot, <em class="serif">not my signature.</em>',
    "ai.lead":
      "I don’t ask AI to create for me — I use it to go faster, further and more precisely: research, ideas, analysis, creation, automation, experimentation.",
    "ai.note": "Golden rule: humans decide, AI accelerates. Taste, judgement and strategy stay human.",
    "journey.label": "Journey",
    "journey.title": 'A trajectory that didn’t <em class="serif">wait for the diploma.</em>',
    "contact.label": "Contact",
    "contact.title": 'Got an idea? <em class="serif">Let’s build it.</em>',
    "contact.lead":
      "Internship, freelance, collaboration or just a chat about digital — my inbox is open.",
    "contact.social": "Socials",
    "contact.phone": "Phone",
    "contact.loc": "Base",
    "contact.base": "Casablanca, Morocco — remote-friendly",
    "contact.reply": "Replies within 24h — usually less.",
    "contact.mq1": "YOU HAVE AN IDEA",
    "contact.mq2": "YOU HAVE A PROJECT",
    "contact.mq3": "LET'S TALK",
    "form.name": "Name",
    "form.email": "Email",
    "form.subject": "Subject",
    "form.message": "Message",
    "form.send": "Send message",
    "form.namePh": "Your name",
    "form.emailPh": "you@example.com",
    "form.subjectPh": "Internship, project, collaboration…",
    "form.messagePh": "Tell me about your project.",
    "footer.rights": "© {year} Abdelhamid Bennaoum. Designed & coded by hand.",
    "footer.loc": "33°34′ N — 7°35′ W · Casablanca",
    "footer.top": "↑ Top",
    "form.err.name": "Please enter your name.",
    "form.err.email": "Please enter your email.",
    "form.err.emailFormat": "Email format is invalid.",
    "form.err.subject": "Please enter a subject.",
    "form.err.message": "Please write a message.",
    "form.ok": "Thanks! Your message has been sent.",
    "form.sending": "Sending…",
    "form.error": "Something went wrong. Write to me directly: abdeelhameeed@gmail.com",
    "form.fail": "Please fix the highlighted fields.",
  },
} as const;

const rotatorWords = {
  fr: ["Parcours", "Interfaces", "Prototypes", "Accessibilité", "Produit", "Recherche", "Itération"],
  en: ["Journeys", "Interfaces", "Prototypes", "Accessibility", "Product", "Research", "Iteration"],
} as const;

export interface CapabilityDomain {
  n: string;
  key: string;
  fr: { name: string; tags: string[]; tagline: string };
  en: { name: string; tags: string[]; tagline: string };
}

const caps: CapabilityDomain[] = [
  {
    n: "01",
    key: "marketing",
    fr: {
      name: "Marketing Digital",
      tags: ["Stratégie de contenu", "Veille digitale", "Analyse de la concurrence", "E-réputation", "SEO", "Email marketing", "Automatisation"],
      tagline: "Bâtir une présence digitale cohérente, mesurable et orientée objectifs.",
    },
    en: {
      name: "Digital Marketing",
      tags: ["Content strategy", "Digital watch", "Competitor analysis", "E-reputation", "SEO", "Email marketing", "Automation"],
      tagline: "Building a coherent, measurable, goal-driven digital presence.",
    },
  },
  {
    n: "02",
    key: "social",
    fr: {
      name: "Social Media",
      tags: ["Calendrier éditorial", "Community management", "Analyse des tendances", "Optimisation de profils", "Suivi des performances"],
      tagline: "Des réseaux gérés comme des médias, pas comme des dépôts de posts.",
    },
    en: {
      name: "Social Media",
      tags: ["Editorial calendar", "Community management", "Trend analysis", "Profile optimization", "Performance tracking"],
      tagline: "Social channels run like media, not like post dumps.",
    },
  },
  {
    n: "03",
    key: "content",
    fr: {
      name: "Contenu & Copywriting",
      tags: ["Carrousels", "Scripts Reels", "Hooks", "Captions", "Storytelling"],
      tagline: "Des idées transformées en contenus qui captent, expliquent et convertissent.",
    },
    en: {
      name: "Content & Copywriting",
      tags: ["Carousels", "Reels scripts", "Hooks", "Captions", "Storytelling"],
      tagline: "Ideas turned into content that grabs, explains and converts.",
    },
  },
  {
    n: "04",
    key: "branding",
    fr: {
      name: "Branding",
      tags: ["Identité visuelle", "Ton de voix", "Direction artistique", "Charte éditoriale"],
      tagline: "Donner à chaque marque une identité reconnaissable et une voix propre.",
    },
    en: {
      name: "Branding",
      tags: ["Visual identity", "Tone of voice", "Art direction", "Editorial charter"],
      tagline: "Giving every brand a recognizable identity and its own voice.",
    },
  },
  {
    n: "05",
    key: "web",
    fr: {
      name: "Web & UX/UI",
      tags: ["HTML", "CSS", "JavaScript", "Wireframing", "Responsive", "Landing pages"],
      tagline: "Des expériences web pensées pour l’utilisateur d’abord, le code ensuite.",
    },
    en: {
      name: "Web & UX/UI",
      tags: ["HTML", "CSS", "JavaScript", "Wireframing", "Responsive", "Landing pages"],
      tagline: "Web experiences designed for the user first, the code second.",
    },
  },
  {
    n: "06",
    key: "seo",
    fr: {
      name: "SEO",
      tags: ["Sémantique", "Structure", "Contenu optimisé", "Veille"],
      tagline: "Rendre chaque projet trouvable par les bonnes personnes, au bon moment.",
    },
    en: {
      name: "SEO",
      tags: ["Semantics", "Structure", "Optimized content", "Watch"],
      tagline: "Making every project findable by the right people, at the right time.",
    },
  },
  {
    n: "07",
    key: "crm",
    fr: {
      name: "CRM & Automation",
      tags: ["Pipelines", "Segmentation", "Brevo", "Metricool", "Workflows"],
      tagline: "Des outils qui travaillent à ma place, pendant que je crée.",
    },
    en: {
      name: "CRM & Automation",
      tags: ["Pipelines", "Segmentation", "Brevo", "Metricool", "Workflows"],
      tagline: "Tools that work for me, while I create.",
    },
  },
  {
    n: "08",
    key: "ai",
    fr: {
      name: "IA & Outils",
      tags: ["ChatGPT", "Idéation", "Analyse", "Prototypage", "Workflows AI"],
      tagline: "L’IA comme accélérateur : recherche, idées, analyse et production plus rapides.",
    },
    en: {
      name: "AI & Tools",
      tags: ["ChatGPT", "Ideation", "Analysis", "Prototyping", "AI workflows"],
      tagline: "AI as an accelerator: faster research, ideas, analysis and production.",
    },
  },
];

export interface Project {
  id: string;
  cover: string;
  featured?: boolean;
  catKey: string;
  fr: { title: string; cat: string; role: string; objective: string; contribution: string; steps: string[]; tools: string[]; result: string; learned: string };
  en: { title: string; cat: string; role: string; objective: string; contribution: string; steps: string[]; tools: string[]; result: string; learned: string };
}

const projects: Project[] = [
  {
    id: "marketing-minds",
    cover: "assets/img/marketingminds.webp",
    featured: true,
    catKey: "social",
    fr: {
      title: "Marketing Minds",
      cat: "Branding · Social Media",
      role: "Fondateur & créateur de contenu",
      objective: "Construire une identité de page cohérente et publier régulièrement du contenu éducatif utile à une audience intéressée par le digital.",
      contribution: "Idéation, ligne éditoriale, création visuelle, rédaction des hooks et captions, planification du calendrier.",
      steps: ["Définition des piliers de contenu", "Construction de l’identité visuelle", "Création de carrousels et scripts Reels", "Planification et publication régulière"],
      tools: ["Canva", "Metricool", "Notion", "ChatGPT"],
      result: "Une marque éducative identifiable, une communauté qui apprend, un calendrier tenu.",
      learned: "Structurer une vraie stratégie de contenu et comprendre les mécaniques d’engagement des réseaux.",
    },
    en: {
      title: "Marketing Minds",
      cat: "Branding · Social Media",
      role: "Founder & content creator",
      objective: "Build a coherent page identity and regularly publish useful educational content for a digital-interested audience.",
      contribution: "Ideation, editorial line, visual creation, hooks & captions writing, calendar planning.",
      steps: ["Defining content pillars", "Building the visual identity", "Creating carousels and Reels scripts", "Planning and regular publishing"],
      tools: ["Canva", "Metricool", "Notion", "ChatGPT"],
      result: "A recognizable educational brand, a community that learns, a calendar that holds.",
      learned: "Structuring a real content strategy and understanding social engagement mechanics.",
    },
  },
  {
    id: "bloom-books",
    cover: "assets/img/bloombooks.webp",
    catKey: "strategy",
    fr: {
      title: "Bloom Books & More",
      cat: "Stratégie · Social Media",
      role: "Stratégie de contenu & idéation",
      objective: "Proposer des concepts de contenus et une direction éditoriale adaptés à l’univers d’une librairie.",
      contribution: "Analyse de l’univers, génération d’idées, concepts de campagnes, recommandations.",
      steps: ["Analyse de l’univers et de l’audience", "Génération d’idées de contenus et campagnes", "Recommandations de communication digitale"],
      tools: ["Canva", "Copywriting", "Stratégie de contenu"],
      result: "Une direction éditoriale claire pour un univers de marque singulier.",
      learned: "Adapter un concept éditorial à l’univers d’une marque spécifique.",
    },
    en: {
      title: "Bloom Books & More",
      cat: "Strategy · Social Media",
      role: "Content strategy & ideation",
      objective: "Propose content concepts and an editorial direction fitted to a bookstore’s universe.",
      contribution: "Universe analysis, idea generation, campaign concepts, recommendations.",
      steps: ["Analyzing the universe and audience", "Generating content and campaign ideas", "Digital communication recommendations"],
      tools: ["Canva", "Copywriting", "Content strategy"],
      result: "A clear editorial direction for a unique brand universe.",
      learned: "Adapting an editorial concept to a specific brand universe.",
    },
  },
  {
    id: "alinqa",
    cover: "/assets/img/alinqa.png",
    featured: true,
    catKey: "strategy",
    fr: {
      title: "ALINQA",
      cat: "Product Design · UX/UI",
      role: "Fondateur, Product Designer & UX/UI Designer",
      objective: "Concevoir une plateforme digitale lisible autour d’un besoin utilisateur réel, de ses parcours et de ses principaux points de contact.",
      contribution: "Réflexion produit, structuration des parcours, conception des interfaces, stratégie digitale et préparation du suivi analytics.",
      steps: ["Clarification du problème et des objectifs", "Structuration des parcours utilisateur", "Conception des interfaces", "Réflexion sur la stratégie et la mesure"],
      tools: ["Product thinking", "UX/UI", "Figma", "Analytics"],
      result: "Un concept de plateforme structuré, avec des parcours et des interfaces pensés comme un ensemble cohérent.",
      learned: "Relier les décisions d’interface aux objectifs produit et aux besoins observables.",
    },
    en: {
      title: "ALINQA",
      cat: "Product Design · UX/UI",
      role: "Founder, Product Designer & UX/UI Designer",
      objective: "Design a clear digital platform around a real user need, its journeys and main touchpoints.",
      contribution: "Product thinking, journey architecture, interface design, digital strategy and analytics planning.",
      steps: ["Clarifying the problem and goals", "Structuring user journeys", "Designing interfaces", "Planning strategy and measurement"],
      tools: ["Product thinking", "UX/UI", "Figma", "Analytics"],
      result: "A structured platform concept with journeys and interfaces designed as one coherent system.",
      learned: "Connecting interface decisions to product goals and observable user needs.",
    },
  },
  {
    id: "byd-audit",
    cover: "assets/img/byd.webp",
    catKey: "strategy",
    fr: {
      title: "Veille digitale — BYD Maroc",
      cat: "Études · Stratégie",
      role: "Analyste veille & stratégie",
      objective: "Analyser la présence digitale d’une marque via un benchmark structuré et des recommandations concrètes.",
      contribution: "Benchmark, analyse SWOT, choix des outils de veille et des KPI, recommandations.",
      steps: ["Définition du périmètre de veille", "Benchmark et analyse SWOT", "Sélection des outils et KPI", "Formulation des recommandations"],
      tools: ["Veille digitale", "Benchmark", "Analyse SWOT"],
      result: "Un diagnostic complet et des recommandations exploitables.",
      learned: "Méthodologie d’analyse et formulation de recommandations claires.",
    },
    en: {
      title: "Digital watch — BYD Morocco",
      cat: "Studies · Strategy",
      role: "Watch & strategy analyst",
      objective: "Analyze a brand’s digital presence through a structured benchmark and concrete recommendations.",
      contribution: "Benchmark, SWOT analysis, watch tool selection, KPIs, recommendations.",
      steps: ["Defining the watch scope", "Benchmark and SWOT analysis", "Selecting tools and KPIs", "Writing recommendations"],
      tools: ["Digital watch", "Benchmark", "SWOT analysis"],
      result: "A complete diagnosis with actionable recommendations.",
      learned: "Analysis methodology and writing clear recommendations.",
    },
  },
  {
    id: "flousi",
    cover: "/assets/img/flousi.png",
    catKey: "ux",
    fr: {
      title: "Flousi",
      cat: "SaaS privé · Fintech · Product Design",
      role: "Fondateur, Product Designer & UX/UI Designer",
      objective: "Concevoir un SaaS privé de pilotage financier qui transforme des informations complexes en une expérience claire, rapide et exploitable.",
      contribution: "Vision produit, architecture de l’information, parcours, dashboard, identité visuelle, design system et conception des interfaces responsive.",
      steps: ["Cadrage du produit et des cas d’usage", "Architecture des parcours et de la navigation", "Conception du dashboard et des vues financières", "Création du design system", "Prototypage responsive et itérations"],
      tools: ["Product Design", "UX/UI", "Figma", "Design System", "SaaS"],
      result: "Un produit privé cohérent, structuré autour d’un dashboard lisible et d’une identité reconnaissable. Les données et performances restent confidentielles.",
      learned: "Concevoir pour la finance exige de rendre les données compréhensibles sans perdre leur précision ni la confiance de l’utilisateur.",
    },
    en: {
      title: "Flousi",
      cat: "Private SaaS · Fintech · Product Design",
      role: "Founder, Product Designer & UX/UI Designer",
      objective: "Design a private financial management SaaS that turns complex information into a clear, fast and actionable experience.",
      contribution: "Product vision, information architecture, journeys, dashboard, visual identity, design system and responsive interface design.",
      steps: ["Framing the product and use cases", "Architecting journeys and navigation", "Designing the dashboard and financial views", "Building the design system", "Responsive prototyping and iteration"],
      tools: ["Product Design", "UX/UI", "Figma", "Design System", "SaaS"],
      result: "A coherent private product built around a readable dashboard and recognizable identity. Data and performance remain confidential.",
      learned: "Designing for finance means making data understandable without losing precision or user trust.",
    },
  },
  {
    id: "bloom-site",
    cover: "assets/img/bloombooks.webp",
    catKey: "web",
    fr: {
      title: "Site Bloom Books",
      cat: "Web · UX/UI",
      role: "Concept web & UX",
      objective: "Proposer une expérience de navigation fluide, orientée vers la découverte et l’achat de livres.",
      contribution: "Arborescence, parcours clés, expérience responsive orientée e-commerce.",
      steps: ["Définition de l’arborescence", "Conception des parcours de découverte", "Adaptation responsive"],
      tools: ["HTML", "CSS", "JavaScript", "UX/UI"],
      result: "Une vitrine web crédible, fluide et adaptable à tous les écrans.",
      learned: "Concevoir du web responsive orienté e-commerce.",
    },
    en: {
      title: "Bloom Books website",
      cat: "Web · UX/UI",
      role: "Web & UX concept",
      objective: "Offer a smooth browsing experience focused on discovering and buying books.",
      contribution: "Sitemap, key journeys, responsive e-commerce oriented experience.",
      steps: ["Defining the sitemap", "Designing discovery journeys", "Responsive adaptation"],
      tools: ["HTML", "CSS", "JavaScript", "UX/UI"],
      result: "A credible, fluid web showcase for every screen.",
      learned: "Designing e-commerce oriented responsive web.",
    },
  },
  {
    id: "madridverse",
    cover: "assets/img/madrid.webp",
    catKey: "social",
    fr: {
      title: "Madridverse",
      cat: "Social Media · Sport",
      role: "Créateur de concepts",
      objective: "Créer des concepts engageants adaptés à une audience de supporters passionnés.",
      contribution: "Étude d’audience, création de concepts visuels et éditoriaux, adaptation du ton.",
      steps: ["Étude de l’audience", "Création de concepts visuels", "Adaptation aux codes du sport"],
      tools: ["Canva", "Création de contenu", "Social Media"],
      result: "Des concepts au plus près des codes d’une communauté exigeante.",
      learned: "Créer du contenu pour une communauté passionnée.",
    },
    en: {
      title: "Madridverse",
      cat: "Social Media · Sport",
      role: "Concept creator",
      objective: "Create engaging concepts suited to a passionate fan audience.",
      contribution: "Audience study, visual and editorial concepts, tone adaptation.",
      steps: ["Audience study", "Creating visual concepts", "Adapting to sports codes"],
      tools: ["Canva", "Content creation", "Social Media"],
      result: "Concepts that match the codes of a demanding community.",
      learned: "Creating content for a passionate community.",
    },
  },
];

export interface CaseStudy {
  id: string;
  cover: string;
  num: string;
  fr: { title: string; tag: string; intro: string; challenge: string; strategy: string; execution: string; result: string; learned: string };
  en: { title: string; tag: string; intro: string; challenge: string; strategy: string; execution: string; result: string; learned: string };
}

const cases: CaseStudy[] = [
  {
    id: "case-alinqa",
    cover: "/assets/img/alinqa-case.png",
    num: "01",
    fr: {
      title: "ALINQA",
      tag: "Product thinking · UX/UI · Analytics",
      intro: "Structurer une plateforme digitale autour de parcours utiles et d’interfaces cohérentes.",
      challenge: "Transformer un besoin produit en une expérience compréhensible, sans multiplier les frictions ni les fonctionnalités gratuites.",
      strategy: "Relier le problème, les objectifs produit, les parcours prioritaires et la mesure avant de détailler les écrans.",
      execution: "Structuration des parcours, conception des interfaces, cohérence responsive et réflexion sur la stratégie digitale et analytics.",
      result: "Un concept de plateforme documenté par ses parcours et ses principales interfaces. Aucun résultat chiffré n’est revendiqué à ce stade.",
      learned: "Chaque décision visuelle gagne à être reliée à une intention produit et à un besoin explicite.",
    },
    en: {
      title: "ALINQA",
      tag: "Product thinking · UX/UI · Analytics",
      intro: "Structuring a digital platform around useful journeys and coherent interfaces.",
      challenge: "Turn a product need into an understandable experience without multiplying friction or unnecessary features.",
      strategy: "Connect the problem, product goals, priority journeys and measurement before detailing screens.",
      execution: "Journey architecture, interface design, responsive coherence, and planning for digital strategy and analytics.",
      result: "A platform concept documented through its journeys and primary interfaces. No quantified outcome is claimed at this stage.",
      learned: "Every visual decision is stronger when tied to a product intention and an explicit need.",
    },
  },
  {
    id: "case-flousi",
    cover: "/assets/img/flousi.png",
    num: "02",
    fr: {
      title: "Flousi",
      tag: "SaaS privé · Fintech · Product Design",
      intro: "Concevoir une expérience financière claire, fiable et immédiatement exploitable.",
      challenge: "Faire entrer des données et actions financières dans une interface accessible, sans sacrifier la précision, la sécurité perçue ni la lisibilité.",
      strategy: "Construire le produit autour des tâches prioritaires, d’une hiérarchie forte et d’un dashboard capable de donner une vision utile dès le premier regard.",
      execution: "Cadrage produit, architecture de l’information, parcours, dashboard, vues financières, identité vert-orange, design system et prototypes responsive.",
      result: "Un SaaS privé avec une expérience et une identité cohérentes. Les fonctionnalités sensibles, données et indicateurs de performance ne sont pas publiés.",
      learned: "Un produit financier inspire confiance quand le langage, la hiérarchie visuelle et les interactions réduisent ensemble l’incertitude.",
    },
    en: {
      title: "Flousi",
      tag: "Private SaaS · Fintech · Product Design",
      intro: "Designing a clear, trustworthy and immediately actionable financial experience.",
      challenge: "Bring financial data and actions into an accessible interface without sacrificing precision, perceived security or readability.",
      strategy: "Build the product around priority tasks, strong hierarchy and a dashboard that provides useful understanding at a glance.",
      execution: "Product framing, information architecture, journeys, dashboard, financial views, green-orange identity, design system and responsive prototypes.",
      result: "A private SaaS with a coherent experience and identity. Sensitive features, data and performance indicators are not published.",
      learned: "A financial product builds trust when language, visual hierarchy and interactions work together to reduce uncertainty.",
    },
  },
];

export interface ProcessStep {
  t: string;
  d: string;
}

const process: { fr: ProcessStep[]; en: ProcessStep[] } = {
  fr: [
    { t: "Discover", d: "Pratiqué · Comprendre le problème, le contexte, les utilisateurs et les informations disponibles." },
    { t: "Define", d: "Pratiqué · Reformuler les objectifs, les contraintes et les parcours prioritaires." },
    { t: "Ideate", d: "Pratiqué · Explorer plusieurs structures et solutions avant de converger." },
    { t: "Design", d: "Pratiqué · Passer des wireframes aux interfaces et prototypes responsive." },
    { t: "Improve", d: "En apprentissage · Tester lorsque le contexte le permet, documenter les retours et itérer." },
  ],
  en: [
    { t: "Discover", d: "Practiced · Understand the problem, context, users and available information." },
    { t: "Define", d: "Practiced · Reframe goals, constraints and priority journeys." },
    { t: "Ideate", d: "Practiced · Explore several structures and solutions before converging." },
    { t: "Design", d: "Practiced · Move from wireframes to responsive interfaces and prototypes." },
    { t: "Improve", d: "Learning · Test when the context allows it, document feedback and iterate." },
  ],
};

export interface AiUse {
  cmd: string;
  d: string;
}

const aiUses: { fr: AiUse[]; en: AiUse[] } = {
  fr: [
    { cmd: "RECHERCHER", d: "Veille accélérée : tendances, concurrents, signaux faibles du marché." },
    { cmd: "GÉNÉRER", d: "Des dizaines d’angles, hooks et concepts — puis trier, pas subir." },
    { cmd: "ANALYSER", d: "Synthèses, benchmarks et premières lectures de données." },
    { cmd: "CRÉER", d: "Premiers drafts de captions, scripts et structures de contenu." },
    { cmd: "AUTOMATISER", d: "Calendriers, rappels, réponses types : le répétitif devient invisible." },
    { cmd: "EXPÉRIMENTER", d: "Tester des formats et des workflows que je n’aurais pas essayés seul." },
  ],
  en: [
    { cmd: "RESEARCH", d: "Accelerated watch: trends, competitors, weak market signals." },
    { cmd: "GENERATE", d: "Dozens of angles, hooks and concepts — then curate, don’t drown." },
    { cmd: "ANALYZE", d: "Summaries, benchmarks and first data reads." },
    { cmd: "CREATE", d: "First drafts of captions, scripts and content structures." },
    { cmd: "AUTOMATE", d: "Calendars, reminders, canned replies: the repetitive becomes invisible." },
    { cmd: "EXPERIMENT", d: "Testing formats and workflows I wouldn’t have tried alone." },
  ],
};

export interface JourneyStep {
  y: string;
  t: string;
  r: string;
  d: string;
}

const journey: { fr: JourneyStep[]; en: JourneyStep[] } = {
  fr: [
    { y: "2023", t: "Baccalauréat", r: "Sciences Physiques & Chimiques", d: "La base : rigueur scientifique, logique et méthode." },
    { y: "2024 → 2025", t: "Immersion en Chine", r: "Langue & culture", d: "Autonomie, adaptabilité, ouverture culturelle et découverte de la culture entrepreneuriale." },
    { y: "2025 → 2026", t: "ISGI — Communication Digitale", r: "Casablanca, Maroc", d: "Marketing digital, SEO, veille, UX/UI, développement web et gestion de projet." },
    { y: "2025", t: "Marketing Minds", r: "Fondateur", d: "Lancer une marque éducative et la faire vivre chaque semaine." },
    { y: "2025 → 2026", t: "Collaborations & projets", r: "Création de contenu · stratégie", d: "Accompagner des pages émergentes et des jeunes projets dans leur communication digitale." },
  ],
  en: [
    { y: "2023", t: "Baccalaureate", r: "Physics & Chemistry", d: "The base: scientific rigor, logic and method." },
    { y: "2024 → 2025", t: "Immersion in China", r: "Language & culture", d: "Self-reliance, adaptability, cultural openness and discovering entrepreneurial culture." },
    { y: "2025 → 2026", t: "ISGI — Digital Communication", r: "Casablanca, Morocco", d: "Digital marketing, SEO, watch, UX/UI, web development and project management." },
    { y: "2025", t: "Marketing Minds", r: "Founder", d: "Launching an educational brand and keeping it alive every week." },
    { y: "2025 → 2026", t: "Collaborations & projects", r: "Content creation · strategy", d: "Helping emerging pages and young projects with their digital communication." },
  ],
};

export { translations, rotatorWords, caps, projects, cases, process, aiUses, journey };
export { cases as caseStudies };
