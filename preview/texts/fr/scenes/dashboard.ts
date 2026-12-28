import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    sales: "Ventes cette semaine",
    currency: "EUR",
    rate: 1,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/dashboard")>;
