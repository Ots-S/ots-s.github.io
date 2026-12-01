export const languages = {
  fr: "FR",
  en: "EN",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "fr";

const ui = {
  fr: {
    "meta.title": "Sébastien Ots — Développeur web",
    "meta.description":
      "Portfolio de Sébastien Ots, développeur web — Next.js, Symfony, React.",
    "nav.skills": "Compétences",
    "nav.experiences": "Expériences",
    "nav.projects": "Projets",
    "nav.aria": "Navigation principale",
    "nav.langAria": "Choisir la langue",
    "theme.aria": "Basculer le thème",
    "hero.aria": "Présentation",
    "hero.eyebrow": "Développeur web",
    "hero.lead":
      "Je transforme vos idées en applications performantes et intuitives.",
    "skills.label": "Compétences",
    "skills.title": "Stack au quotidien",
    "skills.lead":
      "Front, back et APIs — les outils avec lesquels je construis des produits web robustes.",
    "skills.core": "Stack principale",
    "skills.familiar": "Aussi pratiqué",
    "experiences.label": "Parcours",
    "experiences.title": "Expériences",
    "experiences.lead":
      "Plus de 5 ans sur des applications métiers fullstack — React, Next.js et Symfony — en environnement agile.",
    "formation.label": "Formation",
    "formation.certLink": "Voir le certificat",
    "formation.rncp":
      "2020 — Titre RNCP Développeur web et web mobile (Bac +2)",
    "formation.node": "2026 — Learn Node.js",
    "formation.nodeMeta": "Scrimba · 3,8 h · 50 leçons · 26 novembre 2026",
    "formation.react": "2026 — Advanced React",
    "formation.reactMeta": "Scrimba · 18,8 h · 240 leçons · 29 avril 2026",
    "projects.label": "Projets",
    "projects.title": "Réalisations sélectionnées",
    "projects.lead":
      "Sites, apps et APIs livrés pour des clients et en formation — du produit métier à l’intégration soignée.",
  },
  en: {
    "meta.title": "Sébastien Ots — Web developer",
    "meta.description":
      "Portfolio of Sébastien Ots, web developer — Next.js, Symfony, React.",
    "nav.skills": "Skills",
    "nav.experiences": "Experience",
    "nav.projects": "Projects",
    "nav.aria": "Main navigation",
    "nav.langAria": "Choose language",
    "theme.aria": "Toggle theme",
    "hero.aria": "Introduction",
    "hero.eyebrow": "Web developer",
    "hero.lead":
      "I turn your ideas into fast, intuitive applications.",
    "skills.label": "Skills",
    "skills.title": "Everyday stack",
    "skills.lead":
      "Front, back and APIs — the tools I use to build solid web products.",
    "skills.core": "Core stack",
    "skills.familiar": "Also familiar with",
    "experiences.label": "Career",
    "experiences.title": "Experience",
    "experiences.lead":
      "5+ years on fullstack business apps — React, Next.js and Symfony — in agile teams.",
    "formation.label": "Education",
    "formation.certLink": "View certificate",
    "formation.rncp":
      "2020 — RNCP Web & Mobile Developer certificate (Bac +2)",
    "formation.node": "2026 — Learn Node.js",
    "formation.nodeMeta": "Scrimba · 3.8 h · 50 lessons · 26 November 2026",
    "formation.react": "2026 — Advanced React",
    "formation.reactMeta": "Scrimba · 18.8 h · 240 lessons · 29 April 2026",
    "projects.label": "Projects",
    "projects.title": "Selected work",
    "projects.lead":
      "Sites, apps and APIs shipped for clients and during training — from business products to careful front-end integration.",
  },
} as const;

export type UiKey = keyof (typeof ui)["fr"];

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key] ?? ui[defaultLang][key];
}

export function getExperiences(lang: Lang) {
  if (lang === "en") {
    return [
      {
        role: "Fullstack Developer",
        company: "Neoweb",
        period: "August 2022 — July 2026",
        duration: "4 years",
        context: "Team of 3, fully remote",
        summary:
          "Building and evolving production fullstack business apps, with a React focus.",
        projects: [
          {
            name: "Datahub — EuraTechnologies (Intranet / Extranet / API)",
            points: [
              "Incubator business platform: startups, programs, alumni, events, documents, badges and permissions.",
              "Events module (API + fronts): recurrence, registrations, calendar, ICS and notifications.",
              "Alumni journey and extranet meetings: requests, moderation, booking and reminders.",
              "HubSpot integration for importing and syncing startups into Datahub.",
              "Auth (2FA, Microsoft SSO) and production maintenance.",
            ],
            stack:
              "React 18 · Next.js · TypeScript · Refine · Symfony · API Platform · Docker",
          },
          {
            name: "Manitou Reduce",
            points: [
              "Interactive Fuel / TCO calculators and machine comparison.",
              "Custom machines, dynamic currencies and PDF reports.",
              "Iframe embedding on Manitou sites and i18n.",
            ],
            stack:
              "React 18 · Next.js · TypeScript · Redux Toolkit · Tailwind · react-pdf · i18next",
          },
          {
            name: "Sogemin — Badge API",
            points: [
              "Billing flow rewrite (Octobat → Evoliz).",
              "Invoice generation, VAT, notifications and Optima sync.",
            ],
            stack: "Laravel 8 · PHP · Dompdf · Laravel jobs",
          },
          {
            name: "QR Code (Orange)",
            points: [
              "Phone connection app via QR code (front + API).",
              "Twilio integration (calls, SMS, callbacks) and CI/CD.",
            ],
            stack: "React 19 · Vite · Express 5 · Twilio · Vitest",
          },
          {
            name: "Biopath",
            points: [
              "Custom WordPress theme updates, business forms, webhooks and SFTP.",
            ],
            stack: "WordPress · PHP · Gravity Forms · ACF",
          },
        ],
      },
      {
        role: "Fullstack Developer",
        company: "Simplon.prod",
        period: "January 2021 — August 2022",
        duration: "1 year 7 months",
        context: "Team of 5, fully remote, agile",
        summary:
          "Fullstack development and integration on an e-learning platform and WordPress sites.",
        projects: [
          {
            name: "E-learning platform & client sites",
            points: [
              "New features and components based on business needs.",
              "UI integration from design mockups.",
              "WordPress sites: themes, content, responsive work and maintenance.",
            ],
            stack: "Laravel · Twig · Tailwind · WordPress",
          },
        ],
      },
      {
        role: "Front-end Developer",
        company: "Wine for All",
        period: "May 2020 — October 2020",
        duration: "6 months · internship",
        context: "Team of 2",
        summary:
          "React / Material-UI front-end for a mobile-first web app (Serjee).",
        projects: [
          {
            name: "Serjee",
            points: [
              "New React features and advanced interactions (drag & drop, multi-step forms).",
              "Gradual migration from class components to function components.",
              "Bug fixing and React upskilling.",
            ],
            stack: "React · Material UI",
          },
        ],
      },
    ];
  }

  return [
    {
      role: "Développeur Fullstack",
      company: "Neoweb",
      period: "Août 2022 — Juillet 2026",
      duration: "4 ans",
      context: "Équipe de 3, full remote",
      summary:
        "Développement et évolution d’applications métiers fullstack en production, avec une dominante React.",
      projects: [
        {
          name: "Datahub — EuraTechnologies (Intranet / Extranet / API)",
          points: [
            "Plateforme métier d’incubateur : startups, promotions, alumni, événements, documents, badges et permissions.",
            "Module Animations (API + fronts) : événements, récurrence, inscriptions, calendrier, ICS et notifications.",
            "Parcours Alumni et Meetings extranet : demandes, modération, réservation et rappels.",
            "Intégration HubSpot pour l’import et la synchronisation des startups dans Datahub.",
            "Auth (2FA, SSO Microsoft) et maintenance en production.",
          ],
          stack:
            "React 18 · Next.js · TypeScript · Refine · Symfony · API Platform · Docker",
        },
        {
          name: "Manitou Reduce",
          points: [
            "Calculateurs Fuel / TCO interactifs et comparaison de machines.",
            "Custom machine, devises dynamiques et génération de rapports PDF.",
            "Intégration iframe sur les sites Manitou et i18n.",
          ],
          stack:
            "React 18 · Next.js · TypeScript · Redux Toolkit · Tailwind · react-pdf · i18next",
        },
        {
          name: "Sogemin — API badges",
          points: [
            "Reprise du flux de facturation (remplacement Octobat → Evoliz).",
            "Génération de factures, TVA, notifications et sync avec Optima.",
          ],
          stack: "Laravel 8 · PHP · Dompdf · jobs Laravel",
        },
        {
          name: "QR Code (Orange)",
          points: [
            "App de mise en relation téléphonique via QR code (front + API).",
            "Intégration Twilio (appels, SMS, callbacks) et CI/CD.",
          ],
          stack: "React 19 · Vite · Express 5 · Twilio · Vitest",
        },
        {
          name: "Biopath",
          points: [
            "Évolution thème WordPress sur mesure, formulaires métier, webhooks et SFTP.",
          ],
          stack: "WordPress · PHP · Gravity Forms · ACF",
        },
      ],
    },
    {
      role: "Développeur Fullstack",
      company: "Simplon.prod",
      period: "Janvier 2021 — Août 2022",
      duration: "1 an 7 mois",
      context: "Équipe de 5, full remote, agile",
      summary:
        "Développement fullstack et intégration sur une plateforme d’e-learning et des sites WordPress.",
      projects: [
        {
          name: "Plateforme d’e-learning & sites clients",
          points: [
            "Nouvelles fonctionnalités et composants adaptés aux besoins métier.",
            "Intégration d’interfaces à partir de maquettes graphiques.",
            "Sites WordPress : thèmes, contenus, responsive et maintenance.",
          ],
          stack: "Laravel · Twig · Tailwind · WordPress",
        },
      ],
    },
    {
      role: "Développeur Front-end",
      company: "Wine for All",
      period: "Mai 2020 — Octobre 2020",
      duration: "6 mois · stage",
      context: "Équipe de 2",
      summary:
        "Développement front-end React / Material-UI d’une application web mobile-first (Serjee).",
      projects: [
        {
          name: "Serjee",
          points: [
            "Nouvelles fonctionnalités React et interactions avancées (drag & drop, formulaires multi-étapes).",
            "Migration progressive class → composants fonctionnels.",
            "Correction d’anomalies et montée en compétence React.",
          ],
          stack: "React · Material UI",
        },
      ],
    },
  ];
}

export function getProjects(lang: Lang) {
  if (lang === "en") {
    return [
      {
        image: "/datahub/home.png",
        name: "Datahub",
        category: "Front / API",
        technos: "Next.js · Symfony · API Platform",
        description: "Business intranet and extranet for EuraTechnologies.",
        url: "https://auth.datahub.euratechnologies.com/auth/login",
      },
      {
        image: "/euratechnologies/home.png",
        name: "EuraTechnologies",
        category: "Front / Back",
        technos: "Next.js · Directus",
        description: "Company directory and job board.",
        url: "https://www.euratechnologies.com",
      },
      {
        image: "/manitou/home.png",
        name: "Manitou Reduce",
        category: "Front",
        technos: "Next.js",
        description: "Fuel/TCO calculator embedded via iframe.",
        url: "https://www.manitou.com/fr-BI/reduce-calculators",
      },
      {
        image: "/neoweb/home.png",
        name: "Neoweb",
        category: "Front",
        technos: "WordPress",
        description: "Agency marketing website.",
        url: "https://www.neoweb.fr",
      },
      {
        image: "/anim-en-live/home1.png",
        name: "Anim en live",
        category: "Back / Front",
        technos: "Symfony · HTML · CSS",
        description: "Integration and API.",
        url: "https://animenlive.org",
      },
      {
        image: "/chiens-guides-alienor/home.png",
        name: "Chiens guides d'Aliénor",
        category: "Front",
        technos: "HTML · CSS",
        description: "Non-profit site integration.",
        url: "https://www.chiensguides-alienor.org",
      },
      {
        image: "/gregory-lemarchal/home.png",
        name: "Association Grégory Lemarchal",
        category: "Front",
        technos: "HTML · CSS",
        description: "Non-profit site integration.",
        url: "https://www.association-gregorylemarchal.org",
      },
      {
        image: "/lekol/schools-small.png",
        name: "Lekol",
        category: "API",
        technos: "Java · Spring",
        description: "API, back office and docs — training client project.",
      },
      {
        image: "/serjee/suggestions-small.png",
        name: "Serjee",
        category: "App",
        technos: "JavaScript · React",
        description: "Wine recommendation web app — internship project.",
      },
    ];
  }

  return [
    {
      image: "/datahub/home.png",
      name: "Datahub",
      category: "Front / API",
      technos: "Next.js · Symfony · API Platform",
      description: "Intranet et extranet métier d'EuraTechnologies.",
      url: "https://auth.datahub.euratechnologies.com/auth/login",
    },
    {
      image: "/euratechnologies/home.png",
      name: "EuraTechnologies",
      category: "Front / Back",
      technos: "Next.js · Directus",
      description: "Annuaire entreprises et offres d'emploi.",
      url: "https://www.euratechnologies.com",
    },
    {
      image: "/manitou/home.png",
      name: "Manitou Reduce",
      category: "Front",
      technos: "Next.js",
      description: "Calculateur Fuel/TCO embarqué en iframe.",
      url: "https://www.manitou.com/fr-BI/reduce-calculators",
    },
    {
      image: "/neoweb/home.png",
      name: "Neoweb",
      category: "Front",
      technos: "WordPress",
      description: "Site vitrine d'agence web.",
      url: "https://www.neoweb.fr",
    },
    {
      image: "/anim-en-live/home1.png",
      name: "Anim en live",
      category: "Back / Front",
      technos: "Symfony · HTML · CSS",
      description: "Intégration et API.",
      url: "https://animenlive.org",
    },
    {
      image: "/chiens-guides-alienor/home.png",
      name: "Chiens guides d'Aliénor",
      category: "Front",
      technos: "HTML · CSS",
      description: "Intégration du site associatif.",
      url: "https://www.chiensguides-alienor.org",
    },
    {
      image: "/gregory-lemarchal/home.png",
      name: "Association Grégory Lemarchal",
      category: "Front",
      technos: "HTML · CSS",
      description: "Intégration du site associatif.",
      url: "https://www.association-gregorylemarchal.org",
    },
    {
      image: "/lekol/schools-small.png",
      name: "Lekol",
      category: "API",
      technos: "Java · Spring",
      description: "API, back-office et documentation — projet client en formation.",
    },
    {
      image: "/serjee/suggestions-small.png",
      name: "Serjee",
      category: "App",
      technos: "JavaScript · React",
      description: "Web app de conseil en vins — projet de stage.",
    },
  ];
}
