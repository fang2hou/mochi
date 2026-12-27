import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    saved: "Visa 끝자리 4242",
    wallet: "apple-pay",
    cash: "편의점 결제",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/payment-method")>;
