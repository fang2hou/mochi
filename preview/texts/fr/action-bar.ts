import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    centred: "Barre de sélection",
    centredNote:
      "Passez framed pour regrouper les actions dans une seule barre flottante.",
    selection: "Actions de sélection",
    backButton: "Bouton retour",
    three: "3 sélectionnés",
    move: "Déplacer",
    remove: "Supprimer",
    clear: "Effacer la sélection",
    back: "Retour à la liste",
  },
} satisfies FurtherTexts<typeof import("../../demos/action-bar")>;
