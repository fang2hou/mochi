import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    sizes: ["Petit", "Grand"],
    drinks: [
      ["Thé", "2,80 €", "3,40 €"],
      ["Latte", "3,60 €", "4,20 €"],
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/simple-select")>;
