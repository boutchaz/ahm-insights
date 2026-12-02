import type { Locale } from "./site";

export function resourcesFor(locale: Locale) {
  if (locale === "fr") {
    return {
      kicker: "Ressources",
      title: "Ressources et repères.",
      lede: "Une bibliothèque de documents réglementaires et d’outils pratiques, pour piloter l’entreprise avec des textes à jour.",
      items: [
        {
          theme: "Fiscalité",
          title: "Code général des impôts",
          text: "Édition 2026 du Code général des impôts, actualisée conformément à la loi de finances 2026.",
          href: "https://ahm-insights.ma/wp-content/uploads/2026/09/CGI-2026-Fr.pdf",
        },
      ],
    };
  }
  return {
    kicker: "Resources",
    title: "Resources and reference points.",
    lede: "A library of regulatory documents and practical tools, so the company can be steered from current texts.",
    items: [
      {
        theme: "Tax",
        title: "General Tax Code",
        text: "The 2026 edition of the Moroccan General Tax Code, updated in line with the 2026 Finance Act. The document is published in French.",
        href: "https://ahm-insights.ma/wp-content/uploads/2026/09/CGI-2026-Fr.pdf",
      },
    ],
  };
}

export function cookiesFor(locale: Locale) {
  if (locale === "fr") {
    return {
      title: "Cookies",
      lede: "Ce site mémorise un seul choix : votre préférence de cookies, conservée dans votre navigateur.",
      sections: [
        {
          heading: "Ce qui est déposé",
          text: "Un indicateur local enregistre si vous acceptez ou limitez les cookies. Il ne sert pas à vous suivre d’un site à l’autre, et il n’est pas transmis à un tiers commercial.",
        },
        {
          heading: "Ce que le site ne fait pas",
          text: "Aucun profil publicitaire n’est constitué ici. Les formulaires de contact et de candidature ouvrent votre messagerie : le message n’est pas stocké sur ce site.",
        },
        {
          heading: "Votre choix",
          text: "Vous pouvez revenir sur ce choix en effaçant les données locales du site dans votre navigateur. La navigation reste possible dans les deux cas.",
        },
      ],
    };
  }
  return {
    title: "Cookies",
    lede: "This site remembers a single choice: your cookie preference, stored in your browser.",
    sections: [
      {
        heading: "What is stored",
        text: "A local flag records whether you accept or limit cookies. It is not used to follow you across other sites, and it is not sent to an advertising third party.",
      },
      {
        heading: "What the site does not do",
        text: "No advertising profile is built here. Contact and application forms open your email app: the message is not stored on this site.",
      },
      {
        heading: "Your choice",
        text: "You can change the choice by clearing this site’s local data in your browser. Browsing remains available either way.",
      },
    ],
  };
}
