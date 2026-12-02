export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return value === "fr" || value === "en";
}

export const firm = {
  name: "AHM Insights",
  tagline: "Giving way to your success",
  emails: {
    general: "ahm@ahm-insights.ma",
    advisory: "kem@ahm-insights.ma",
  },
  phones: ["+212 (0) 535 62 29 89", "+212 (0) 661 48 57 07", "+212 (0) 679 79 79 48"],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ahm-insights/" },
    { label: "Facebook", href: "https://www.facebook.com/ahminsights" },
    { label: "YouTube", href: "https://www.youtube.com/watch?v=hVPDyXIgvzg" },
  ],
  hours: {
    fr: "Lundi — vendredi, 9h à 17h",
    en: "Monday — Friday, 9am to 5pm",
  },
  oec: {
    fr: "Membre de l’Ordre des Experts-Comptables du Maroc · Conseil régional Fès-Meknès et Oriental",
    en: "Member of the Order of Chartered Accountants of Morocco · Fès-Meknès and Oriental regional council",
  },
};

export const offices = [
  {
    city: { fr: "Fès", en: "Fes" },
    role: { fr: "Siège", en: "Headquarters" },
    lines: {
      fr: ["5, Méga Pôle Office", "Bd. Allal Ben Abdellah, Bureau 22", "VN, Fès, Maroc"],
      en: ["5, Méga Pôle Office", "Bd. Allal Ben Abdellah, Office 22", "VN, Fes, Morocco"],
    },
    map: "https://www.google.com/maps/search/?api=1&query=5+Mega+Pole+Office+Boulevard+Allal+Ben+Abdellah+Fes",
  },
  {
    city: { fr: "Casablanca", en: "Casablanca" },
    role: { fr: "Représentation", en: "Office" },
    lines: {
      fr: ["B living office N407", "Bd Taddart Oasis", "Casablanca, Maroc"],
      en: ["B living office N407", "Bd Taddart Oasis", "Casablanca, Morocco"],
    },
    map: "https://www.google.com/maps/search/?api=1&query=B+living+office+N407+Boulevard+Taddart+Oasis+Casablanca",
  },
  {
    city: { fr: "Rabat", en: "Rabat" },
    role: { fr: "Représentation", en: "Office" },
    lines: {
      fr: ["Présence à Rabat", "Interventions sur l’ensemble", "du territoire national"],
      en: ["Presence in Rabat", "Engagements across", "the national territory"],
    },
    map: "https://www.google.com/maps/search/?api=1&query=Rabat+Morocco",
  },
];

export const team = [
  {
    name: "Mohamed Aboumehdi Hassani",
    image: "/media/team-mohamed.webp",
    email: firm.emails.general,
    role: { fr: "Directeur associé", en: "Managing Partner" },
    credential: {
      fr: "Expert-comptable — commissaire aux comptes",
      en: "Chartered accountant — statutory auditor",
    },
  },
  {
    name: "Karim El Mejdoubi",
    image: "/media/team-karim.webp",
    email: firm.emails.advisory,
    role: { fr: "Directeur corporate finance", en: "Corporate Finance Director" },
    credential: {
      fr: "Expert-comptable — chargé du pôle conseil",
      en: "Chartered accountant — head of advisory",
    },
  },
] as const;

export const clients = [
  { src: "/media/clients/bmc.webp", alt: "BMC" },
  { src: "/media/clients/madaef.webp", alt: "Madaef" },
  { src: "/media/clients/musfaam.webp", alt: "MUSFAAM" },
  { src: "/media/clients/waman.webp", alt: "WAMAN" },
  { src: "/media/clients/aim.webp", alt: "AIM Mutual" },
  { src: "/media/clients/sapst.webp", alt: "SAPST" },
  { src: "/media/clients/omfam.webp", alt: "OMFAM" },
  { src: "/media/clients/aaa.webp", alt: "AAA" },
  { src: "/media/clients/01.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/02.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/03.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/04.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/05.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/06.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/07.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/08.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/09.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/10.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/11.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/12.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/13.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/14.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/15.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/16.webp", alt: "Client AHM Insights" },
  { src: "/media/clients/17.webp", alt: "Client AHM Insights" },
];

export function pathFor(locale: Locale, href = "") {
  return `/${locale}${href}`;
}
