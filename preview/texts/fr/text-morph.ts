import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    figures: "Nombres",
    figuresNote:
      "Les chiffres inchangés restent en place tandis que ceux qui changent défilent.",
    more: "Plus",
    less: "Moins",
    going: (count) => `${count} ${count > 1 ? "participants" : "participant"}`,
    price: "Total",
    priceOf: (count) => `${(count * 24).toLocaleString("fr-FR")} €`,
    words: "Texte",
    wordsNote:
      "Le texte et les boutons voisins glissent en douceur quand la longueur du libellé change.",
    next: "Suivant",
    states: [
      "Réponse avant le 12 mars",
      "Réponse avant le 5 avril",
      "Réponse reçue",
      "Aucune réponse requise",
    ],
    line: "Commande",
    lineNote: "",
    tool: "Outil",
  },
} satisfies FurtherTexts<typeof import("../../demos/text-morph")>;
