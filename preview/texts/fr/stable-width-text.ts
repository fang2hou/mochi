import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    change: "Changer",
    align: "Alignement",
    alignNote:
      "Le conteneur garde la largeur du libellé le plus long ; cliquez sur le bouton pour parcourir les valeurs.",
    body: "Paragraphe",
    heading: "Titre",
    numbered: "Liste numérotée",
    quote: "Citation",
    scene: "Commandes d’enregistrement",
    sceneNote:
      "Passer de « Pause » à « Reprendre l’enregistrement » ne décale jamais le bouton voisin.",
    pause: "Pause",
    resume: "Reprendre l’enregistrement",
    end: "Terminer",
  },
} satisfies FurtherTexts<typeof import("../../demos/stable-width-text")>;
