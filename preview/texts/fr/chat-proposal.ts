import type { FurtherTexts } from "../../src/define-texts";

export default {
  proposalTexts: {
    title: "Proposition commerciale",
    note: "Trois documents et l’enregistrement d’une réunion deviennent une proposition commerciale. Chaque phrase montre sur quoi elle s’appuie, et la moindre retouche se répercute partout où il faut.",
    ask: "Pouvez-vous rédiger la proposition pour l’Hôtel de Kervalen ? Voici l’offre de l’an dernier, notre grille tarifaire, mes notes et l’enregistrement de la réunion.",
    currency: "EUR",
    sign: "€",
    studio: "Atelier Sillage",
    customer: "Hôtel de Kervalen",
    contact: "Claire Moreau",
    documents: {
      offer: {
        file: "Offre Hotel de Kervalen 2025.pdf",
        name: "Offre de l’an dernier",
      },
      prices: { file: "Grille tarifaire 2027.xlsx", name: "Grille tarifaire" },
      notes: { file: "Notes appel telephonique.docx", name: "Notes d’appel" },
      recording: { file: "Reunion Hotel de Kervalen.m4a", name: "Réunion" },
    },
    prices: {
      build: 7600,
      booking: 4200,
      photos: 1400,
      language: 2800,
      care: 1500,
    },
    budgets: { said: 15000, noted: 18000 },
    items: {
      build: "Création et intégration, 8 pages",
      booking: "Réservation en ligne",
      photos: "Journée de reportage photo",
      language: "Pages en anglais",
      care: "Suivi et maintenance pendant un an",
    },
    quotes: {
      pages: {
        before: "La prestation comprend la ",
        words: "création et l’intégration de 8 pages",
        after:
          " : accueil, chambres, petit-déjeuner, alentours, tarifs, contact, accès et mentions légales.",
      },
      deadline: {
        before: "Pour tenir le calendrier annoncé, nous aurons besoin de ",
        words: "tous les textes trois semaines après le démarrage",
        after: ".",
      },
      valid: {
        before: "Cette proposition reste ",
        words: "valable 30 jours",
        after: " à compter de sa date d’émission.",
      },
      phone: {
        before: "La réception passe ses journées au téléphone. ",
        words: "Deux réservations sur trois arrivent par téléphone",
        after: ", souvent en soirée.",
      },
      noted: {
        before: "Claire m’a indiqué que la direction a prévu ",
        words: "environ {noted}",
        after: " pour la refonte du site.",
      },
      book: {
        before: "Ce qu’on cherche avant tout, c’est que ",
        words:
          "les clients voient les chambres libres et réservent directement",
        after: ", sans avoir à nous appeler.",
      },
      season: {
        before: "Il faudrait que tout soit ",
        words: "en ligne avant l’ouverture de la saison en mai",
        after: ", c’est là que tout le monde cherche une chambre.",
      },
      start: {
        before: "De notre côté, ",
        words: "vous pourriez démarrer début février",
        after: ", le mois de janvier est trop chargé.",
      },
      connect: {
        before: "On a déjà notre planning des chambres. ",
        words: "Il faut que la réservation se branche sur ce planning",
        after: ", personne n’ira ressaisir les choses deux fois.",
      },
      budget: {
        before: "On a refait le point entre nous : ",
        words: "on ne pourra pas dépasser {said}",
        after: ", tout compris.",
      },
      language: {
        before: "Et s’il reste un peu de budget, ",
        words: "les pages en anglais aussi",
        after: ", on accueille de plus en plus de clientèle étrangère.",
      },
      care: {
        before: "Et après la mise en ligne, ",
        words: "on aimerait garder un interlocuteur pendant un an",
        after: ", pour les mises à jour et en cas de pépin.",
      },
      photos: {
        before: "Pour les photos, bonne question. ",
        words: "Il faudrait que je vérifie ce qu’on a",
        after: ", certaines datent pas mal.",
      },
    },
    pages: {
      pages: "Page 2",
      deadline: "Page 3",
      valid: "Page 4",
      phone: "Ligne 3",
      noted: "Ligne 6",
    },
    row: (row) => `Ligne ${row}`,
    printed: {
      offer: "Proposition pour un nouveau site web",
      offerFor: "Hôtel de Kervalen, le 12 novembre 2025",
      prices: "Grille tarifaire 2027",
      pricesFor: "Forfaits hors taxes",
      notes: "Appel avec Claire",
      notesOf: "5 janvier 2027",
    },
    findings: {
      pages: "8 pages conçues et intégrées",
      deadline: "Textes remis trois semaines après le démarrage",
      valid: "Offre valable 30 jours",
      phone: "Deux réservations sur trois passent par téléphone",
      noted: "Budget envisagé d’environ {noted}",
      book: "Voir les disponibilités et réserver en ligne",
      season: "En ligne avant mai",
      start: "Démarrage début février",
      connect: "Réservation reliée à leur planning actuel",
      budget: "{said} maximum",
      language: "Pages en anglais si le budget le permet",
      care: "Un interlocuteur dédié pendant un an",
      photos: "Ont-ils des photos récentes ?",
    },
    kinds: { wish: "Souhait", limit: "Contrainte", question: "En suspens" },
    reading: {
      now: "Lecture en cours",
      waits: "En attente",
      stopped: "Interrompu",
      found: "Ce qui ressort des documents",
      progress: (done, all) => `Documents lus : ${done} sur ${all}`,
    },
    stop: "Arrêter",
    goOn: "Continuer",
    silent: "Cet enregistrement n’a pas de bande-son.",
    found: "Ce qui s’est dit en réunion",
    hearing: (at, end) => `Écoute en cours, ${at} sur ${end}`,
    lost: (from, to) => `Passage inaudible de ${from} à ${to}`,
    lostNote:
      "Il semble être question du suivi après la mise en ligne. Sans ce passage, la maintenance ne figure pas dans la proposition.",
    again: "Réécouter",
    trying: "Nouvelle écoute",
    understood: "Compris à la seconde écoute",
    playMoment: (time) => `Écouter à ${time}`,
    conflict: "Quel budget retenir ?",
    use: (amount) => `Retenir ${amount}`,
    decideFirst:
      "Choisissez d’abord le budget à retenir, toute la proposition en dépend.",
    write: "Rédiger la proposition",
    writeNote: "Rien n’est envoyé à cette étape.",
    handedOn: "Transmis",
    heading: "Proposition pour votre nouveau site web",
    sections: {
      aim: "Objectif",
      scope: "Prestations",
      schedule: "Calendrier",
      price: "Tarif",
    },
    statements: {
      site: "L’Hôtel de Kervalen dispose d’un nouveau site où vos clients consultent les chambres libres et réservent immédiatement.",
      siteShort:
        "Vos clients réservent leur chambre directement sur votre nouveau site.",
      phone:
        "Aujourd’hui, deux réservations sur trois passent encore par téléphone.",
      launch: (date) =>
        `La mise en ligne a lieu le ${date}, avant l’ouverture de la saison en mai.`,
      launchLate: (date) =>
        `La mise en ligne a lieu le ${date}, après l’ouverture de la saison.`,
      pages:
        "Création graphique et intégration de 8 pages, selon le périmètre de notre offre de l’an dernier.",
      connect:
        "La réservation en ligne se synchronise avec le planning des chambres que vous utilisez déjà.",
      photos: "Une journée de prise de vue à l’hôtel.",
      photosOwn:
        "L’hôtel fournit ses propres photos, au moins 20 visuels en haute définition.",
      rounds: "Deux séries d’ajustements sont comprises.",
      language: "Toutes les pages sont également disponibles en anglais.",
      languageOut:
        "La version anglaise n’est pas incluse afin de respecter le budget.",
      care: "Pendant un an, un interlocuteur dédié assure les mises à jour et le dépannage.",
      careMissing: "Le suivi après la mise en ligne n’est pas encore inclus.",
      deadline: (date) =>
        `Nous aurons besoin de tous les textes d’ici le ${date}.`,
      budget: (amount) => `Cet ensemble respecte votre budget de ${amount}.`,
      valid: "Cette proposition est valable 30 jours.",
    },
    phases: {
      start: "Démarrage",
      design: "Maquettes validées",
      photos: "Reportage photo",
      build: "Pages intégrées",
      launch: "Mise en ligne",
    },
    total: "Total",
    why: {
      photos:
        "La question des photos est restée en suspens pendant la réunion (19:36). J’ai prévu une journée de prise de vue par précaution.",
      rounds:
        "Aucun de vos documents ne précise le nombre d’allers-retours inclus. J’en ai prévu deux par défaut.",
      care: "Un passage de l’enregistrement est inaudible (17:02 à 17:48). Il semble porter sur le suivi annuel, je l’ai donc laissé de côté.",
    },
    writing: "Rédaction de la proposition",
    points: (count) => `${count} à confirmer`,
    noPoints: "Tout est confirmé",
    confirm: "Confirmer",
    edit: "Modifier",
    save: "Enregistrer",
    cancel: "Annuler",
    byHand: "Modifié par vous",
    ownText: "Vous avez rédigé cette phrase.",
    adjust: (section) => `Ajuster ${section}`,
    wish: "Que souhaitez-vous modifier ?",
    unknownWish: "Seules ces trois demandes sont prises en charge ici :",
    working: "Vérification des répercussions",
    wishes: {
      cheaper: {
        label: "Moins cher",
        words: ["cher", "prix", "tarif", "budget", "rédui"],
      },
      march: {
        label: "Démarrer en mars",
        words: ["mars", "tard", "décal", "repouss"],
      },
      shorter: {
        label: "Plus court",
        words: ["court", "bref", "raccourc", "concis"],
      },
    },
    places: {
      photos: "Photos",
      photosPrice: "Tarif",
      photosDay: "Reportage photo",
      dates: "Dates",
      launch: "Mise en ligne",
      deadline: "Textes",
      site: "Objectif",
      phone: "Réservations par téléphone",
    },
    reasons: {
      photos: "Économise la journée photo.",
      photosPrice: "Retiré avec la journée photo.",
      photosDay: "N’a plus lieu d’être.",
      dates: "Tout est décalé de quatre semaines.",
      launch: "Ils souhaitaient être en ligne avant mai (06:20).",
      deadline: "Toujours trois semaines après le démarrage.",
      site: "Dit la même chose en moins de mots.",
      phone: "Ils le savent déjà.",
    },
    fewer: "Deux phrases en moins",
    mismatch: "Incohérence",
    mismatchNote:
      "Vous avez conservé cette phrase, mais d’autres éléments de la proposition ont changé.",
    align: "Mettre en cohérence",
    versions: "Versions",
    first: "Premier jet",
    returned: (name) => `Restaurée : ${name}`,
    looking: (name) => `Version précédente : ${name}`,
    toLatest: "Revenir à l’actuelle",
    restore: "Restaurer",
    check: "Vérifier et envoyer",
    back: "Retour à la proposition",
    to: "Destinataire",
    file: "Fichier",
    pointsLeft: "Encore à confirmer",
    pointsNote:
      "Les points non confirmés portent la mention « à convenir » dans le document.",
    allSettled: "Toutes les hypothèses de l’agent ont été confirmées.",
    send: (name) => `Envoyer la proposition à ${name}`,
    sendNote: "Part immédiatement par e-mail au format PDF.",
    sent: "Proposition envoyée",
    scripts: {
      "Pouvez-vous rédiger la proposition pour l’Hôtel de Kervalen ? Voici l’offre de l’an dernier, notre grille tarifaire, mes notes et l’enregistrement de la réunion.":
        {
          sends: [
            { name: "Offre Hotel de Kervalen 2025.pdf", bytes: 412000 },
            { name: "Grille tarifaire 2027.xlsx", bytes: 38000 },
            { name: "Notes appel telephonique.docx", bytes: 21000 },
            { name: "Reunion Hotel de Kervalen.m4a", bytes: 11200000 },
          ],
          text: "Je lis d’abord les trois documents, puis j’écoute l’enregistrement. Vous pouvez déjà parcourir ce que je relève.",
          work: { kind: "material", isResult: true },
        },
      read: {
        text: "Les documents sont clairs. Je passe à l’enregistrement : 23 minutes, je ne retiens que ce qui compte pour la proposition.",
        work: { kind: "recording", goesOn: true },
      },
      decided: {
        steps: [
          {
            plan: "Croisement des souhaits avec la grille tarifaire",
            result: "Souhaits croisés avec la grille tarifaire",
            ms: 1500,
          },
          {
            plan: "Calcul du calendrier",
            result: "Calendrier établi",
            detail:
              "Rétroplanning calculé à partir de l’ouverture de la saison en mai.",
            ms: 1300,
          },
        ],
        text: "Je rédige maintenant la proposition. Cliquez sur une phrase pour voir sur quoi elle repose. Tout ce que j’ai dû supposer est signalé.",
        work: {
          kind: "proposal",
          goesOn: true,
          given: { budget: "{budget}", heard: "{heard}" },
        },
      },
      sent: {
        text: "La proposition de **{sum}** vient de partir à {contact}. Voici la version envoyée :",
        file: { name: "Proposition Hotel de Kervalen.pdf", bytes: 186000 },
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/proposal-texts")>;
