import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    save: "Ajouter aux favoris",
    sweater: "Pull laine",
    shirt: "Chemise oxford",
    beanie: "Bonnet côtelé",
    currency: "EUR",
    prices: [85, 59, 29],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/product-listing")>;
