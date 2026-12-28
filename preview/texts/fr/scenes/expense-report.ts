import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    dinner: "Dîner client",
    missing: "Sans reçu",
    attached: "Justificatif joint",
    currency: "EUR",
    rate: 1,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/expense-report")>;
