import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    paid: "Facturation",
    monthly: "Mensuel",
    yearly: "Annuel",
    each: "par personne par mois",
    currency: "EUR",
    rate: 1,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/pricing-plans")>;
