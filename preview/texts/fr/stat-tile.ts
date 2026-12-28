import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    compared: "Évolution sur un mois",
    comparedNote:
      "better indique si une hausse ou une baisse est positive. Sans cette propriété, la variation reste neutre.",
    orders: "Commandes",
    returns: "Retours",
    visitors: "Visiteurs",
    since: "sur un mois",
    basic: "Exemple de base",
    main: "Indicateur principal",
    noted: "Avec note",
    long: "Valeur longue",
    loading: "Chargement",
    mainNote:
      "Passez primary pour mettre en avant au plus une statistique clé dans un groupe.",
    loadingNote:
      "La tuile conserve sa hauteur pendant le chargement pour éviter tout décalage autour d’elle.",
    figures: "Groupe de statistiques",
    month: "Ce mois-ci",
    made: "Documents",
    items: "créés",
    time: "Temps actif",
    change: "En hausse de 12 %",
    hours: "heures",
    cost: "Coût",
    toggle: "État de chargement",
    spent: "1 240 €",
  },
} satisfies FurtherTexts<typeof import("../../demos/stat-tile")>;
