import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    saved: "Visa finissant par 4242",
    wallet: "apple-pay",
    cash: "Espèces en magasin",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/payment-method")>;
