import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    report: "Rapport hebdomadaire",
    invoices: "Vérification de factures",
    travel: "Demande de déplacement",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/skills")>;
