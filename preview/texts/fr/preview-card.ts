import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    above: "Au-dessus du lien",
    beside: "À côté du lien",
    scene: "Liens dans un texte",
    sceneNote:
      "La carte s’ouvre après un court survol ou au focus et reste ouverte tant que le pointeur s’y trouve.",
    person: "Clara Moreau",
    personLink: "Clara",
    planningDept: "Produit",
    manager: "Cheffe de produit",
    personNote:
      "Prépare la nouvelle grille tarifaire et présente le plan de migration mardi en réunion.",
    latest: "Dernière réunion",
    latestAt: "Point hebdo, 22 déc.",
    tasks: "Actions à suivre",
    threeTasks: "3, aucune en retard",
    memo: "Refonte des tarifs",
    document: "Document",
    memoAt: "Modifié le 18 déc.",
    memoNote:
      "Compare trois remises annuelles et la durée de maintien du tarif sur les contrats en cours.",
    author: "Auteur",
    comments: "Commentaires",
    twoOpen: "2 ouverts",
    weekly: "Point hebdo",
    meeting: "Réunion",
    weeklyDay: "Le mardi",
    weeklyTime: "10 h 00 – 10 h 45",
    lessNote:
      "Les titres longs sont coupés après deux lignes et les emplacements omis ne laissent aucun vide.",
    longTitle: "Titre long",
    minutes: "compte rendu",
    minutesTitle:
      "Compte rendu : migration des contrats existants vers la nouvelle grille tarifaire et calendrier d’information client (S2 2026)",
    noText: "Sans résumé",
    noFacts: "Sans métadonnées",
    colleague: "Lucas Bernard",
    support: "Relation client",
    titleOnly: "Titre seul",
    noMark: "Sans icône",
    term: "Maintien du tarif",
    termNote:
      "Durée pendant laquelle les clients actuels conservent leur tarif après un changement de grille.",
    weeklyNote:
      "Les étapes de migration ont été revues mardi dernier ; reste à répartir le suivi côté support.",
    guests: "Participants",
    six: "6",
    nextOne: "Prochaine date",
    nextAt: "29 déc.",
    p1: "Nous retenons l’option 2 proposée par ",
    p2: " dans ",
    p3: ". Nous validerons les conditions des contrats actuels au prochain ",
    p4: " et préviendrons les équipes concernées le jour même.",
  },
} satisfies FurtherTexts<typeof import("../../demos/preview-card")>;
