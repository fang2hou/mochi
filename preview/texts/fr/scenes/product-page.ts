import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    color: "Couleur",
    sage: "Sauge",
    navy: "Marine",
    rust: "Rouille",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/product-page")>;
