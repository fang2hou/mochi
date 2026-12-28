import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    word: "téléphone perdu",
    answer: "Code de secours",
    other: "Ajouter un mobile",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/help-center")>;
