import type { Locale } from "./site";

export type Block = {
  title: string;
  intro?: string;
  points?: string[];
  quote?: string;
  note?: string;
};

export type Service = {
  slug: string;
  num: string;
  title: string;
  summary: string;
  intro: string;
  blocks: Block[];
};

const fr: Service[] = [
  {
    slug: "expertise-comptable",
    num: "01",
    title: "Expertise comptable",
    summary: "Tenue comptable, gestion de la paie, supervision et conseil fiscal sur mesure.",
    intro:
      "Nous prenons en charge l’ensemble de vos obligations comptables, fiscales et sociales, avec rigueur, confidentialité et sans engagement.",
    blocks: [
      {
        title: "Tenue comptable",
        intro:
          "Une comptabilité doit toujours être fiable, et contrôlée par un expert-comptable. Notre approche dépend de votre organisation et de votre besoin.",
        points: [
          "Externalisation complète : vous déposez vos documents — en personne ou par fichiers numérisés — nous prenons en charge la saisie, les vérifications et les déclarations dans les délais réglementaires.",
          "Mise à disposition d’un collaborateur : nos équipes se déplacent chez vous, selon un calendrier convenu, pour enregistrer les pièces directement dans vos livres.",
          "Tenue de la comptabilité et élaboration des états de synthèse.",
          "Accomplissement des obligations déclaratives fiscales et sociales dans les délais.",
        ],
        quote: "Confiez-nous votre comptabilité — nous nous occupons de tout, sans engagement.",
      },
      {
        title: "Gestion de la paie",
        intro:
          "Cette prestation prend en charge toute la fonction paie, avec sécurité, fiabilité et confidentialité.",
        points: [
          "Traitement des données de base et constitution de la base salariés.",
          "Préparation de la paie mensuelle, bulletins et journaux de paie.",
          "Calcul des cotisations sociales (CNSS, AMO) et bordereaux de déclaration.",
          "Déclaration et versement de l’impôt sur le revenu suite à la paie mensuelle.",
          "Déclaration annuelle des traitements et salaires (état 9421).",
          "Attestations de salaire, certificats de travail, soldes de tout compte.",
          "Accompagnement à la rédaction des contrats de travail.",
          "Assistance à l’immatriculation des salariés aux organismes sociaux.",
          "Souscription aux protocoles ANAPEC.",
        ],
        quote: "Confiez-nous votre paie — nous nous occupons de tout, sans engagement.",
      },
      {
        title: "Supervision et assistance comptables",
        intro:
          "Le cabinet dispose de profils expérimentés inscrits dans le cycle d’expertise comptable, pour une supervision rigoureuse et des conseils personnalisés.",
        points: [
          "Prise de connaissance de l’entreprise et identification des zones de risques comptables et fiscaux.",
          "Vérification des données comptables et des déclarations fiscales.",
          "Tests de cohérence et de vraisemblance.",
          "Note de synthèse et recommandations.",
          "Accompagnement lors des missions d’audit et de commissariat aux comptes.",
        ],
        quote: "La supervision comptable : fiabilité des comptes et accompagnement personnalisé.",
      },
      {
        title: "Conseil fiscal",
        intro:
          "Un accompagnement fiscal par le diagnostic de la situation de l’entreprise, pour assurer la conformité et clarifier la gestion fiscale.",
        points: [
          "Fiscalité des sociétés : revue fiscale, cartographie des risques, assistance déclarative, suivi de la TVA.",
          "Contentieux et contrôle fiscal : accompagnement des contrôles, documentation, lettres de réponse.",
          "Prix de transfert : accord préalable et documentation (études de marché, sociétés comparables).",
          "Fiscalité des expatriés : engagement de salariés expatriés au Maroc et déclarations de revenus.",
        ],
        quote: "Un accompagnement fiscal appuyé sur l’expérience confirmée de nos experts.",
      },
    ],
  },
  {
    slug: "accompagnement-juridique",
    num: "02",
    title: "Accompagnement juridique",
    summary: "Création de société, secrétariat juridique, gouvernance et prévention des difficultés.",
    intro:
      "Nous accompagnons votre entreprise dans tous les actes de sa vie juridique, de la création à la prévention des difficultés.",
    blocks: [
      {
        title: "Création d’entreprise",
        intro: "Un accompagnement complet dans les formalités de constitution.",
        points: [
          "Accomplissement des formalités de constitution.",
          "Rédaction des statuts et des documents liés.",
          "Formalités de publicité légale.",
        ],
      },
      {
        title: "Secrétariat juridique",
        intro: "La gestion rigoureuse de la vie juridique de l’entreprise.",
        points: [
          "Documentation juridique des AGO, AGE et assemblées mixtes.",
          "Conseil en gouvernance : gérance, conseil d’administration, directoire, comités spécialisés.",
          "Rédaction des procès-verbaux d’assemblées et des organes dirigeants.",
          "Mise à jour des registres légaux et suivi des formalités.",
        ],
      },
      {
        title: "Prévention des difficultés",
        intro:
          "Créer une entreprise comporte toujours un risque. AHM Insights intervient pour anticiper, organiser et, lorsque c’est nécessaire, accompagner le traitement des difficultés.",
        points: [
          "Prévention et traitement des difficultés de l’entreprise.",
          "Solutions d’organisation pour se prémunir contre les risques graves.",
          "Accompagnement dans les litiges entre partenaires.",
          "Médiation, liquidation et dissolution.",
        ],
        quote: "La vie juridique et sociale de votre entreprise, c’est à nous de nous en soucier.",
      },
    ],
  },
  {
    slug: "audit-commissariat",
    num: "03",
    title: "Audit et commissariat",
    summary: "Audit légal, commissariat aux apports et à la transformation, due diligence.",
    intro:
      "Garants de la fiabilité de votre information financière, nous intervenons dans le cadre légal et réglementaire, avec rigueur et indépendance.",
    blocks: [
      {
        title: "Audit et commissariat aux comptes",
        intro:
          "L’auditeur et le commissaire aux comptes garantissent la fiabilité de l’information financière, dans le cadre de la loi et des normes professionnelles de l’OEC.",
        points: [
          "Acceptation de la mission et prise de connaissance approfondie.",
          "Analyse du dispositif de contrôle interne.",
          "Assistance à l’inventaire physique.",
          "Confirmation directe des tiers : fournisseurs, clients, banques, avocats.",
          "Contrôle des comptes annuels et vérifications prévues par la loi.",
          "Certification des comptes, contrôle permanent, prévention des difficultés.",
          "Devoir d’information des dirigeants et des actionnaires, révélation des faits délictueux.",
        ],
        note: "Types d’opinions : certification sans réserve · certification avec réserve · impossibilité de certifier · refus de certification.",
        quote: "Une expertise confirmée, une confiance partagée.",
      },
      {
        title: "Commissariat aux apports",
        intro:
          "Le commissaire aux apports évalue les apports en nature au capital. Nous intervenons lors d’une constitution, d’une augmentation de capital, ou d’une fusion, scission ou apport partiel d’actifs.",
        points: [
          "Apprécier la valeur des apports.",
          "Vérifier leur existence et leur nature.",
          "Valider la propriété des biens apportés.",
          "Évaluer les avantages particuliers stipulés dans les statuts.",
        ],
        quote: "Le commissariat aux apports est notre domaine de prédilection.",
      },
      {
        title: "Commissariat à la transformation",
        intro:
          "Changer de forme juridique peut répondre à une optimisation fiscale et sociale, à une mise en conformité, ou à un changement d’actionnariat. Le commissariat à la transformation est obligatoire dès lors que la structure ne dispose pas d’un commissaire aux comptes.",
        quote: "Avec AHM Insights, osez le changement.",
      },
      {
        title: "Audit opérationnel",
        intro: "Une évaluation systématique des performances de l’organisation.",
        points: [
          "Gestion du patrimoine immobilisé et des stocks.",
          "Facturation et chiffre d’affaires.",
          "Fonction achats.",
          "Gestion de la trésorerie.",
          "Audit social, juridique et de gouvernance.",
        ],
        quote: "L’audit opérationnel est un levier pour évaluer les performances de l’entreprise.",
      },
      {
        title: "Due diligence d’acquisition",
        intro:
          "La due diligence permet à l’acquéreur de se faire une idée précise de la situation d’une entreprise. Notre approche cible les zones de risque et les points qui font la valeur.",
        points: [
          "Audit comptable et financier : réalité des actifs, exigibilité des passifs, passifs éventuels.",
          "Revue des risques fiscaux et sociaux.",
          "Revue juridique et vérifications des risques légaux.",
          "Audit commercial et revue des contrats clients et fournisseurs.",
        ],
        quote: "Due diligence — une expertise confirmée, une confiance partagée.",
      },
    ],
  },
  {
    slug: "conseil-gestion-des-risques",
    num: "04",
    title: "Conseil et gestion des risques",
    summary: "Diagnostic des processus, contrôle interne, budget et reporting.",
    intro:
      "Nous évaluons vos processus, identifions vos risques et mettons en place les outils de pilotage adaptés à votre organisation.",
    blocks: [
      {
        title: "Diagnostic des processus",
        intro:
          "Le diagnostic général s’apparente à un check-up : un examen méthodique des forces et des faiblesses.",
        points: [
          "Prise de connaissance de l’entreprise et de son activité.",
          "Analyse critique des processus documentés.",
          "Documentation et diagnostic des processus non documentés.",
          "Relevé des risques bruts et de leur probabilité.",
          "Présentation, échanges et validation des risques.",
          "Cartographie des risques.",
          "Recommandations.",
        ],
        quote: "Un diagnostic pour décortiquer la situation et appliquer les remèdes appropriés.",
      },
      {
        title: "Documentation du contrôle interne",
        intro:
          "Nos consultants évaluent l’adéquation des procédures de contrôle interne et produisent une documentation claire.",
        points: [
          "Diagnostic des processus et organigrammes adaptés.",
          "Préparation et déploiement de la cartographie des risques.",
          "Manuel de procédures organisationnelles et comptables.",
        ],
        quote: "Un conseil à forte valeur ajoutée, et une gestion des risques tenue.",
      },
      {
        title: "Budget et reporting",
        intro:
          "Pour disposer, régulièrement et sans délai inutile, de l’information qui éclaire les décisions de gestion.",
        points: [
          "Outils de pilotage des projets et reporting d’activité.",
          "Gestion prévisionnelle de trésorerie.",
          "Suivi de l’exécution budgétaire : budgets opérationnels et de trésorerie.",
        ],
        quote: "Confiez-nous votre gestion de budget — nous nous en occupons, sans engagement.",
      },
    ],
  },
  {
    slug: "accompagnement-projet",
    num: "05",
    title: "Accompagnement de projet",
    summary: "Business plans, diagnostic financier, études de faisabilité, Doing Business.",
    intro:
      "Nous mobilisons notre expérience pour concevoir et suivre vos projets stratégiques, avec des approches participatives, pour des solutions efficaces et durables.",
    blocks: [
      {
        title: "Quatre prestations clés",
        intro:
          "Pour les entreprises, les administrations et les organisations, l’offre se décline en quatre interventions.",
        points: [
          "Études de projets et de faisabilité — la viabilité, avant tout engagement.",
          "Élaboration des business plans — des plans d’affaires complets pour la création, le développement ou le financement.",
          "Diagnostic financier et analyse des performances — forces et faiblesses de la situation financière.",
          "Doing Business — l’environnement des affaires et le climat d’investissement.",
        ],
        quote: "L’accompagnement de vos projets, c’est notre devoir et votre intérêt.",
      },
    ],
  },
  {
    slug: "recrutement-formation",
    num: "06",
    title: "Recrutement et formation",
    summary: "Recrutement de profils spécialisés, formations et séminaires professionnels.",
    intro:
      "Nous identifions les profils adaptés à vos besoins et renforçons les compétences de vos équipes.",
    blocks: [
      {
        title: "Recrutement",
        intro:
          "Nous nous approprions vos enjeux RH et recherchons les solutions les plus adaptées. L’expérience de terrain a construit un positionnement de référence sur les profils pointus de nos domaines, et sur le développement d’équipes.",
        quote: "Confiez-nous votre recrutement — et bénéficiez d’un casting exigeant.",
      },
      {
        title: "Formations et séminaires",
        intro:
          "Conseil, formation et accompagnement. Nous mettons une expertise managériale, une technique confirmée et une pédagogie au service de vos attentes.",
        points: [
          "Finance et difficultés comptables.",
          "Audit et contrôle interne.",
          "Fiscalité des entreprises.",
          "Droit des affaires et gouvernance.",
        ],
        quote: "Le partage de l’expertise et de l’information est ancré dans nos valeurs.",
      },
    ],
  },
  {
    slug: "transformation-digitale",
    num: "07",
    title: "Transformation digitale",
    summary: "AMOA, automatisation RPA, stratégie digitale et mesure du ROI.",
    intro:
      "Nous nous posons en architecte — de la stratégie à l’exécution — avec une attention particulière à l’organisation interne avant l’externe.",
    blocks: [
      {
        title: "Assistance à maîtrise d’ouvrage",
        intro: "L’expert missionné priorise les actions et fédère les équipes.",
        points: [
          "Définition des objectifs stratégiques et des besoins fonctionnels.",
          "Aide au choix de la solution et du prestataire.",
          "Coordination et pilotage jusqu’à la réception.",
        ],
      },
      {
        title: "Automatisation des processus",
        intro: "Identifier, déployer, former.",
        points: [
          "Repérage des tâches manuelles et répétitives.",
          "Proposition d’une solution RPA adaptée à l’entreprise et au budget.",
          "Déploiement et formation des collaborateurs.",
        ],
      },
      {
        title: "Stratégie digitale",
        intro: "Une stratégie sur mesure, alignée sur vos objectifs et votre budget.",
        points: [
          "Prise de connaissance de l’entreprise et de son marché.",
          "Diagnostic de l’existant : présence digitale et outils en place.",
          "Communication digitale et recommandations.",
          "Stratégie adaptée au budget.",
          "Mesure du ROI et suivi des indicateurs.",
        ],
        quote: "Avec notre accompagnement, osez prendre les risques avec de la hauteur.",
      },
    ],
  },
];

const en: Service[] = [
  {
    slug: "expertise-comptable",
    num: "01",
    title: "Accounting & advisory",
    summary: "Bookkeeping, payroll, supervision and tailored tax advisory.",
    intro:
      "We take on your accounting, tax and social obligations — with rigour, confidentiality, and no long-term lock-in.",
    blocks: [
      {
        title: "Bookkeeping",
        intro:
          "Accounts must be reliable, and reviewed by a chartered accountant. The approach follows your organisation and your need.",
        points: [
          "Full outsourcing: you hand over the documents, in person or as digital files. We handle entry, review and filings within the legal deadlines.",
          "On-site support: our people work at your offices, on an agreed calendar, and record entries directly in your books.",
          "Bookkeeping and preparation of the annual financial statements.",
          "Tax and social filings, on time.",
        ],
        quote: "Entrust your accounting to us — we handle it, without lock-in.",
      },
      {
        title: "Payroll",
        intro: "The full payroll function, with security, accuracy and confidentiality.",
        points: [
          "Employee master data and the payroll database.",
          "Monthly payroll, payslips and payroll journals.",
          "Social contributions (CNSS, AMO) and filing statements.",
          "Monthly income-tax withholding, declaration and payment.",
          "Annual salary declaration (form 9421).",
          "Salary certificates, employment certificates, final settlements.",
          "Support in drafting employment contracts.",
          "Registration of employees with social bodies.",
          "ANAPEC protocols.",
        ],
        quote: "Entrust your payroll to us — we handle it, without lock-in.",
      },
      {
        title: "Accounting supervision",
        intro:
          "Experienced professionals on the chartered accountancy track, for rigorous supervision and personal advice.",
        points: [
          "Understanding the business and the accounting and tax risk areas.",
          "Review of the accounts and of tax filings.",
          "Consistency and plausibility tests.",
          "A synthesis note, with recommendations.",
          "Support during audit and statutory audit engagements.",
        ],
        quote: "Accounting supervision: reliable accounts, and advice that fits.",
      },
      {
        title: "Tax advisory",
        intro: "A diagnosis of the company’s tax position, for compliance and a clearer tax management.",
        points: [
          "Corporate tax: review, risk mapping, filing support, VAT monitoring.",
          "Audits and disputes: support during tax audits, documentation, response letters.",
          "Transfer pricing: advance agreements and documentation, including market studies and comparables.",
          "Expatriate tax: hiring expatriate employees in Morocco, and income filings.",
        ],
        quote: "Tax advisory grounded in the confirmed experience of our experts.",
      },
    ],
  },
  {
    slug: "accompagnement-juridique",
    num: "02",
    title: "Legal & corporate secretarial",
    summary: "Company formation, legal secretariat, governance and prevention of difficulties.",
    intro:
      "We support the company through the legal acts of its life, from formation to the prevention of difficulties.",
    blocks: [
      {
        title: "Company formation",
        intro: "Complete support through the formalities of incorporation.",
        points: [
          "Completion of incorporation formalities.",
          "Drafting of the articles and related documents.",
          "Legal publication.",
        ],
      },
      {
        title: "Corporate secretarial",
        intro: "Rigorous care of the company’s legal life.",
        points: [
          "Documentation of ordinary, extraordinary and mixed general meetings.",
          "Governance advice: management, board, executive board, specialised committees.",
          "Minutes of meetings and governing bodies.",
          "Legal registers and ongoing formalities.",
        ],
      },
      {
        title: "Prevention of difficulties",
        intro:
          "Starting a company always carries risk. AHM Insights helps anticipate, organise and, when needed, address difficulties.",
        points: [
          "Prevention and treatment of corporate difficulties.",
          "Organisational answers to serious risks.",
          "Disputes between partners.",
          "Mediation, liquidation and dissolution.",
        ],
        quote: "The legal and social life of your company is our concern.",
      },
    ],
  },
  {
    slug: "audit-commissariat",
    num: "03",
    title: "Audit & statutory auditing",
    summary: "Statutory audit, contribution and conversion audits, due diligence.",
    intro:
      "Guardians of the reliability of your financial information, we work inside the legal and regulatory frame, with rigour and independence.",
    blocks: [
      {
        title: "Statutory audit",
        intro:
          "The auditor is the guarantor of financial information, under the law and the professional standards of the OEC.",
        points: [
          "Acceptance of the engagement and a thorough understanding of the business.",
          "Review of internal control.",
          "Attendance at the physical inventory.",
          "Direct confirmations: suppliers, customers, banks, lawyers.",
          "Audit of the annual accounts and the verifications required by law.",
          "Certification, continuous oversight, prevention of difficulties.",
          "Duty to inform directors and shareholders, and to report unlawful acts.",
        ],
        note: "Opinions: unqualified · qualified · disclaimer of opinion · adverse.",
        quote: "Confirmed expertise. Shared trust.",
      },
      {
        title: "Contribution audit",
        intro:
          "The contribution auditor values contributions in kind. We intervene at incorporation, at a capital increase, and in mergers, demergers or partial contributions of assets.",
        points: [
          "Assess the value of the contributions.",
          "Verify that they exist, and their nature.",
          "Confirm ownership of the assets contributed.",
          "Assess any special advantages set out in the articles.",
        ],
        quote: "Contribution auditing is a field we know closely.",
      },
      {
        title: "Conversion audit",
        intro:
          "A change of legal form may serve a tax or social objective, a compliance need, or a change in ownership. An audit of the conversion is required when the company has no statutory auditor.",
        quote: "With AHM Insights, change is a decision — not a leap.",
      },
      {
        title: "Operational audit",
        intro: "A systematic reading of how the organisation actually performs.",
        points: [
          "Fixed assets and inventory.",
          "Billing and revenue.",
          "Purchasing.",
          "Treasury.",
          "Social, legal and governance audit.",
        ],
        quote: "Operational audit is a lever for understanding performance.",
      },
      {
        title: "Acquisition due diligence",
        intro:
          "Due diligence gives a buyer a precise view of a company. We focus on the risk areas and on what creates value.",
        points: [
          "Financial audit: existence of assets, liabilities due, contingent liabilities.",
          "Tax and social risk review.",
          "Legal review and specific legal risks.",
          "Commercial audit and review of customer and supplier contracts.",
        ],
        quote: "Due diligence — confirmed expertise, shared trust.",
      },
    ],
  },
  {
    slug: "conseil-gestion-des-risques",
    num: "04",
    title: "Risk & advisory",
    summary: "Process diagnosis, internal control, budgeting and reporting.",
    intro:
      "We review your processes, identify your risks, and put in place the steering tools that fit the organisation.",
    blocks: [
      {
        title: "Process diagnosis",
        intro: "A general diagnosis works like a check-up: a methodical view of strengths and weaknesses.",
        points: [
          "Understanding the company and its activity.",
          "Critical review of documented processes.",
          "Documentation and diagnosis of undocumented processes.",
          "Gross risks and their likelihood.",
          "Presentation, discussion and validation.",
          "Risk mapping.",
          "Recommendations.",
        ],
        quote: "A diagnosis that opens the situation, then points to the right remedy.",
      },
      {
        title: "Internal control documentation",
        intro: "We assess whether internal control procedures are adequate, and we write them clearly.",
        points: [
          "Process diagnosis and organisation charts.",
          "Preparation and rollout of the risk map.",
          "An organisational and accounting procedures manual.",
        ],
        quote: "Advice with real weight, and risk management that holds.",
      },
      {
        title: "Budgeting and reporting",
        intro: "Regular information, in time to support management decisions.",
        points: [
          "Project steering tools and activity reporting.",
          "Cash forecasting.",
          "Monitoring of budget execution: operating and cash budgets.",
        ],
        quote: "Entrust the budget work to us — we handle it, without lock-in.",
      },
    ],
  },
  {
    slug: "accompagnement-projet",
    num: "05",
    title: "Project support",
    summary: "Business plans, financial diagnosis, feasibility studies, Doing Business.",
    intro:
      "We use our experience to design and follow strategic projects, with participatory methods and solutions that last.",
    blocks: [
      {
        title: "Four core engagements",
        intro: "For companies, administrations and organisations, the offer is four interventions.",
        points: [
          "Project and feasibility studies — viability, before any commitment.",
          "Business plans — complete plans for creation, development or financing.",
          "Financial diagnosis and performance analysis — the strengths and weaknesses of the financial position.",
          "Doing Business — the business environment and the investment climate.",
        ],
        quote: "Supporting your projects is our duty, and your interest.",
      },
    ],
  },
  {
    slug: "recrutement-formation",
    num: "06",
    title: "Recruitment & training",
    summary: "Specialist recruitment, professional training and seminars.",
    intro: "We identify the profiles your need requires, and we strengthen the skills of your teams.",
    blocks: [
      {
        title: "Recruitment",
        intro:
          "We take on your HR questions and look for the most fitting answer. Field experience has built a reference position on specialist profiles in our fields, and on team development.",
        quote: "Entrust recruitment to us — and expect a demanding shortlist.",
      },
      {
        title: "Training and seminars",
        intro:
          "Advisory, training and support. Managerial experience, confirmed technique and a clear pedagogy, in the service of a specific brief.",
        points: [
          "Finance and accounting difficulties.",
          "Audit and internal control.",
          "Corporate tax.",
          "Business law and governance.",
        ],
        quote: "Sharing expertise and information has always been one of our values.",
      },
    ],
  },
  {
    slug: "transformation-digitale",
    num: "07",
    title: "Digital transformation",
    summary: "Business-side project ownership, RPA, digital strategy and ROI.",
    intro:
      "We act as architect — from strategy to execution — with particular attention to the internal organisation before anything external.",
    blocks: [
      {
        title: "Project ownership support",
        intro: "The expert we assign sets priorities and brings the teams together.",
        points: [
          "Strategic objectives and functional needs.",
          "Help choosing the solution and the provider.",
          "Coordination through to acceptance.",
        ],
      },
      {
        title: "Process automation",
        intro: "Identify, deploy, train.",
        points: [
          "Manual, repetitive tasks worth automating.",
          "An RPA answer fitted to the company and the budget.",
          "Deployment and training.",
        ],
      },
      {
        title: "Digital strategy",
        intro: "A strategy cut to your objectives and your budget.",
        points: [
          "The company and its market.",
          "Diagnosis of what already exists: presence and tools.",
          "Digital communication and recommendations.",
          "A strategy the budget can carry.",
          "ROI and performance indicators.",
        ],
        quote: "With this support, risk is taken with a longer view.",
      },
    ],
  },
];

const byLocale: Record<Locale, Service[]> = { fr, en };

export function servicesFor(locale: Locale) {
  return byLocale[locale];
}

export function serviceBySlug(locale: Locale, slug: string) {
  return byLocale[locale].find((service) => service.slug === slug);
}

export const serviceSlugs = fr.map((service) => service.slug);
