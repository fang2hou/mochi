import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    shop: "Bistrot du Quai",
    lunch: "Formule midi",
    lunchPrice: "19,00 €",
    coffee: "Café",
    coffeePrice: "2,40 €",
    total: "Total",
    totalValue: "21,40 €",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/document-view")>;
