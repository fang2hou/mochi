import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    shop: "街角小館",
    lunch: "商業午餐",
    lunchPrice: "NT$280",
    coffee: "美式咖啡",
    coffeePrice: "NT$60",
    total: "合計",
    totalValue: "NT$340",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/document-view")>;
