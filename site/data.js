/**
 * ============================================================================
 * PROJET YERGUIR — CONTENU DU SITE (data.js)
 * ============================================================================
 * Tous les textes, chiffres, liens et photos se modifient ici.
 * Chaque page n'affiche que les blocs qui la concernent :
 *   index.html ........ home (accueil)
 *   le-projet.html .... about, map, archives
 *   ete-2026.html ..... edition2026, gallery, testimonials
 *   soutenir.html ..... support, campaign, commitments, otherWays, edition2027, faq
 *
 * PHOTOS : un chemin "./assets/photos/.../nom" (sans extension) charge
 * nom-600.webp (vignette) et nom-1200.webp (grand format).
 *
 * Sources : Instagram @projetyerguir (été 2026), journal Haïastan,
 * norseround.com, HelloAsso Nor Seround, HCR (UNHCR).
 * Les mentions « À VÉRIFIER » sont à confirmer par l'équipe.
 * ============================================================================
 */

window.PROJET_YERGUIR_DATA = {
  meta: {
    siteName: "Projet Yerguir",
    armenianName: "Երկիր Ծրագիր",
    tagline: "Le projet humanitaire de la FRA Nor Seround. Depuis 2001, de jeunes bénévoles de France partent chaque été en Arménie pour offrir une semaine de vacances aux enfants d'Artsakh."
  },

  links: {
    // Collecte 2026 terminée : en attendant la collecte 2027, le bouton de don
    // ouvre la page HelloAsso de Nor Seround. Remplacer par l'URL de la collecte 2027.
    helloAsso: "https://www.helloasso.com/associations/nor-seround",
    instagramProjet: "https://www.instagram.com/projetyerguir/",
    instagramNorSeround: "https://www.instagram.com/franorseround/",
    norSeroundSite: "https://norseround.com/",
    haiastanMedia: "https://haiastan.org/"
  },

  // ==========================================================================
  // ACCUEIL
  // ==========================================================================
  home: {
    hero: {
      kicker: "Carnet de route · Été 2026 · 25ᵉ édition",
      title: "3 430 km\npour leur rendre l'été.",
      subtitle: "Chaque été depuis 2001, des bénévoles partent de France en Arménie. En août 2026, 130 enfants réfugiés d'Artsakh les attendaient au bout de la route.",
      photo: "./assets/photos/hero/hero-ararat",
      alt: "Deux marcheurs sur un chemin de montagne, face au mont Ararat au crépuscule",
      caption: "Le mont Ararat au crépuscule, vu d'Arménie"
    },
    // Carte d'embarquement (élément graphique de l'accueil)
    pass: {
      from: { code: "PAR", city: "Paris" },
      to: { code: "EVN", city: "Erevan" },
      rows: [["Édition", "25ᵉ"], ["Départ", "Août 2026"], ["Séjour", "7 jours"], ["Passagers", "Bénévoles"]],
      stub: "Au retour : 130 prénoms en tête"
    },
    // Le trajet : la carte se dessine au défilement (3 étapes)
    route: {
      km: 3430,
      steps: [
        { label: "Départ", title: "Paris, août 2026.", text: "Des bénévoles de 18 à 28 ans, un sac à dos chacun, et une seule mission : offrir aux enfants une vraie semaine de vacances." },
        { label: "Arrivée", title: "3 430 km plus loin, Erevan.", text: "À vol d'oiseau. Puis la route vers les montagnes du nord du pays, jusqu'au camp." },
        { label: "Le camp", title: "Au bout de la route, 130 enfants.", text: "Ils ont tout quitté. Pas leur enfance. En septembre 2023, plus de 100 000 personnes ont fui l'Artsakh pour l'Arménie, et près de la moitié étaient des enfants ou des personnes âgées.", source: { label: "Chiffres : HCR (UNHCR)", url: "https://data.unhcr.org/ar/documents/download/103977" }, photo: "./assets/photos/2026/py26-38", alt: "Une jeune fille du camp sourit, assise dans l'herbe" }
      ]
    },
    // Carnet de route : une page par moment du camp 2026
    journal: {
      title: "Carnet de route",
      subtitle: "Sept jours au camp, page après page.",
      entries: [
        { day: "Sur la route", hand: "Direction Hrazdan", text: "Sur les panneaux, l'alphabet change. On n'est plus très loin.", photo: "./assets/photos/2026/py26-09", alt: "Trois hommes posent sous un panneau routier indiquant Hrazdan", stamp: "Հայաստան" },
        { day: "Jour 1", hand: "130 visages, 130 prénoms", text: "Les premières heures, tout le monde s'observe. Le soir, on s'appelle déjà « enger », camarade.", photo: "./assets/photos/archives/2026_a", alt: "Photo de groupe de tous les participants du camp 2026" },
        { day: "Patrimoine", hand: "Goshavank", text: "Les khatchkars, ces croix de pierre sculptées. Pour beaucoup d'enfants, c'était une première.", photo: "./assets/photos/2026/py26-73", alt: "Les enfants assis devant le monastère de Goshavank", stamp: "Goshavank" },
        { day: "Sport", hand: "110 apprentis rugbymen", text: "La Fédération arménienne de rugby est venue au camp. Plaquages, courses et fous rires.", photo: "./assets/photos/2026/py26-51", alt: "Match d'initiation au rugby sur l'herbe", url: "https://www.instagram.com/projetyerguir/p/DbyRmKaDa7j/" },
        { day: "Jour 4", hand: "Encore 0,9 km…", text: "Randonnée jusqu'au monastère de Tejharuyk. Les jambes fatiguées, mais tout le monde est arrivé.", photo: "./assets/photos/2026/py26-33", alt: "Panneau jaune indiquant le monastère de Tejharuyk à 0,9 km", photo2: "./assets/photos/2026/py26-39", alt2: "Les jeunes marchent au milieu des vaches", url: "https://www.instagram.com/projetyerguir/p/DbyTO0hjZRG/", stamp: "Tejharuyk" },
        { day: "Les soirs", hand: "Les timides chantent aussi", text: "Chaque soir, les chants arméniens autour du feu. C'est souvent là que les plus réservés se lâchent enfin.", photo: "./assets/photos/2026/py26-24", alt: "Un jeune joue de la guitare devant le feu de camp" },
        { day: "Le récit", hand: "2 mots, 7 jours, 130 visages", text: "Une participante raconte sa semaine dans le journal Haïastan.", photo: "./assets/photos/archives/2026_c", alt: "Une jeune fille de dos devant un grand feu de camp", url: "https://haiastan.org/2-mots-7-jours-130-visages-mille-emotions/" }
      ],
      end: { title: "La suite du voyage", text: "Le récit complet, la galerie et les vidéos du camp 2026.", href: "./ete-2026.html", label: "Lire le récit de l'été" }
    },
    // Cartes postales : ce que les bénévoles en rapportent (extraits courts, journal Haïastan)
    postcards: {
      title: "Ce qu'on en rapporte",
      to: "À celles et ceux qui hésitent encore",
      items: [
        { text: "Cet endroit inconnu était devenu un foyer, et ces étrangers, une famille.", author: "Datev Araboghlian", year: "2024", url: "https://haiastan.org/projet-yerguir-une-sensation-particuliere/" },
        { text: "Une expérience inoubliable qui m'a fait grandir en tant qu'Arménienne de diaspora.", author: "Une bénévole", year: "2018", url: "https://haiastan.org/le-projet-yerguir-a-travers-le-temoignage-dune-participante/" }
      ]
    },
    give: {
      title: "Pour repartir, il faut remplir la valise.",
      text: "Un camp, ce sont des repas, des transports, un hébergement, du matériel et des sorties. Tout est payé par des dons, et les animateurs donnent leurs vacances.",
      amounts: [20, 50, 100],
      note: "66 % de votre don est déductible de vos impôts. Paiement sécurisé sur HelloAsso, reçu fiscal automatique.",
      photo: "./assets/photos/2026/py26-36",
      alt: "Une jeune fille sourit sur le sentier de randonnée",
      credit: "@vartanagn"
    },
    // Tableau des départs : la suite (été 2027)
    board: {
      title: "Prochain départ",
      rows: [
        { when: "Hiver 2027", what: "Ouverture de la collecte", status: "Bientôt" },
        { when: "Printemps 2027", what: "Appel aux bénévoles", status: "Prévu" },
        { when: "Été 2027", what: "Camp · 26ᵉ édition", status: "Embarquement" }
      ],
      volunteer: { title: "Partir avec nous", text: "Tu as entre 18 et 28 ans ? Le projet est ouvert à tous, membre de l'association ou non. L'appel est publié au printemps sur Instagram." },
      donate: { title: "Faire partir le camp", text: "Sans dons, pas de bus, pas de repas, pas de camp. Chaque euro compte, et 66 % vous sont rendus en réduction d'impôt." }
    },
    partners: {
      title: "Compagnons de route 2026",
      items: ["Union de la jeunesse FRA d'Artsakh", "Fédération arménienne de rugby", "Journal Haïastan"]
    },
    sections: {
      title: "Le Nor Seround près de chez vous",
      cities: ["Paris", "Issy-les-Moulineaux", "Alfortville", "Lyon", "Valence", "Marseille"]
    }
  },

  // ==========================================================================
  // LE PROJET
  // ==========================================================================
  about: {
    eyebrow: "Notre histoire",
    title: "Une idée simple : y aller.",
    lead: "Le Projet Yerguir est né en 2001 au sein de la FRA Nor Seround, une association de jeunes Arméniens de France. L'idée : ne pas seulement parler de l'Arménie de loin, mais y aller, et être là pour sa jeunesse.",
    paragraphs: [
      "Au début, on a rénové et équipé des centres de jeunesse en Artsakh : le premier à Stepanakert en 2001, puis à Bertzor, Mardouni et Chouchi. Depuis 2013, le projet prend la forme de camps d'été, les « djambars », animés par des bénévoles venus de France, de Belgique et des Pays-Bas.",
      "Depuis 2023, les enfants d'Artsakh vivent en Arménie. Alors on les retrouve là-bas, chaque été, pour une semaine de sport, de jeux, d'ateliers, de randonnées, de chants et de danses. Une semaine pour souffler, se retrouver entre eux et garder vivante la culture de l'Artsakh."
    ],
    collage: [
      { photo: "./assets/photos/2026/py26-18", alt: "Photo de groupe devant le monastère", hand: "Tous ensemble" },
      { photo: "./assets/photos/2026/py26-12", alt: "Deux adolescents du camp, assis côte à côte dans l'herbe", hand: "Amis pour la semaine" },
      { photo: "./assets/photos/2026/py26-53", alt: "Un jeune tient un ballon de rugby", hand: "Premier essai" }
    ],
    values: [
      { color: "red", title: "Être là", text: "Pas d'aide à distance : on part sur place, on vit avec les enfants, on mange avec eux." },
      { color: "orange", title: "Transmettre", text: "Chants, danses, histoire, monastères : la culture arménienne se vit, elle ne s'apprend pas dans un livre." },
      { color: "blue", title: "Durer", text: "25 ans d'éditions, des liens qui restent d'une année à l'autre, et des enfants qui reviennent." }
    ]
  },

  map: {
    eyebrow: "Sur le terrain",
    title: "25 ans, 12 lieux.",
    intro: "Les villes et villages où le Projet Yerguir a rénové des centres de jeunesse ou organisé ses camps depuis 2001. La carte se remplit année après année."
  },

  // ==========================================================================
  // ÉTÉ 2026
  // ==========================================================================
  edition2026: {
    eyebrow: "Été 2026 · 25ᵉ édition",
    title: "7 jours, 130 visages.",
    intro: "En août 2026, on a passé sept jours en Arménie avec 130 enfants et adolescents réfugiés d'Artsakh, aux côtés de l'Union de la jeunesse FRA d'Artsakh. Voici comment ça s'est passé.",
    stats: [
      { value: 7, suffix: " jours", label: "de camp" },
      { value: 130, suffix: "", label: "enfants et ados" },
      { value: 110, suffix: "", label: "initiés au rugby" },
      { value: 25, suffix: " ans", label: "que ça dure" }
    ],
    moments: [
      { tag: "Le premier jour", hand: "On fait connaissance", title: "Des inconnus qui deviennent une équipe", text: "Les enfants sont répartis en groupes, chacun avec ses animateurs. Les premières heures, tout le monde s'observe. Le soir, on s'appelle déjà « enger », camarade.", photo: "./assets/photos/2026/py26-13", alt: "Jeux en groupe dans un parc, au pied de la montagne" },
      { tag: "Patrimoine", hand: "Goshavank", title: "Le monastère de Goshavank", text: "Visite du monastère et de ses khatchkars, ces croix de pierre sculptées. Pour beaucoup d'enfants, c'était la première fois.", photo: "./assets/photos/2026/py26-22", alt: "Le groupe du camp devant le monastère de Goshavank" },
      { tag: "Sport", hand: "Allez, on plaque !", title: "Le rugby, pour la première fois", text: "La Fédération arménienne de rugby est venue initier 110 enfants. Plaquages, courses, fous rires : un des moments préférés de la semaine.", photo: "./assets/photos/2026/py26-47", alt: "Un éducateur de la fédération arménienne de rugby encourage les enfants" },
      { tag: "Jour 4", hand: "Encore un effort", title: "Randonnée vers Tejharuyk", text: "Une longue marche jusqu'au monastère de Tejharuyk, au bord de la rivière puis à travers champs et forêts. Fatigués, mais fiers d'être arrivés.", photo: "./assets/photos/2026/py26-34", alt: "Les enfants marchent main dans la main au bord d'une rivière" },
      { tag: "Les soirs", hand: "Autour du feu", title: "Guitare et chants", text: "Chaque soir, les chants arméniens résonnent autour du feu. C'est souvent là que les plus timides se lâchent enfin.", photo: "./assets/photos/2026/py26-60", alt: "Un musicien joue de la guitare lors d'une veillée" }
    ],
    // « Merci à eux » : partenaires de l'édition 2026
    thanks: [
      { name: "Union de la jeunesse FRA d'Artsakh", role: "a organisé le camp avec nous" },
      { name: "Fédération arménienne de rugby", role: "a initié 110 enfants au rugby" },
      { name: "Journal Haïastan", role: "raconte le projet dans ses pages" },
      { name: "Vous, les donateurs", role: "sans qui rien de tout ça n'existe" }
    ],
    reels: [
      { url: "https://www.instagram.com/projetyerguir/reel/Db8D8tgN8xT/", label: "Le film du camp", photo: "./assets/photos/2026/py26-72" },
      { url: "https://www.instagram.com/projetyerguir/reel/DbyU587t5_G/", label: "Le rugby en vidéo", photo: "./assets/photos/2026/py26-49" },
      { url: "https://www.instagram.com/projetyerguir/reel/DbvuLiCNk6Y/", label: "Pourquoi Yerguir ?", photo: "./assets/photos/2026/py26-16" }
    ]
  },

  gallery: {
    eyebrow: "Galerie",
    title: "L'été 2026 en images.",
    intro: "Photos publiées par @projetyerguir et @artsakh_aem pendant le camp.",
    filters: [
      { id: "all", label: "Tout" },
      { id: "camp", label: "Vie du camp" },
      { id: "rugby", label: "Rugby" },
      { id: "nature", label: "Randonnées" },
      { id: "patrimoine", label: "Patrimoine" },
      { id: "veillees", label: "Veillées" }
    ],
    items: [
      { photo: "./assets/photos/2026/py26-22", cat: "patrimoine", alt: "Grand groupe du camp devant un monastère" },
      { photo: "./assets/photos/2026/py26-46", cat: "rugby", alt: "Un ballon de rugby « Armenia » posé dans l'herbe" },
      { photo: "./assets/photos/2026/py26-39", cat: "nature", alt: "Randonnée au milieu des vaches et des montagnes" },
      { photo: "./assets/photos/2026/py26-58", cat: "veillees", alt: "Grand feu de camp dans la nuit" },
      { photo: "./assets/photos/2026/py26-12", cat: "camp", alt: "Deux adolescents complices" },
      { photo: "./assets/photos/2026/py26-37", cat: "patrimoine", alt: "Église ancienne au milieu de la végétation" },
      { photo: "./assets/photos/2026/py26-49", cat: "rugby", alt: "Un entraîneur tape dans un ballon de rugby" },
      { photo: "./assets/photos/2026/py26-36", cat: "nature", alt: "Une jeune fille sourit sur le sentier" },
      { photo: "./assets/photos/2026/py26-65", cat: "camp", alt: "Des adolescents écoutent une présentation en plein air" },
      { photo: "./assets/photos/2026/py26-42", cat: "patrimoine", alt: "Porte de monastère sculptée d'une croix" },
      { photo: "./assets/photos/2026/py26-24", cat: "veillees", alt: "Un jeune joue de la guitare devant le feu" },
      { photo: "./assets/photos/2026/py26-47", cat: "rugby", alt: "Un éducateur « Rugby Armenia » encourage les enfants" },
      { photo: "./assets/photos/2026/py26-33", cat: "nature", alt: "Panneau de randonnée vers le monastère de Tejharuyk" },
      { photo: "./assets/photos/2026/py26-13", cat: "camp", alt: "Jeux en groupe dans un parc" },
      { photo: "./assets/photos/2026/py26-59", cat: "veillees", alt: "Bougies allumées dans une église" },
      { photo: "./assets/photos/2026/py26-31", cat: "nature", alt: "Les jeunes sur un chemin forestier" },
      { photo: "./assets/photos/2026/py26-54", cat: "rugby", alt: "Dos d'un éducateur au t-shirt « Rugby Armenia »" },
      { photo: "./assets/photos/2026/py26-15", cat: "camp", alt: "Un garçon au chapeau, assis" },
      { photo: "./assets/photos/2026/py26-57", cat: "patrimoine", alt: "Des jeunes à l'entrée d'une église" },
      { photo: "./assets/photos/2026/py26-63", cat: "camp", alt: "Un adolescent pose devant les montagnes" },
      { photo: "./assets/photos/2026/py26-44", cat: "nature", alt: "Groupe de jeunes dans la végétation" },
      { photo: "./assets/photos/2026/py26-55", cat: "rugby", alt: "Tous les enfants assis sur le terrain de rugby" },
      { photo: "./assets/photos/2026/py26-18", cat: "patrimoine", alt: "Photo de groupe devant le monastère" },
      { photo: "./assets/photos/2026/py26-67", cat: "camp", alt: "Partie de football" },
      { photo: "./assets/photos/2026/py26-40", cat: "nature", alt: "Un jeune sourit sur le sentier forestier" },
      { photo: "./assets/photos/2026/py26-16", cat: "veillees", alt: "Des animateurs réunis le soir" },
      { photo: "./assets/photos/2026/py26-72", cat: "camp", alt: "Activités sportives au pied des montagnes" },
      { photo: "./assets/photos/2026/py26-74", cat: "patrimoine", alt: "Khatchkars, croix de pierre sculptées" }
    ]
  },

  // Extraits courts, avec lien vers l'article complet (journal Haïastan)
  testimonials: [
    { quote: "Cet endroit inconnu était devenu un foyer, et ces étrangers, une famille.", author: "Datev Araboghlian, été 2024", url: "https://haiastan.org/projet-yerguir-une-sensation-particuliere/" },
    { quote: "Une expérience inoubliable qui m'a fait grandir en tant qu'Arménienne de diaspora.", author: "Une bénévole, été 2018", url: "https://haiastan.org/le-projet-yerguir-a-travers-le-temoignage-dune-participante/" }
  ],

  // ==========================================================================
  // SOUTENIR
  // ==========================================================================
  support: {
    eyebrow: "Nous aider",
    title: "Le prochain camp commence ici.",
    description: "Le Projet Yerguir ne vit que grâce aux dons. Ils paient ce dont le camp a besoin : les repas, les transports, l'hébergement, le matériel et les sorties. HelloAsso ne prend aucun frais : tout votre don va à l'association.",
    cerfaNote: "Réduction d'impôt de 66 % pour les particuliers (dans la limite de 20 % du revenu imposable) et de 60 % pour les entreprises.",
    // Montants d'impact : À VÉRIFIER avec le budget réel de l'équipe.
    tiers: [
      { amount: 20, impact: "Aide à payer les repas et les goûters d'un enfant pendant le camp." },
      { amount: 50, impact: "Équipe un groupe en matériel de sport et d'ateliers." },
      { amount: 100, impact: "Participe au transport et aux sorties : monastères, randonnées.", featured: true },
      { amount: 250, impact: "Soutient la semaine d'un groupe d'enfants." }
    ],
    ctaLabel: "Donner sur HelloAsso",
    ctaSubtext: "Paiement sécurisé · reçu fiscal automatique",
    // Ce que paie un don (liste « valise »)
    packing: ["Les repas et les goûters", "Les bus et les transports", "L'hébergement du camp", "Le matériel de sport et d'ateliers", "Les sorties : monastères, randonnées"],
    security: "Le paiement se fait sur HelloAsso, établissement de paiement agréé par l'ACPR (Banque de France). Vos coordonnées bancaires ne passent jamais par ce site."
  },

  campaign: {
    isOpen: false, // passer à true quand la collecte 2027 est ouverte
    label: "Collecte été 2027",
    goal: 15000, // À AJUSTER
    raised: 0,
    donors: 0,
    closedMessage: "La collecte pour l'été 2027 ouvrira bientôt. Vous pouvez déjà soutenir l'association sur HelloAsso.",
    lastCampaign: { label: "collecte de l'été 2026 (terminée)", url: "https://www.helloasso.com/associations/nor-seround/collectes/projet-yerguir-ete-2026" }
  },

  commitments: [
    { title: "Que des bénévoles", text: "Les animateurs donnent leurs vacances." },
    { title: "0 € de frais", text: "HelloAsso reverse tout à l'association." },
    { title: "Reçu fiscal", text: "66 % de votre don déductible." },
    { title: "On vous raconte tout", text: "Chaque camp, en photos sur Instagram." }
  ],

  otherWays: [
    { title: "Partir avec nous", text: "Tu as entre 18 et 28 ans ? Le projet est ouvert à tous, membre de l'association ou non. On en revient changé.", linkLabel: "Écrire sur Instagram", link: "https://www.instagram.com/projetyerguir/" },
    { title: "Avec votre entreprise", text: "Mécénat, matériel, partenariat : une entreprise peut aider et déduire 60 % de son don.", linkLabel: "Contacter Nor Seround", link: "https://norseround.com/" }
  ],

  share: {
    title: "Pas possible de donner ? Parlez-en autour de vous.",
    text: "Chaque été, le Projet Yerguir offre une semaine de vacances aux enfants réfugiés d'Artsakh. Jetez un œil :"
  },

  edition2027: {
    eyebrow: "La suite",
    title: "Cap sur l'été 2027.",
    summary: "L'équipe prépare déjà la 26ᵉ édition avec nos partenaires en Arménie. Le lieu, le programme et l'objectif de collecte seront annoncés sur Instagram.",
    roadmap: [
      { step: "Automne 2026", label: "Bilan de l'édition 2026" },
      { step: "Hiver 2027", label: "Annonce du lieu et ouverture de la collecte" },
      { step: "Printemps 2027", label: "Recrutement des bénévoles" },
      { step: "Été 2027", label: "Le camp" }
    ]
  },

  faq: [
    { q: "Qui organise le Projet Yerguir ?", a: "C'est le projet humanitaire de la FRA Nor Seround, une association de jeunesse arménienne en France. Il existe depuis 2001 et il est entièrement animé par des bénévoles." },
    { q: "À quoi sert mon don ?", a: "Aux besoins du camp : repas, transports, hébergement, matériel d'activités et sorties. HelloAsso ne prend aucun frais, tout revient à l'association." },
    { q: "Est-ce que j'aurai un reçu fiscal ?", a: "Oui, HelloAsso l'envoie automatiquement. Un particulier déduit 66 % de son don (dans la limite de 20 % du revenu imposable), une entreprise 60 %." },
    { q: "Qui sont les enfants ?", a: "Depuis 2023, surtout des enfants réfugiés d'Artsakh installés en Arménie. Avant, le projet accueillait aussi des enfants d'Armavir, de Kapan, d'Erevan et de plusieurs villes d'Artsakh." },
    { q: "Comment partir comme bénévole ?", a: "Le projet est ouvert aux 18-28 ans, membres ou non de l'association. L'appel à bénévoles est publié au printemps sur Instagram (@projetyerguir)." }
  ],

  // ==========================================================================
  // ARCHIVES (2026 → 2001) — catégories : ete | hiver | urgence | fondation
  // ==========================================================================
  archives: [
    {
      id: "py-2026", year: "2026", category: "ete", season: "Été · 25ᵉ édition", title: "Le camp des enfants d'Artsakh", region: "Arménie",
      photo: "./assets/photos/archives/2026_a",
      summary: "Sept jours pour 130 enfants réfugiés d'Artsakh : monastères, rugby, randonnées et veillées.",
      fullDescription: "Pour sa 25ᵉ année, le Projet Yerguir a organisé en Arménie un camp de sept jours avec l'Union de la jeunesse FRA d'Artsakh. Les enfants ont visité Goshavank, marché jusqu'au monastère de Tejharuyk, découvert le rugby et partagé ateliers, présentations et veillées.",
      highlights: ["Visite du monastère de Goshavank", "Initiation au rugby (110 enfants)", "Randonnée vers Tejharuyk", "Chants et feux de camp"],
      impact: "130 enfants accueillis pendant 7 jours",
      source: "https://haiastan.org/2-mots-7-jours-130-visages-mille-emotions/"
    },
    {
      id: "py-2025-hiver", year: "2025", category: "hiver", season: "Hiver", title: "L'action d'hiver", region: "Arménie (À VÉRIFIER)",
      photo: "",
      summary: "Le projet ne s'arrête pas à l'été : une action d'hiver auprès des enfants et des familles.",
      fullDescription: "Le Projet Yerguir mène aussi des actions en hiver (voir la story « 2025 ❄️ » sur Instagram). Détails à compléter par l'équipe.",
      highlights: ["Rencontres avec les familles réfugiées (À VÉRIFIER)"],
      impact: "Bilan à venir"
    },
    {
      id: "py-2024-ete", year: "2024", category: "ete", season: "Été", title: "Une semaine face à l'Ararat", region: "Arménie · Byurakan",
      photo: "./assets/photos/archives/2024",
      summary: "Environ deux cents enfants, des groupes de trente, et le mont Ararat à l'horizon.",
      fullDescription: "En 2024, les bénévoles ont animé une semaine de camp avec environ deux cents enfants, répartis en groupes d'une trentaine. Le matin, le réveil se faisait en musique arménienne et le sport face au mont Ararat.",
      highlights: ["Environ 200 enfants", "Sport, jeux, chants et danses"],
      impact: "« Cet endroit inconnu était devenu un foyer »",
      source: "https://haiastan.org/projet-yerguir-une-sensation-particuliere/"
    },
    {
      id: "py-2023", year: "2023", category: "urgence", season: "Été & hiver", title: "L'année du déracinement", region: "Arménie",
      photo: "",
      summary: "Après septembre 2023, le projet se tourne vers les enfants réfugiés d'Artsakh.",
      fullDescription: "L'année 2023 a compté une édition d'été et une action d'hiver (stories « 2023 ☀️ » et « 2023 ❄️ » sur Instagram). Après le déplacement de septembre, le projet s'est tourné vers les enfants réfugiés d'Artsakh en Arménie. Détails à compléter par l'équipe.",
      highlights: ["Camp d'été", "Action d'hiver auprès des familles réfugiées"],
      impact: "Une mission recentrée sur les enfants d'Artsakh"
    },
    {
      id: "py-2022", year: "2022", category: "ete", season: "Été & hiver", title: "Reprise des camps", region: "Arménie & Artsakh",
      photo: "",
      summary: "Une édition d'été et une action d'hiver.",
      fullDescription: "Le Projet Yerguir a mené une édition d'été et une action d'hiver en 2022 (stories « 2022 ☀️ » et « 2022 ❄️ » sur Instagram). Détails à compléter par l'équipe.",
      highlights: ["Camp d'été", "Action d'hiver"],
      impact: "Plus de 20 ans sur le terrain"
    },
    {
      id: "py-2021", year: "2021", category: "urgence", season: "Après la guerre", title: "Quatre camps au lieu de deux", region: "Nor Nork, Kapan, Stepanakert, Askeran",
      photo: "./assets/photos/archives/2021_a",
      summary: "Après la guerre de 2020, quatre djambars du 2 au 13 août.",
      fullDescription: "Face aux besoins nés de la guerre de 2020, la FRA Nor Seround a organisé quatre camps au lieu de deux : à Nor Nork (Erevan) et Kapan en Arménie, à Stepanakert et Askeran en Artsakh. Une vingtaine de jeunes sont partis de France pour les animer.",
      highlights: ["4 camps", "Une vingtaine de bénévoles", "Trois animateurs pour une trentaine d'enfants"],
      impact: "Deux fois plus de camps, l'année où il en fallait le plus",
      source: "https://haiastan.org/projet-yerguir-2021-en-artsakh-jai-vu-la-vie/"
    },
    {
      id: "py-2020", year: "2020", category: "urgence", season: "Covid-19", title: "Annulé, mais pas oublié", region: "Arménie",
      photo: "./assets/photos/archives/2020",
      summary: "Le camp est annulé ; l'argent déjà collecté part aider des familles en Arménie.",
      fullDescription: "La pandémie a obligé à annuler l'édition 2020. Les 620 € déjà collectés ont été reversés à l'Union de la jeunesse d'Arménie (HEM) pour distribuer vivres et matériel médical, pour une contribution totale de 1 000 €.",
      highlights: ["1 000 € reversés pour aider des familles"],
      impact: "Les dons ont quand même servi",
      source: "https://haiastan.org/communique-de-la-fra-nor-seround-projet-yerguir-2020-annule/"
    },
    {
      id: "py-2018", year: "2018", category: "ete", season: "Été · 2 camps", title: "Armavir & Mardouni", region: "Armavir · Mardouni",
      photo: "./assets/photos/archives/2018_a",
      summary: "Près de 120 enfants à Armavir et 1 200 repas servis en dix jours.",
      fullDescription: "Deux camps : à Mardouni (Artsakh) du 30 juillet au 10 août, et à Armavir (Arménie) du 6 au 17 août. Pour la première fois, le projet s'ouvrait aux bénévoles non membres de l'association. À Armavir, près de 120 enfants de 6 à 17 ans ont eu chaque midi un repas équilibré.",
      highlights: ["Près de 120 enfants à Armavir", "1 200 repas en 10 jours", "Spectacle de fin de camp devant les parents"],
      impact: "1 200 repas servis",
      source: "https://haiastan.org/le-projet-yerguir-a-travers-le-temoignage-dune-participante/"
    },
    {
      id: "py-2016", year: "2016", category: "ete", season: "Été", title: "Stepanakert, école n° 5", region: "Artsakh · Stepanakert",
      photo: "./assets/photos/archives/2016",
      summary: "Plus de 150 enfants, quelques mois après la guerre d'avril 2016.",
      fullDescription: "Une dizaine de membres du Nor Seround ont animé le centre de loisirs de l'école n° 5 de Stepanakert, du 8 au 19 août : jeux, sport, danses, chants, théâtre et exposés sur la citoyenneté ou les premiers secours.",
      highlights: ["Plus de 150 enfants", "Jeux, sport, théâtre, chants"],
      impact: "Plus de 150 enfants",
      source: "https://haiastan.org/projet-yerguir-2016-la-jeunesse-plus-que-jamais-au-coeur-des-preoccupations/"
    },
    {
      id: "py-2015", year: "2015", category: "ete", season: "Été", title: "Troisième été à Stepanakert", region: "Artsakh · Stepanakert",
      photo: "",
      summary: "Plus de 150 enfants, avec des bénévoles venus des Pays-Bas.",
      fullDescription: "À partir du 3 août 2015, pour la troisième année de suite, le centre de loisirs s'est tenu à Stepanakert, avec des camarades des Pays-Bas.",
      highlights: ["Plus de 150 enfants"],
      impact: "Plus de 150 enfants",
      source: "https://norseround.com/314/"
    },
    {
      id: "py-2013", year: "2013", category: "ete", season: "Premier djambar", title: "Le premier camp d'été", region: "Artsakh · Stepanakert & Martakert",
      photo: "",
      summary: "Plus de 200 enfants au premier centre de loisirs, et un centre de jeunesse rénové à Martakert.",
      fullDescription: "Du 5 au 16 août 2013, une dizaine de membres du Nor Seround ont créé un centre de loisirs dans l'école n° 2 de Stepanakert. La même année, un cinquième centre de jeunesse était rénové à Martakert.",
      highlights: ["Plus de 200 enfants", "Centre de jeunesse rénové à Martakert"],
      impact: "Le début des camps d'été",
      source: "https://norseround.com/humanitaire/"
    },
    {
      id: "py-2009", year: "2009", category: "fondation", season: "Rénovations", title: "Quatre centres de jeunesse", region: "Bertzor, Mardouni, Chouchi, Stepanakert",
      photo: "",
      summary: "Des lieux rien qu'à eux pour les jeunes d'Artsakh.",
      fullDescription: "Pour lutter contre l'exode des jeunes, le Nor Seround a rénové et équipé quatre centres de jeunesse à Bertzor, Mardouni, Chouchi et Stepanakert.",
      highlights: ["4 centres rénovés et équipés"],
      impact: "Des lieux de vie pour la jeunesse",
      source: "https://norseround.com/humanitaire/"
    },
    {
      id: "py-2001", year: "2001", category: "fondation", season: "Le début", title: "Tout commence à Stepanakert", region: "Artsakh · Stepanakert",
      photo: "",
      summary: "Ouverture du premier centre de jeunesse équipé d'Internet.",
      fullDescription: "En 2001, la FRA Nor Seround décide d'agir directement en Artsakh. Premier geste : un centre de jeunesse équipé d'Internet à Stepanakert. Le début de 25 ans d'engagement.",
      highlights: ["Premier centre de jeunesse"],
      impact: "Le point de départ",
      source: "https://haiastan.org/projet-yerguir-2016-la-jeunesse-plus-que-jamais-au-coeur-des-preoccupations/"
    }
  ],

  footer: {
    legalNote: "Le Projet Yerguir est le projet humanitaire de la FRA Nor Seround, association loi 1901 (17 rue Bleue, 75009 Paris). Les dons collectés via HelloAsso financent les actions sur le terrain. Photos : @projetyerguir, @artsakh_aem, journal Haïastan."
  }
};
