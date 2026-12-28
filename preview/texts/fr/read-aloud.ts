import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    centered: "Seul et centré",
    centeredNote:
      "Ajoutez centered lorsqu’il est utilisé seul : il reste au centre, avec ou sans le bouton d’arrêt.",
    scene: "Lecture vocale",
    sceneNote:
      "Placez ReadAloud en dernier dans MessageActions pour que l’apparition du bouton d’arrêt ne décale pas les icônes voisines. Cette démo ne joue aucun son et s’arrête au bout de six secondes.",
    answer:
      "La salle de réunion est libre vendredi à partir de 15 h. Indiquez-moi le nombre de participants si vous souhaitez que je la réserve.",
    states: "États",
    disabled: "Désactivé",
  },
} satisfies FurtherTexts<typeof import("../../demos/read-aloud")>;
