import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    arrow: "Conteneur étroit",
    stacked: "Boutons empilés",
    basicNote: "",
    arrowNote:
      "Quand la place manque, le bouton secondaire se replie en flèche. Son libellé réapparaît au survol ou au focus.",
    back: "Retour à la liste",
    start: "Démarrer",
    scene: "Dans une carte",
    prepare: "Prêt à démarrer",
    prepareText:
      "Huit points à l’ordre du jour. Vous pourrez en ajouter d’autres en cours de réunion.",
    width: "Autre largeur",
  },
} satisfies FurtherTexts<typeof import("../../demos/button-pair")>;
