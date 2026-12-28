import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    steps: "결제 단계",
    basket: "장바구니",
    delivery: "배송",
    payment: "결제",
    beanie: "리브 비니",
    oneSize: "원사이즈",
    currency: "KRW",
    sum: 125000,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/checkout")>;
