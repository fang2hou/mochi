import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Modèle seul",
    effort: "Modèle et effort de réflexion",
    effortNote:
      "Le déclencheur garde une largeur fixe d’un choix à l’autre pour ne pas décaler les boutons voisins.",
    disabled: "Désactivé",
    standard: "Standard",
    standardNote: "Pour les tâches courantes",
    fast: "Rapide",
    fastNote: "Réponses brèves aux questions simples",
    deep: "Approfondi",
    deepNote: "Prend plus de temps sur les dossiers complexes",
    short: "Faible",
    shortNote: "Répond sans délai",
    medium: "Moyen",
    mediumNote: "Réfléchit selon le besoin",
    long: "Élevé",
    longNote: "Vérifie son travail sur les cas difficiles",
  },
} satisfies FurtherTexts<typeof import("../../demos/model-picker")>;
