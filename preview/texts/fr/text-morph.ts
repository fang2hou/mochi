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
    room: "Texte à largeur fixe",
    align: "Alignement",
    body: "Paragraphe",
    heading: "Titre",
    numbered: "Liste numérotée",
    quote: "Citation",
    change: "Changer",
    pause: "Pause",
    resume: "Reprendre l’enregistrement",
    end: "Terminer",
    recording: "Commandes d’enregistrement",
    recordingNote:
      "Passer de « Pause » à « Reprendre l’enregistrement » ne décale jamais le bouton voisin.",
    roomNote:
      "Passez les libellés à variants pour figer la largeur sur le plus long sans rien décaler. Cliquez pour changer.",
  },
} satisfies FurtherTexts<typeof import("../../demos/text-morph")>;
