import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    shop: "온담식당",
    lunch: "점심 정식",
    lunchPrice: "15,000원",
    coffee: "커피",
    coffeePrice: "4,000원",
    total: "합계",
    totalValue: "19,000원",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/document-view")>;
