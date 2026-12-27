import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    currency: "EUR",
    balance: 18.5,
    fare: 2.5,
    from: "Châtelet",
    to: "Gare de Lyon",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/transit-card")>;
