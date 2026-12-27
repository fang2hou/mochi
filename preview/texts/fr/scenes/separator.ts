import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    food: [
      ["Velouté de tomates", "6 €"],
      ["Salade césar", "9 €"],
    ],
    drink: ["Café ou thé", "offert"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/separator")>;
