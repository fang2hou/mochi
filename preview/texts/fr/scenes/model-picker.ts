import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    levels: [
      ["Vif", "Réponses rapides"],
      ["Courant", "Travail quotidien"],
      ["Poussé", "Cas complexes"],
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/model-picker")>;
