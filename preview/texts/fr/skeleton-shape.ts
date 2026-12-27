import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    textShape: "Texte",
    rowShape: "Lignes de liste",
    tableShape: "Tableau",
    cardShape: "Carte",
    chartShape: "Graphique",
    shapes: "Skeleton et contenu",
    shapesNote:
      "Chaque forme reprend la hauteur exacte du contenu en regard pour que le remplacement se fasse sans saut.",
    slow: "Lent (1,5 s)",
    quick: "Immédiat",
    page: "Transition de chargement",
    pageNote:
      "Pour éviter un flash, le skeleton ne s’affiche pas si le contenu arrive en moins de 0,12 s et reste visible au moins 0,3 s une fois apparu.",
    text: "Nous avons convenu d’envoyer deux devis avant le lancement du mois prochain. Un tableau comparera les coûts et les délais, et l’ensemble des participants le recevra d’ici vendredi.",
    people: [
      ["Clara Moreau", "Commercial"],
      ["Lucas Bernard", "Ingénierie"],
      ["Inès Laurent", "Ressources humaines"],
    ],
    head: ["Action", "Responsable", "Échéance"],
    rows: [
      ["Envoyer les devis", "Clara", "4 déc."],
      ["Préparer les serveurs", "Lucas", "9 déc."],
      ["Envoyer les invitations", "Inès", "11 déc."],
      ["Relire le contrat", "Clara", "15 déc."],
    ],
    card: "En cours",
    cardText:
      "Deux actions sur quatre sont terminées. Les responsables font le point cette semaine et présentent la suite mardi.",
    chart: ["Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."],
  },
} satisfies FurtherTexts<typeof import("../../demos/skeleton-shape")>;
