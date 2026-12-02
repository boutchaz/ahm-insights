import type { Locale } from "./site";

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  points?: string[];
};

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateIso: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  intro: string[];
  sections: ArticleSection[];
  close: string;
};

const fr: Article = {
  slug: "la-scission-de-societes-au-maroc",
  title: "La scission de sociétés au Maroc : un outil stratégique de réorganisation",
  category: "Conseil",
  date: "11 septembre 2026",
  dateIso: "2026-09-11",
  excerpt:
    "Moins fréquente que la fusion-absorption, la scission permet de transférer tout ou partie du patrimoine d’une société vers une ou plusieurs autres entités, dans un cadre juridique précis.",
  image: "/media/article.webp",
  imageAlt: "Architecture symétrique, en écho à une réorganisation structurée.",
  intro: [
    "Dans un environnement où les entreprises sont régulièrement amenées à réorganiser leurs activités, à isoler certaines branches d’exploitation ou à rationaliser leur structure juridique, la scission constitue un outil de restructuration qui mérite une attention particulière.",
    "Moins fréquemment utilisée que la fusion-absorption, elle permet pourtant d’organiser le transfert de tout ou partie du patrimoine d’une société vers une ou plusieurs autres entités, selon un cadre juridique spécifique. Elle peut répondre à des objectifs aussi variés que la séparation de métiers distincts, la réorganisation d’un groupe, la préparation d’une transmission ou l’autonomisation d’une activité.",
  ],
  sections: [
    {
      heading: "Comprendre le mécanisme de la scission",
      paragraphs: [
        "La fusion repose sur une logique de regroupement : plusieurs sociétés réunissent leurs patrimoines pour n’en former qu’une seule. La scission répond à une logique inverse. Une société répartit tout ou partie de son patrimoine entre plusieurs sociétés bénéficiaires, existantes ou nouvellement constituées.",
        "Le régime marocain des fusions et scissions est notamment encadré par la loi n° 17-95 relative aux sociétés anonymes. L’article 222 prévoit qu’une société peut apporter une partie de son patrimoine à des sociétés nouvelles ou existantes par voie de scission, ou apporter son patrimoine dans le cadre d’une opération de scission-fusion.",
        "Cette mécanique distingue deux grandes catégories : la scission totale et la scission partielle.",
      ],
    },
    {
      heading: "Scission totale : transfert du patrimoine et disparition de la société scindée",
      paragraphs: [
        "Dans une scission totale, l’intégralité du patrimoine est répartie entre plusieurs sociétés bénéficiaires. Les actifs et les passifs sont divisés en fractions, puis transmis à des sociétés déjà existantes ou créées pour recevoir les apports.",
        "En contrepartie, les associés ou actionnaires de la société scindée reçoivent des titres émis par les sociétés bénéficiaires. La conséquence juridique essentielle est la disparition de la société scindée : elle est dissoute sans liquidation, son patrimoine ayant été intégralement transmis.",
      ],
    },
    {
      heading: "Scission partielle : transférer une activité sans faire disparaître la société",
      paragraphs: [
        "La scission partielle poursuit une logique différente. La société transfère uniquement une partie de son patrimoine, correspondant notamment à une ou plusieurs branches d’activité, tout en conservant le reste et en poursuivant son existence juridique.",
        "Le transfert porte simultanément sur les actifs et les passifs rattachés à l’activité concernée. Une particularité importante tient à la rémunération de l’opération : les titres émis par la société bénéficiaire ne sont pas attribués à la société apporteuse elle-même, mais à ses associés ou actionnaires. À l’issue, la société scindée et la société bénéficiaire peuvent se retrouver sous un actionnariat commun, dans une configuration proche de sociétés sœurs.",
        "La scission partielle est particulièrement intéressante lorsqu’un groupe souhaite isoler une activité dans une entité distincte, sans faire disparaître la société d’origine.",
      ],
    },
    {
      heading: "Les principaux effets d’une opération de scission",
      paragraphs: [
        "Au-delà de sa forme juridique, la scission entraîne plusieurs conséquences structurantes. Elle provoque une transmission totale ou partielle du patrimoine, actifs et passifs attachés aux éléments transférés. Elle entraîne l’attribution, aux associés ou actionnaires de la société scindée, des titres émis par les sociétés bénéficiaires. Lorsque la scission est totale, elle aboutit à la dissolution sans liquidation.",
        "La réglementation prévoit des mécanismes de protection des créanciers, notamment une procédure d’opposition après le dépôt et la publicité du projet de scission.",
      ],
    },
    {
      heading: "La scission est d’abord un projet multidisciplinaire",
      paragraphs: [
        "Une scission ne se réduit pas à une opération juridique. Elle mêle des questions comptables, fiscales, juridiques, sociales et opérationnelles. Sa préparation suppose d’identifier précisément :",
        "Certains contrats conclus en considération de la personne du cocontractant peuvent exiger des autorisations avant leur transfert. Les contraintes réglementaires propres à certaines activités doivent être anticipées. La réussite dépend largement de la qualité des travaux préparatoires.",
      ],
      points: [
        "Les actifs et passifs à transférer.",
        "Les contrats liés à l’activité concernée.",
        "Les autorisations ou contraintes réglementaires.",
        "Les salariés rattachés à l’activité transférée.",
        "Les conséquences fiscales.",
        "Les modalités de valorisation des éléments apportés.",
        "Le calendrier juridique de réalisation.",
      ],
    },
    {
      heading: "Un enjeu comptable : identifier et valoriser les éléments transférés",
      paragraphs: [
        "Sur le plan comptable, la première difficulté est de déterminer le périmètre des actifs et des passifs concernés. Ces éléments doivent être identifiés, documentés et valorisés, de façon cohérente avec la structure juridique retenue.",
        "Il faut aussi fixer les dates clés : date d’arrêté des comptes, date de réalisation, date d’effet. La coordination entre le juridique et le comptable évite les écarts entre le projet de scission et sa traduction dans les comptes.",
      ],
    },
    {
      heading: "Une procédure juridique tenue par un calendrier",
      paragraphs: [
        "Les scissions enchaînent de nombreuses formalités. Le calendrier peut comprendre les travaux de valorisation, les convocations des organes sociaux, les délais d’opposition des créanciers, les publications légales et, le cas échéant, la constitution des sociétés bénéficiaires. Ces délais se chevauchent.",
        "Un rétroplanning détaillé est alors un outil de pilotage indispensable. La désignation d’un responsable chargé de coordonner les intervenants est recommandée. L’opération peut mobiliser en même temps les directions financières et juridiques, les responsables opérationnels, les commissaires aux comptes, les commissaires aux apports et, le cas échéant, les représentants des salariés.",
      ],
    },
    {
      heading: "La fiscalité, au centre de la structuration",
      paragraphs: [
        "Le traitement fiscal est l’un des facteurs déterminants du choix d’une restructuration. Des dispositifs spécifiques aux opérations de scission peuvent, sous conditions, conduire à des traitements particuliers, notamment sur les plus-values, les immobilisations transférées ou certaines provisions. Ces dispositifs restent conditionnés au respect de conditions de fond et de forme.",
        "L’analyse fiscale ne doit pas intervenir à la fin. Elle s’intègre dès la conception, pour évaluer les conséquences du scénario retenu et en sécuriser le traitement.",
      ],
    },
    {
      heading: "Les conséquences sur les salariés",
      paragraphs: [
        "Lorsqu’une branche d’activité est transférée, les moyens humains qui lui sont associés sont une composante essentielle. En référence à l’article 19 du Code du travail, les contrats de travail suivent l’activité transférée, et la société bénéficiaire assure la continuité des obligations de l’employeur précédent.",
        "Une cartographie préalable des salariés rattachés à l’activité est indispensable, pour anticiper les conséquences juridiques, administratives et sociales.",
      ],
    },
    {
      heading: "L’audit préalable, pour sécuriser la restructuration",
      paragraphs: [
        "Une scission peut mettre en lumière des situations comptables, fiscales ou sociales héritées des exercices précédents. En pratique, les fusions et les scissions peuvent être suivies de contrôles fiscaux ou de contrôles de la CNSS.",
        "Une revue préalable comptable, fiscale et sociale est une mesure de prudence. La préparation de la scission devient alors, au-delà de l’exercice juridique, une véritable due diligence interne.",
      ],
      points: [
        "Identifier les zones de risque avant la restructuration.",
        "Documenter certains traitements comptables ou fiscaux.",
        "Anticiper les régularisations éventuelles.",
        "Sécuriser le patrimoine et les obligations transférés.",
      ],
    },
    {
      heading: "Un outil à intégrer dans la réflexion des groupes",
      paragraphs: [
        "La scission n’est pas la solution de toute réorganisation. Elle se compare à d’autres options : cession d’actifs, cession de fonds de commerce, apport d’activité, fusion, filialisation. Son intérêt est de permettre une réorganisation structurée du patrimoine et des activités, dans un cadre juridique propre.",
        "La décision résulte d’une analyse globale : objectif économique, coût fiscal, conséquences juridiques, traitement comptable, implications sociales et faisabilité opérationnelle.",
      ],
    },
    {
      heading: "Anticiper pour sécuriser",
      paragraphs: [
        "Une scission réussie repose d’abord sur l’anticipation. Définir clairement le périmètre transféré, conduire les travaux de valorisation, identifier les risques, préparer le calendrier et coordonner les conseils : autant d’étapes essentielles.",
        "Plus qu’une opération juridique, la scission est un projet de transformation. Correctement préparée, elle accompagne l’évolution d’un groupe, spécialise ses activités et prépare de futures opérations de développement, de transmission ou de réorganisation.",
      ],
    },
  ],
  close: "Audit · Expertise comptable · Fiscalité · Conseil",
};

const en: Article = {
  slug: "la-scission-de-societes-au-maroc",
  title: "Corporate demergers in Morocco: a strategic tool for reorganisation",
  category: "Advisory",
  date: "11 September 2026",
  dateIso: "2026-09-11",
  excerpt:
    "Less common than a merger by absorption, a demerger transfers all or part of a company’s estate to one or more other entities, inside a specific legal frame.",
  image: "/media/article.webp",
  imageAlt: "Symmetrical architecture, echoing a structured reorganisation.",
  intro: [
    "Companies are regularly asked to reorganise their activities, isolate an operating branch, or simplify their legal structure. In that setting, the demerger deserves careful attention.",
    "It is used less often than a merger by absorption. It still makes it possible to transfer all or part of a company’s estate to one or more other entities, under a specific legal regime. The aims vary: separating distinct businesses, reorganising a group, preparing a transmission, or giving an activity its own autonomy.",
  ],
  sections: [
    {
      heading: "Understanding the mechanism",
      paragraphs: [
        "A merger gathers estates into one company. A demerger does the opposite. A company divides all or part of its estate among several beneficiary companies, existing or newly formed.",
        "Moroccan law on mergers and demergers is framed in particular by Law No. 17-95 on joint-stock companies. Article 222 provides that a company may contribute part of its estate to new or existing companies by way of demerger, or contribute its estate in a demerger-merger.",
        "Two families follow: the total demerger, and the partial demerger.",
      ],
    },
    {
      heading: "Total demerger: the estate moves, and the company disappears",
      paragraphs: [
        "In a total demerger, the entire estate is divided among several beneficiary companies. Assets and liabilities are split into portions and transferred to existing companies, or to companies created to receive them.",
        "In return, the partners or shareholders of the divided company receive shares issued by the beneficiaries. The essential legal consequence is disappearance: the company is dissolved without liquidation, because its estate has been transferred in full.",
      ],
    },
    {
      heading: "Partial demerger: move an activity, keep the company",
      paragraphs: [
        "A partial demerger transfers only part of the estate, typically one or more branches, while the company keeps the rest and continues to exist.",
        "The transfer covers both the assets and the liabilities attached to the activity. A defining feature is the consideration: shares issued by the beneficiary are allotted not to the contributing company, but to its partners or shareholders. At the end, the two companies may share an ownership base, close to a sister-company structure.",
        "A partial demerger is particularly useful when a group wants to isolate an activity in a separate entity without dissolving the original company.",
      ],
    },
    {
      heading: "The main effects",
      paragraphs: [
        "Beyond its legal form, a demerger has structural effects. It transmits all or part of the estate, including the liabilities attached to what is transferred. It allots, to the partners or shareholders of the divided company, the shares issued by the beneficiaries. When the demerger is total, it ends in dissolution without liquidation.",
        "The rules also protect creditors, notably through an opposition procedure after the demerger plan is filed and published.",
      ],
    },
    {
      heading: "A multidisciplinary project, first",
      paragraphs: [
        "A demerger is not a purely legal act. It raises accounting, tax, legal, employment and operational questions at the same time. Preparation means identifying, with precision:",
        "Some contracts entered into in consideration of the person may need consent before they transfer. Sector rules have to be anticipated. Success depends heavily on the quality of the preparatory work.",
      ],
      points: [
        "The assets and liabilities to be transferred.",
        "The contracts tied to the activity.",
        "Authorisations or regulatory constraints.",
        "The employees attached to the activity.",
        "The tax consequences.",
        "How the contributed elements will be valued.",
        "The legal timetable.",
      ],
    },
    {
      heading: "The accounting task: identify and value what moves",
      paragraphs: [
        "The first accounting difficulty is the perimeter of assets and liabilities. They must be identified, documented and valued, in a way that stays consistent with the legal structure.",
        "The key dates also have to be set: the accounts cut-off, the completion date, the effective date. Coordination between the legal and accounting work avoids a gap between the demerger plan and the accounts.",
      ],
    },
    {
      heading: "A legal procedure held to a timetable",
      paragraphs: [
        "Demergers stack many formalities. The calendar may include valuation work, notices to corporate bodies, creditor opposition periods, legal publications and, where needed, the incorporation of the beneficiaries. Those periods overlap.",
        "A detailed reverse timetable becomes essential. Naming one person to coordinate the parties is recommended. The operation can involve finance and legal leadership, operational managers, statutory auditors, contribution auditors and, where relevant, employee representatives — at the same time.",
      ],
    },
    {
      heading: "Tax sits at the centre of the structure",
      paragraphs: [
        "Tax treatment is one of the factors that decide a restructuring. Specific regimes for demergers can, under conditions, lead to particular treatments of capital gains, transferred fixed assets or certain provisions. Those regimes still depend on conditions of substance and of form.",
        "Tax analysis should not arrive at the end. It belongs in the design, so the consequences of the chosen path are understood and secured.",
      ],
    },
    {
      heading: "What happens to employees",
      paragraphs: [
        "When a branch is transferred, the people attached to it are part of the operation. With reference to Article 19 of the Labour Code, employment contracts follow the transferred activity, and the beneficiary company continues the previous employer’s obligations.",
        "A prior map of the employees attached to the activity is essential, to anticipate the legal, administrative and social consequences.",
      ],
    },
    {
      heading: "A prior review, to secure the restructuring",
      paragraphs: [
        "A demerger can bring to light accounting, tax or social situations inherited from earlier years. In practice, mergers and demergers are often followed by tax audits or CNSS inspections.",
        "A prior accounting, tax and social review is a prudent step. Preparing the demerger then becomes, beyond the legal exercise, a genuine internal due diligence.",
      ],
      points: [
        "Identify risk areas before the restructuring.",
        "Document certain accounting or tax treatments.",
        "Anticipate possible regularisations.",
        "Secure the estate and the obligations transferred.",
      ],
    },
    {
      heading: "A tool for the thinking of a group",
      paragraphs: [
        "A demerger is not the answer to every reorganisation. It should be compared with other options: a sale of assets, a sale of a business, a contribution of activity, a merger, a subsidiarisation. Its interest is a structured reorganisation of the estate and of the activities, inside its own legal frame.",
        "The decision comes from a global reading: the economic aim, the tax cost, the legal consequences, the accounting treatment, the employment effects, and whether the operation can actually be carried out.",
      ],
    },
    {
      heading: "Anticipate, in order to secure",
      paragraphs: [
        "A successful demerger rests first on anticipation. Define the perimeter clearly, complete the valuation work, identify the risks, prepare the timetable and coordinate the advisers.",
        "More than a legal operation, a demerger is a transformation project. Properly prepared, it supports the evolution of a group, specialises its activities, and prepares later operations of development, transmission or reorganisation.",
      ],
    },
  ],
  close: "Audit · Accounting · Tax · Advisory",
};

export function articleFor(locale: Locale) {
  return locale === "fr" ? fr : en;
}
