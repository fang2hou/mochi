import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    steps: "結帳步驟",
    basket: "購物車",
    delivery: "配送",
    payment: "付款",
    beanie: "羅紋針織帽",
    oneSize: "單一尺寸",
    currency: "TWD",
    sum: 3110,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/checkout")>;
