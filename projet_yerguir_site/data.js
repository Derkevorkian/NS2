/**
 * ============================================================================
 * PROJET YERGUIR — FICHIER CENTRAL DE CONTENU (data.js)
 * ============================================================================
 * Modifiez uniquement ce fichier pour mettre à jour :
 *  - Les liens officiels (HelloAsso, Instagram, sites partenaires)
 *  - Les textes de présentation et chiffres clés
 *  - Les posts Instagram à intégrer (instagram.embedPosts)
 *  - La description officielle du Projet Yerguir 2027 (edition2027)
 *  - L'historique complet dans `archives` (2025 -> 2001)
 *
 * VRAIES PHOTOS DE TERRAIN :
 *  Déposez vos photos dans le dossier `assets/photos/` avec le nom exact
 *  indiqué dans `photoBase` (formats .jpg, .jpeg, .png ou .webp acceptés).
 *  Elles remplaceront automatiquement les placeholders au chargement !
 * ============================================================================
 */

window.PROJET_YERGUIR_DATA = {
  meta: {
    // Palette de couleurs du site : "seround" (blanc, rouge + orange du logo,
    // anthracite doux), "rouge" (tout rouge), "orange" (tout orange),
    // "graphite" (noir & blanc adouci),
    // "sable" (crème, carmin, ocre), "armenie" (ivoire, bleu nuit, rouge,
    // abricot) ou "tuf" (rose tuf, grenade, olive).
    theme: "orange",
    // Disposition du motif blanc du drapeau de l'Artsakh dans la section dons :
    // "ornement" (petit motif devant le surtitre), "filigrane" (grand motif très pâle)
    // ou "voile" (idem, plus visible). Comparer avec ?artsakh=filigrane, etc.
    artsakh: "voile",
    siteName: "Projet Yerguir",
    shortName: "PY",
    organization: "FRA Nor Seround",
    armenianName: "Երկիր Ծրագիր",
    tagline:
      "Programme humanitaire et de solidarité en Arménie : camps de jeunesse, aide aux familles et reconstruction sur le terrain depuis 2001."
  },

  links: {
    // REMPLACEZ "#helloasso" PAR VOTRE LIEN HELLOASSO EXACT
    // Exemple : "https://www.helloasso.com/associations/nor-seround/collectes/projet-yerguir"
    helloAsso: "#helloasso",
    instagramProjetYerguir: "https://www.instagram.com/projetyerguir/",
    instagramNorSeround: "https://www.instagram.com/franorseround/",
    norSeroundSite: "https://norseround.com/",
    haiastanMedia: "https://haiastan.org/",
    contactEmail: "contact@norseround.com"
  },

  assets: {
    // Identité principale Projet Yerguir (utilisée dans Header, Hero, Présentation, Footer)
    logoPrimary: "./assets/badge-yerguir-240.jpg",
    // Emblème discret de l'organisation porteuse (Footer)
    logoOrganization: "./assets/logo-nor-seround.png",
    // Photo du Hero : le mont Ararat (choix d'Ari, pas de photo d'enfants ici).
    heroBg: "./assets/hero-ararat.jpg",
    heroFallback: "./assets/hero-ararat.jpg",
    heroAlt: "Le mont Ararat sous un ciel lumineux",
    // Crédit photo affiché discrètement en bas du Hero (obligatoire pour une
    // photo sous licence libre, ex. Wikimedia Commons). Laissez "" pour masquer.
    heroCredit: "",
    // Emplacements glisser-déposer (ajoutez mission.jpg et py-2027.jpg dans assets/photos/)
    missionPhotoBase: "./assets/photos/mission",
    teaser2027PhotoBase: "./assets/photos/py-2027"
  },

  // ==========================================================================
  // INSTAGRAM : INTÉGRATION OFFICIELLE DE POSTS (OPTIONNEL)
  // Collez ici 1 à 3 URLs de publications ou Reels Instagram publics, ex :
  // "https://www.instagram.com/p/XXXXXXXXXXX/"
  // Si le tableau reste vide [], un bandeau éditorial renvoie vers Instagram.
  // ATTENTION : intégrer des posts charge Instagram (Meta), qui dépose des
  // cookies. Il faudrait alors ajouter un bandeau de consentement et mettre à
  // jour cookies.html et confidentialite.html.
  // ==========================================================================
  instagram: {
    handle: "@projetyerguir",
    profileUrl: "https://www.instagram.com/projetyerguir/",
    caption:
      "Retrouvez les reportages photo, les coulisses des Jampars et les campagnes solidaires directement sur notre compte Instagram.",
    embedPosts: []
  },

  hero: {
    eyebrow: "PROGRAMME HUMANITAIRE · DEPUIS 2001",
    title: "Projet Yerguir",
    armenianSubtitle: "Երկիր Ծրագիր",
    subtitle:
      "Un engagement concret au cœur de l'Arménie : colonies de vacances pour les enfants, aide hivernale aux familles et lien vivant entre diaspora et jeunesse locale.",
    primaryCta: "Découvrir le projet",
    secondaryCta: "Faire un don",
    metadataStrip: [
      { label: "Création", value: "2001" },
      { label: "Terrain", value: "Arménie & Régions frontalières" },
      { label: "Actions", value: "Jampars d'été & Solidarité d'hiver" },
      { label: "Avec le soutien de", value: "FRA Nor Seround" }
    ]
  },

  about: {
    eyebrow: "01 · LE PROJET",
    title: "Agir au plus près de la terre et de sa jeunesse.",
    lead:
      "« Yerguir » signifie littéralement « Pays » en arménien. Lancé en 2001, le Projet Yerguir incarne un pont humain et solidaire entre les bénévoles de France et les enfants d'Arménie.",
    paragraphs: [
      "Né d'une volonté d'engagement direct sur le terrain, le Projet Yerguir a d'abord œuvré pendant deux décennies à la rénovation de maisons de la jeunesse et à l'organisation de colonies de vacances (Jampars) en Artsakh et dans les régions arméniennes.",
      "Face aux bouleversements récents et aux déplacements de populations, notre mission s'est renforcée : offrir aux enfants réfugiés d'Artsakh, aux enfants des régions frontalières et aux familles touchées par la guerre des espaces de répit, d'éducation, de culture et de fraternité.",
      "Chaque été et chaque hiver, des équipes de jeunes bénévoles formés en diaspora rejoignent le terrain avec le soutien de la FRA Nor Seround pour encadrer des séjours, distribuer du matériel essentiel et maintenir un lien indéfectible avec la nouvelle génération."
    ],
    quote: {
      text: "Ne pas seulement parler de l'Arménie à distance, mais y aller, écouter, construire et partager avec sa jeunesse.",
      author: "Charte de terrain — Projet Yerguir"
    },
    pillars: [
      {
        index: "01",
        tag: "FRATERNITÉ",
        title: "Solidarité directe",
        description:
          "Chaque euro collecté finance directement les séjours, les repas, le matériel éducatif et les actions hivernales sur le terrain, sans intermédiaire superflu."
      },
      {
        index: "02",
        tag: "TRANSMISSION",
        title: "Jeunesse & Jampars",
        description:
          "Encadrés par des animateurs bénévoles, les camps d'été mêlent sport, ateliers artistiques, chants, découvertes et reconstruction par le collectif."
      },
      {
        index: "03",
        tag: "TERRAIN",
        title: "Action concrète",
        description:
          "Des colonies estivales à Byurakan aux tournées solidaires d'hiver dans le Tavush, le Syunik ou le Gegharkunik, le projet s'adapte aux besoins réels des communautés."
      }
    ],
    stats: [
      { value: "2001", label: "Année de lancement du programme" },
      { value: "100 €", label: "Pour prendre en charge 5 enfants au Jampar" },
      { value: "66 %", label: "Déduction fiscale via reçu Cerfa" },
      { value: "100 %", label: "Encadrement associatif & bénévole" }
    ]
  },

  support: {
    eyebrow: "02 · SOUTENIR",
    title: "Votre don transforme une promesse en séjour concret.",
    description:
      "Le Projet Yerguir repose intégralement sur la générosité de nos donateurs, des familles et des partenaires associatifs. Grâce à une plateforme de paiement sécurisée, sans frais pour l'association, chaque contribution finance directement les activités, les repas, les transports et le matériel pour les enfants.",
    cerfaNote:
      "Grâce au cadre associatif d'intérêt général, vos dons ouvrent droit à une réduction d'impôt de 66 %, dans la limite de 20 % du revenu imposable. Un reçu fiscal vous est envoyé automatiquement après votre don.",
    // ------------------------------------------------------------------------
    // SIMULATEUR DE DON
    // presets : cartes cliquables. defaultAmount : montant sélectionné au départ.
    // taxRate : taux de réduction d'impôt (0.66 = 66 %).
    // childCost : coût d'une journée complète pour 1 enfant au Jampar, sert au
    // calcul de l'impact pour un montant libre.
    // ------------------------------------------------------------------------
    simulator: {
      taxRate: 0.66,
      defaultAmount: 50,
      childCost: 20,
      maxAmount: 1000000,
      smallImpact:
        "Contribue aux goûters, au matériel des ateliers et aux sorties des enfants au Jampar.",
      presets: [
        {
          amount: 20,
          impact: "Finance une journée complète d'activités, de repas et de goûters pour 1 enfant au Jampar.",
          children: 1
        },
        {
          amount: 50,
          impact: "Équipe un groupe d'atelier en fournitures scolaires, sportives et créatives pour toute la semaine.",
          children: 2
        },
        {
          amount: 100,
          impact: "Assure la prise en charge complète de 5 enfants (repas, sorties pédagogiques et encadrement).",
          children: 5,
          featured: true,
          badge: "Conseillé"
        }
      ]
    },
    ctaLabel: "Faire un don",
    ctaSubtext: "Paiement 100 % sécurisé · Reçu fiscal automatique"
  },

  // ==========================================================================
  // SECTION ÉVOLUTIVE : PROJET YERGUIR 2027
  // ==========================================================================
  edition2027: {
    badge: "À VENIR · ÉDITION 2027",
    eyebrow: "03 · HORIZON 2027",
    title: "Projet Yerguir 2027",
    subtitle: "En cours de préparation — Cap sur la prochaine mission en Arménie.",
    summary:
      "Cet espace est réservé à la présentation officielle du Projet Yerguir 2027. L'équipe de coordination finalise actuellement l'identification des besoins sur le terrain avec nos relais locaux en Arménie afin de définir le lieu d'accueil, le programme pédagogique et l'objectif de collecte.",
    detailsPlaceholder:
      "Bientôt disponible : vous retrouverez ici le descriptif complet de l'édition 2027, la région d'intervention retenue, le nombre d'enfants accueillis ainsi que l'appel à candidatures pour les jeunes bénévoles souhaitant rejoindre l'équipe d'encadrement.",
    statusLabel: "Phase actuelle",
    statusValue: "Cadrage terrain & mobilisation des partenaires",
    highlights: [
      { label: "Période prévisionnelle", value: "Été 2027 (à confirmer)" },
      { label: "Territoire ciblé", value: "Arménie — Région en cours de sélection" },
      { label: "Bénéficiaires", value: "Enfants & jeunesse locale / déplacée" },
      { label: "Ouverture des dons", value: "Campagne de dons 2027 à venir" }
    ],
    // Bouton « Devenir bénévole » : ouvre un e-mail vers links.contactEmail
    // avec l'objet ci-dessous. Laissez label à "" pour masquer le bouton.
    volunteer: {
      text: "Vous voulez encadrer les enfants en Arménie à l'été 2027 ? Faites-vous connaître dès maintenant.",
      label: "Devenir bénévole",
      subject: "Candidature Bénévole PY 2027"
    },
    roadmap: [
      { step: "T4 2026", label: "Bilan des actions 2026 & évaluation des besoins locaux" },
      { step: "T1 2027", label: "Annonce officielle de la région & ouverture de la collecte" },
      { step: "Printemps 2027", label: "Recrutement et formation des animateurs bénévoles" },
      { step: "Été 2027", label: "Déploiement sur le terrain — Édition PY 2027" }
    ]
  },

  // ==========================================================================
  // ARCHIVES : CONTINUITÉ DU PROJET YERGUIR (2025 → 2001)
  // Catégories : "ete" | "hiver" | "rehabilitation"
  // Périodes : "recent" (2022+) | "historique" (avant 2022)
  // key: true → année clé, mise en valeur dans la frise (carte plus grande)
  // ==========================================================================
  archives: [
    {
      id: "py-2025-hiver",
      key: true,
      year: "2025",
      period: "recent",
      season: "Hiver · Solidarité",
      category: "hiver",
      title: "Tournée solidaire d'hiver",
      region: "Tavush, Gegharkunik & Kotayk",
      photoBase: "./assets/photos/py-2025",
      summary:
        "À l'approche des fêtes de fin d'année, les volontaires ont sillonné plusieurs régions d'Arménie pour aller à la rencontre des enfants de martyrs et des familles déplacées.",
      fullDescription:
        "Fidèle à son engagement hivernal, l'édition Hiver 2025 du Projet Yerguir a permis de distribuer des centaines de cadeaux, des vêtements chauds et du matériel scolaire dans les villages frontaliers et les centres d'accueil. Au-delà de l'aide matérielle, ces rencontres ont offert des moments festifs, des spectacles et un soutien moral précieux aux familles.",
      highlights: [
        "Distribution de cadeaux et fournitures dans plusieurs régions frontalières",
        "Rencontres directes avec les familles déplacées d'Artsakh",
        "Ateliers festifs et goûters dans les écoles locales"
      ],
      impact: "Plus de 250 enfants rencontrés durant la tournée hivernale"
    },
    {
      id: "py-2024-ete",
      year: "2024",
      period: "recent",
      season: "Été · Jampar",
      category: "ete",
      title: "Camp d'été à Byurakan",
      region: "Aragatsotn · Byurakan",
      photoBase: "./assets/photos/py-2024",
      summary:
        "Trois semaines d'immersion, de jeux, d'ateliers culturels et de sorties éducatives dans les hauteurs de Byurakan pour des dizaines d'enfants réfugiés d'Artsakh.",
      fullDescription:
        "Dans le cadre verdoyant de Byurakan, une équipe d'animateurs bénévoles venus de France, de Belgique et des Pays-Bas a animé un Jampar complet pour permettre aux enfants déracinés de retrouver l'insouciance de l'été. Chants, olympiades sportives, arts plastiques, excursions historiques et veillées ont rythmé ce séjour.",
      highlights: [
        "Encadrement quotidien par des jeunes bénévoles de la diaspora",
        "Prise en charge totale : hébergement, repas, sorties et matériel",
        "Ateliers d'expression artistique et soutien par le jeu collectif"
      ],
      impact: "Des dizaines d'enfants accompagnés tout au long du mois de juillet"
    },
    {
      id: "py-2023-solidarite",
      key: true,
      year: "2023",
      period: "recent",
      season: "Hiver · Urgence & Soutien",
      category: "rehabilitation",
      title: "Mobilisation d'urgence & Noël solidaire",
      region: "Syunik & Lori",
      photoBase: "./assets/photos/py-2023",
      summary:
        "Suite au déracinement massif de septembre 2023, le Projet Yerguir a réorienté ses actions vers l'accueil d'urgence, l'équipement d'espaces jeunesse et le soutien hivernal.",
      fullDescription:
        "En réponse à la crise humanitaire de l'automne 2023, le Projet Yerguir a déployé une mobilisation exceptionnelle. Les fonds collectés en ligne et lors d'événements caritatifs en France ont permis d'équiper des espaces d'accueil périscolaires, d'organiser des ateliers créatifs pour les enfants arrivant en Arménie et de maintenir les visites solidaires.",
      highlights: [
        "Réorientation rapide des ressources vers l'accueil des familles déplacées",
        "Équipement de salles d'activités et dons de matériel éducatif",
        "Coordination avec les partenaires associatifs locaux et de diaspora"
      ],
      impact: "Mobilisation citoyenne record entre la France et l'Arménie"
    },
    {
      id: "py-2022-patrimoine",
      year: "2022",
      period: "recent",
      season: "Été · Jampars & Jeunesse",
      category: "ete",
      title: "Dans la continuité de 20 ans d'action",
      region: "Artsakh & Arménie",
      photoBase: "./assets/photos/py-2022",
      summary:
        "Renforcement des liens avec les structures jeunesse et reprise pleine des camps estivaux après les crises sanitaires et sécuritaires.",
      fullDescription:
        "Dans le sillage des actions historiques menées depuis 2001, l'édition 2022 a remis la jeunesse au cœur de l'été : activités sportives, sensibilisation culturelle, réfection de matériel collectif et construction de souvenirs communs entre jeunes Arméniens et volontaires venus de France.",
      highlights: [
        "Continuité directe du programme fondé en 2001",
        "Échanges culturels entre jeunesse locale et diaspora",
        "Soutien logistique et matériel aux structures jeunesse partenaires"
      ],
      impact: "Plus de 20 ans d'engagement ininterrompu sur le terrain"
    },
    {
      id: "py-2021-relance",
      year: "2021",
      period: "historique",
      isPlaceholder: true,
      season: "Été & Soutien · Post-conflit",
      category: "rehabilitation",
      title: "Relance solidaire & soutien aux familles",
      region: "Arménie & Artsakh (à préciser)",
      photoBase: "./assets/photos/py-2021",
      summary:
        "[À compléter] Édition charnière marquée par le soutien moral et matériel aux jeunes et aux familles touchées au lendemain de la guerre de 2020.",
      fullDescription:
        "[Placeholder à compléter dans data.js] Décrivez ici les actions menées en 2021 : régions visitées, colonies ou distributions organisées, partenaires sur place et nombre de bénéficiaires.",
      highlights: [
        "[À compléter] Lieux d'intervention et activités principales",
        "[À compléter] Équipe de volontaires mobilisée sur le terrain",
        "[À compléter] Soutien matériel ou éducatif apporté aux enfants"
      ],
      impact: "[À compléter : chiffre clé ou bilan de l'édition 2021]"
    },
    {
      id: "py-2019-ete",
      year: "2019",
      period: "historique",
      isPlaceholder: true,
      season: "Été · Jampar",
      category: "ete",
      title: "Camp d'été & vie des centres jeunesse",
      region: "Artsakh · Stepanakert / Chouchi / Martakert (à préciser)",
      photoBase: "./assets/photos/py-2019",
      summary:
        "[À compléter] Retour sur les camps estivaux et ateliers culturels organisés avec la jeunesse locale avant la période COVID.",
      fullDescription:
        "[Placeholder à compléter dans data.js] Renseignez ici les détails de l'édition 2019 (et/ou 2020) : villes d'accueil, programme des activités sportives et culturelles, témoignages des volontaires.",
      highlights: [
        "[À compléter] Villes et maisons de la jeunesse concernées",
        "[À compléter] Programme des activités estivales",
        "[À compléter] Temps forts avec les enfants"
      ],
      impact: "[À compléter : nombre d'enfants accueillis en 2019]"
    },
    {
      id: "py-2016-2018",
      year: "2016 – 2018",
      period: "historique",
      isPlaceholder: true,
      season: "Été & Réhabilitation",
      category: "ete",
      title: "Chantiers solidaires & Jampars en Artsakh",
      region: "Artsakh (à préciser)",
      photoBase: "./assets/photos/py-2016-2018",
      summary:
        "[À compléter] Trois années de présence continue auprès des jeunes en Artsakh : camps de vacances, équipements et lien fraternel renforcé après avril 2016.",
      fullDescription:
        "[Placeholder à compléter dans data.js] Détaillez les éditions 2016, 2017 et 2018 : rénovation d'espaces, camps d'été, actions auprès des villages et mobilisation des bénévoles.",
      highlights: [
        "[À compléter] Réalisations matérielles et rénovations (2016–2018)",
        "[À compléter] Organisation des camps d'été annuels",
        "[À compléter] Partenariats locaux"
      ],
      impact: "[À compléter : bilan global 2016–2018]"
    },
    {
      id: "py-2013-2015",
      year: "2013 – 2015",
      period: "historique",
      isPlaceholder: true,
      season: "Été · Développement local",
      category: "rehabilitation",
      title: "Rénovations & activités socio-éducatives",
      region: "Artsakh & Arménie (à préciser)",
      photoBase: "./assets/photos/py-2013-2015",
      summary:
        "[À compléter] Pérennisation des maisons de la jeunesse, équipement de salles d'activités et encadrement estival des enfants.",
      fullDescription:
        "[Placeholder à compléter dans data.js] Ajoutez ici les faits marquants des campagnes 2013 à 2015 (travaux, colonies, échanges culturels).",
      highlights: [
        "[À compléter] Infrastructures rénovées ou équipées",
        "[À compléter] Camps et ateliers jeunesse",
        "[À compléter] Équipe et régions visitées"
      ],
      impact: "[À compléter : bilan des éditions 2013–2015]"
    },
    {
      id: "py-2009-2012",
      year: "2009 – 2012",
      period: "historique",
      isPlaceholder: true,
      season: "Été & Maisons de la jeunesse",
      category: "rehabilitation",
      title: "Structuration des maisons de la jeunesse",
      region: "Artsakh (Stepanakert, Martakert, Chouchi...)",
      photoBase: "./assets/photos/py-2009-2012",
      summary:
        "[À compléter] Développement de lieux de vie, de culture et de loisirs pour lutter contre l'exode des jeunes et dynamiser la vie locale.",
      fullDescription:
        "[Placeholder à compléter dans data.js] Renseignez ici les chantiers de 2009 à 2012 : ouverture ou réfection de maisons de la jeunesse, bibliothèques, terrains de sport et séjours d'été.",
      highlights: [
        "[À compléter] Chantiers menés entre 2009 et 2012",
        "[À compléter] Activités régulières pour la jeunesse",
        "[À compléter] Premiers échanges pérennes France–Artsakh"
      ],
      impact: "[À compléter : réalisations marquantes 2009–2012]"
    },
    {
      id: "py-2001-2008",
      key: true,
      year: "2001 – 2008",
      period: "historique",
      isPlaceholder: true,
      season: "Origines · Fondation",
      category: "rehabilitation",
      title: "Les origines du Projet Yerguir (Fondation 2001)",
      region: "Artsakh & Arménie",
      photoBase: "./assets/photos/py-2001-2008",
      summary:
        "[À compléter] Création du Projet Yerguir en 2001 : les premiers volontaires sur le terrain pour reconstruire, animer et tisser un lien durable avec la jeunesse.",
      fullDescription:
        "[Placeholder à compléter dans data.js] Racontez ici la genèse du Projet Yerguir dès 2001, les premiers chantiers fondateurs, les premières colonies de vacances et l'esprit pionnier qui anime encore le projet aujourd'hui.",
      highlights: [
        "Lancement du programme humanitaire Projet Yerguir en 2001",
        "[À compléter] Premières réhabilitations et colonies fondatrices",
        "[À compléter] Transmission entre générations de volontaires"
      ],
      impact: "Point de départ de plus de 25 ans d'engagement continu"
    }
  ],

  // ==========================================================================
  // GALERIE PHOTO (photos du Drive Projet Yerguir). Ajoutez une ligne par photo.
  // ==========================================================================
  gallery: [
    { src: "./assets/galerie/galerie-01.jpg", alt: "Trois jeunes du camp Yerguir, tout sourire, été 2022", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-02.jpg", alt: "Enfants portant les drapeaux du Projet Yerguir dans une rue d'Artsakh, 2022", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-03.jpg", alt: "Enfants agitant des drapeaux arméniens à Goris, hiver 2025", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-04.jpg", alt: "Un garçon souriant en t-shirt Yerguir, été 2022", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-05.jpg", alt: "Les enfants montrent fièrement leurs dessins, 2014", w: 960, h: 720 },
    { src: "./assets/galerie/galerie-06.jpg", alt: "Une petite fille applaudit pendant la fête de Goris, hiver 2025", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-07.jpg", alt: "Pause entre deux activités, été 2022", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-08.jpg", alt: "En classe avec les drapeaux peints sur les joues, été 2021", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-09.jpg", alt: "Deux bénévoles de la tournée d'hiver, 2025", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-10.jpg", alt: "Une fillette avec le Père Noël à Kapan, hiver 2025", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-11.jpg", alt: "Photo de groupe sous la banderole, 2017", w: 960, h: 720 },
    { src: "./assets/galerie/galerie-12.jpg", alt: "Lettres et dessins pour les amis de France, 2022", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-13.jpg", alt: "Ronde avec drapeaux et bonnets de Noël à Aygedzor, hiver 2025", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-14.jpg", alt: "Bonnets de Noël et drapeau arménien, Goris 2025", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-15.jpg", alt: "Les enfants en bonnets de Noël à Goris, hiver 2025", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-16.jpg", alt: "Les groupes rassemblés avant les activités, 2019", w: 1100, h: 734 },
    { src: "./assets/galerie/galerie-17.jpg", alt: "Photo de groupe, 2013", w: 960, h: 720 },
    { src: "./assets/galerie/galerie-18.jpg", alt: "Échauffement en plein air, 2013", w: 640, h: 480 },
    { src: "./assets/galerie/galerie-19.jpg", alt: "Distribution dans la neige à Vardenis, hiver 2025", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-20.jpg", alt: "Les enfants avec leurs drapeaux pendant la fête de Goris, 2025", w: 1100, h: 733 },
    { src: "./assets/galerie/galerie-21.jpg", alt: "Camp en Artsakh", w: 1100, h: 825 },
    { src: "./assets/galerie/galerie-22.jpg", alt: "Deux bénévoles devant l'école, 2017", w: 733, h: 1100 },
    { src: "./assets/galerie/galerie-23.jpg", alt: "L'équipe des premiers chantiers, 2009", w: 960, h: 638 }
  ],

  // ==========================================================================
  // MENTIONS LÉGALES (fenêtre du pied de page ET page mentions-legales.html)
  // Un champ laissé à "" s'affiche « [à compléter] ».
  // ==========================================================================
  legal: {
    updated: "20 décembre 2026",
    publisher: {
      name: "FRA Nor Seround",
      status: "association régie par la loi du 1er juillet 1901",
      address: "", // Siège social, ex. "12 rue …, 75000 Paris"
      registration: "", // Numéro RNA (W…) ou SIREN
      email: "contact@norseround.com"
    },
    director: "", // Directeur ou directrice de la publication (nom, qualité)
    host: {
      name: "GitHub, Inc. (service GitHub Pages)",
      address: "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",
      url: "https://github.com"
    },
    privacy:
      "Ce site ne contient ni formulaire, ni compte, ni mesure d'audience, ni traceur publicitaire. Le simulateur de don fonctionne entièrement dans votre navigateur. Les dons sont traités par la plateforme de paiement en ligne, qui transmet à l'association les seules données nécessaires au reçu fiscal. Pour exercer vos droits (accès, rectification, effacement), écrivez à l'adresse ci-dessus."
  },

  footer: {
    legalNote:
      "Projet Yerguir est un programme humanitaire et de solidarité en Arménie depuis 2001, porté avec le soutien de la FRA Nor Seround (association loi 1901). Les dons collectés en ligne sont dédiés au financement des actions sur le terrain."
  }
};
