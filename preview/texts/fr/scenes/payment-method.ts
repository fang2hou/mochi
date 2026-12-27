import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    saved: "Visa •••• 4242",
    wallet: "apple-pay",
    cash: "En magasin",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/payment-method")>;
