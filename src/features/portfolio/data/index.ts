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
    "brand.tag": "Digital Marketing",
    "nav.about": "Profil",
    "nav.skills": "Capacités",
    "nav.work": "Travaux",
    "nav.process": "Démarche",
    "nav.contact": "Contact",
    "nav.cases": "Études de cas",
    "nav.cta": "Discutons",
    "mobile.cv": "Télécharger le CV",
    "mobile.loc": "Casablanca, Maroc",
    "hero.status": "Disponible — stage & projets",
    "hero.kicker": "Digital Marketer & Content Creator",
    "hero.lead":
      "Digital Marketer & Content Creator à Casablanca. Je travaille en marketing digital, création de contenu, stratégie, IA et UX pour construire des marques que l’on retient.",
    "hero.cta1": "Voir mes travaux",
    "hero.cta2": "Discutons",
    "hero.w1": 'MARKETING<span class="hero__dot">.</span>',
    "hero.w2": 'CRÉATION<span class="hero__dot">.</span>',
    "hero.w3": 'TECHNOLOGIE<span class="hero__dot">.</span>',
    "hero.photoTag": "base · Casablanca, MA",
    "hero.soc.linkedin": "Profil LinkedIn",
    "hero.soc.ig": "Compte Instagram",
    "hero.soc.wa": "Contacter sur WhatsApp",
    "hero.soc.mail": "Envoyer un e-mail",
    "about.label": "Profil",
    "about.title": 'Un jeune professionnel du digital, <em class="serif">façonné entre deux cultures.</em>',
    "about.p1":
      "Je suis Abdelhamid — Digital Marketer & Content Creator basé à Casablanca et fondateur de Marketing Minds, une page éducative qui décortique le marketing digital, les outils et l’intelligence artificielle.",
    "about.p2":
      "Une année en Chine m’a appris à être autonome, adaptable et curieux. Aujourd’hui, je combine cette ouverture culturelle avec une méthode : écouter, comprendre, créer, tester, améliorer.",
    "about.p3":
      "Mon approche ? Traiter chaque projet comme une marque à construire — jamais comme une simple série de posts ou de pages. Marketing digital, créativité et technologie, dans cet ordre.",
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
    "work.title": 'Des projets sélectionnés, <em class="serif">pas un CV en cartes.</em>',
    "work.aside": "(7 projets — 2024 → 2026)",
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
    "process.title": 'Comment je travaille : <em class="serif">une méthode, pas de la magie.</em>',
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
    "brand.tag": "Digital Marketing",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.work": "Work",
    "nav.process": "Process",
    "nav.contact": "Contact",
    "nav.cases": "Case studies",
    "nav.cta": "Let's talk",
    "mobile.cv": "Download CV",
    "mobile.loc": "Casablanca, Morocco",
    "hero.status": "Available — internship & projects",
    "hero.kicker": "Digital Marketer & Content Creator",
    "hero.lead":
      "Digital Marketer & Content Creator based in Casablanca, Morocco. I work in digital marketing, content creation, strategy, AI and UX to build brands people remember.",
    "hero.cta1": "View my work",
    "hero.cta2": "Let's talk",
    "hero.w1": 'MARKETING<span class="hero__dot">.</span>',
    "hero.w2": 'CREATION<span class="hero__dot">.</span>',
    "hero.w3": 'TECHNOLOGY<span class="hero__dot">.</span>',
    "hero.photoTag": "base · Casablanca, MA",
    "hero.soc.linkedin": "LinkedIn profile",
    "hero.soc.ig": "Instagram account",
    "hero.soc.wa": "Message on WhatsApp",
    "hero.soc.mail": "Send an email",
    "about.label": "About",
    "about.title": 'A young digital professional, <em class="serif">shaped between two cultures.</em>',
    "about.p1":
      "I’m Abdelhamid — Digital Marketer & Content Creator based in Casablanca and founder of Marketing Minds, an educational page that breaks down digital marketing, tools and artificial intelligence.",
    "about.p2":
      "A year in China taught me to be self-reliant, adaptable and curious. Today I combine that cultural openness with a method: listen, understand, create, test, improve.",
    "about.p3":
      "My approach? Treat every project like a brand to build — never just a batch of posts or pages. Digital marketing, creativity and technology, in that order.",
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
    "work.title": 'Selected projects, <em class="serif">not a CV of cards.</em>',
    "work.aside": "(7 projects — 2024 → 2026)",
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
    "process.title": 'How I work: <em class="serif">a method, not magic.</em>',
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
  fr: ["Stratégie", "Contenu", "Branding", "Social media", "SEO", "UX/UI", "IA"],
  en: ["Strategy", "Content", "Branding", "Social media", "SEO", "UX/UI", "AI"],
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
    id: "avyra",
    cover: "assets/img/avyra.webp",
    featured: true,
    catKey: "strategy",
    fr: {
      title: "AVYRA",
      cat: "Branding · Product Design",
      role: "Fondateur & créateur",
      objective: "Créer une identité digitale moderne qui permet aux professionnels de partager leur identité en un simple geste.",
      contribution: "Identité de marque, univers visuel, interface, profil digital, développement de la plateforme.",
      steps: ["Définir le concept et le positionnement", "Créer l’identité de marque", "Concevoir l’expérience digitale", "Développer la plateforme"],
      tools: ["Branding", "Product Design", "Web", "Marketing"],
      result: "Une identité digitale complète et un produit capable de connecter le monde physique au digital.",
      learned: "Un bon produit digital résout un problème réel avec une expérience simple.",
    },
    en: {
      title: "AVYRA",
      cat: "Branding · Product Design",
      role: "Founder & creator",
      objective: "Create a modern digital identity that lets professionals share theirs in a single gesture.",
      contribution: "Brand identity, visual universe, interface, digital profile, platform development.",
      steps: ["Define the concept and positioning", "Create the brand identity", "Design the digital experience", "Develop the platform"],
      tools: ["Branding", "Product Design", "Web", "Marketing"],
      result: "A complete digital identity and a product connecting the physical world to the digital.",
      learned: "A great digital product solves a real problem with a simple experience.",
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
    id: "school-platform",
    cover: "assets/img/platforme.webp",
    catKey: "ux",
    fr: {
      title: "Plateforme de gestion scolaire",
      cat: "UX/UI · Web",
      role: "UX designer",
      objective: "Concevoir des parcours utilisateurs clairs, adaptés à chaque rôle : étudiant, professeur, administration.",
      contribution: "Analyse des besoins par profil, structuration des espaces, conception des interfaces.",
      steps: ["Analyse des besoins de chaque profil", "Structuration des parcours dédiés", "Conception de l’expérience et des interfaces"],
      tools: ["UX/UI", "Wireframing", "Figma"],
      result: "Une expérience multi-profils claire et hiérarchisée.",
      learned: "Concevoir des expériences multi-profils et hiérarchiser l’information.",
    },
    en: {
      title: "School management platform",
      cat: "UX/UI · Web",
      role: "UX designer",
      objective: "Design clear user journeys for each role: student, teacher, administration.",
      contribution: "Per-profile needs analysis, space structuring, interface design.",
      steps: ["Analyzing each profile’s needs", "Structuring dedicated journeys", "Designing the experience and interfaces"],
      tools: ["UX/UI", "Wireframing", "Figma"],
      result: "A clear, well-structured multi-profile experience.",
      learned: "Designing multi-profile experiences and prioritizing information.",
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
    id: "case-mm",
    cover: "assets/img/marketingminds.webp",
    num: "01",
    fr: {
      title: "Marketing Minds",
      tag: "Branding · Social Media",
      intro: "Construire, de zéro, une marque éducative que l’on reconnaît entre mille.",
      challenge: "Lancer une page marketing dans un espace saturé, sans budget ni audience au départ.",
      strategy: "Choisir une promesse unique — rendre le digital accessible — et la tenir sur chaque publication via trois piliers : marketing, outils, IA.",
      execution: "Identité visuelle cohérente, carrousels éducatifs, hooks calibrés, calendrier tenu avec Metricool et planification dans Notion.",
      result: "Une page identifiable, un contenu qui éduque réellement, une méthode qui tourne sans dépendre d’une seule personne.",
      learned: "La régularité bat la perfection. La cohérence visuelle et éditoriale est une marque en soi.",
    },
    en: {
      title: "Marketing Minds",
      tag: "Branding · Social Media",
      intro: "Building, from zero, an educational brand you recognize anywhere.",
      challenge: "Launching a marketing page in a saturated space, with no budget and no audience to start.",
      strategy: "Owning one unique promise — making digital accessible — and delivering it on every post through three pillars: marketing, tools, AI.",
      execution: "Coherent visual identity, educational carousels, calibrated hooks, a schedule held with Metricool and planning in Notion.",
      result: "A recognizable page, content that truly educates, a method that runs without depending on one person.",
      learned: "Consistency beats perfection. Visual and editorial coherence is a brand in itself.",
    },
  },
  {
    id: "case-avyra",
    cover: "assets/img/avyra.webp",
    num: "02",
    fr: {
      title: "AVYRA",
      tag: "Branding · Product Design · Web · Marketing",
      intro: "Créer une identité digitale moderne qui permet aux professionnels de partager leur identité en un simple geste.",
      challenge: "Imaginer une solution simple et moderne pour remplacer la carte de visite traditionnelle et permettre aux professionnels de partager instantanément leurs informations, leurs réseaux et leur identité digitale.",
      strategy: "Positionner AVYRA comme une identité digitale, et non comme une simple carte NFC. Construire une expérience autour de quatre points d’accès : NFC · QR Code · lien personnalisé · profil digital.",
      execution: "Création de l’identité de marque, définition de l’univers visuel et de l’interface, conception du profil digital, développement de la plateforme et mise en place d’une expérience pensée pour être rapide, simple et accessible sur mobile.",
      result: "Une identité de marque cohérente, une expérience digitale complète et un produit capable de connecter le monde physique au digital en un seul geste.",
      learned: "Un bon produit digital ne repose pas uniquement sur son design ou sa technologie. Il doit résoudre un problème réel avec une expérience suffisamment simple pour devenir naturelle.",
    },
    en: {
      title: "AVYRA",
      tag: "Branding · Product Design · Web · Marketing",
      intro: "Creating a modern digital identity that lets professionals share theirs in a single gesture.",
      challenge: "Imagine a simple, modern solution to replace the traditional business card and let professionals instantly share their information, networks, and digital identity.",
      strategy: "Position AVYRA as a digital identity — not just an NFC card. Build an experience around four access points: NFC · QR Code · personalized link · digital profile.",
      execution: "Brand creation, visual and interface design, digital profile concept, platform development, and a mobile-first experience built to be fast, simple, and accessible.",
      result: "A coherent brand identity, a complete digital experience, and a product that connects the physical world to the digital in a single gesture.",
      learned: "A great digital product doesn’t rely solely on design or technology. It must solve a real problem with an experience simple enough to become second nature.",
    },
  },
];

export interface ProcessStep {
  t: string;
  d: string;
}

const process: { fr: ProcessStep[]; en: ProcessStep[] } = {
  fr: [
    { t: "Écouter", d: "Comprendre l’objectif, l’audience et le contexte avant toute chose." },
    { t: "Comprendre", d: "Analyser les tendances, les concurrents et les formats pertinents." },
    { t: "Créer", d: "Transformer la stratégie en contenus, visuels et expériences." },
    { t: "Tester", d: "Mesurer, analyser les retours et comparer les hypothèses." },
    { t: "Améliorer", d: "Itérer en continu à partir des données — jamais par habitude." },
  ],
  en: [
    { t: "Listen", d: "Understand the goal, the audience and the context before anything." },
    { t: "Understand", d: "Analyze trends, competitors and the most relevant formats." },
    { t: "Create", d: "Turn the strategy into content, visuals and experiences." },
    { t: "Test", d: "Measure, analyze feedback and compare hypotheses." },
    { t: "Improve", d: "Iterate continuously from data — never out of habit." },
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
