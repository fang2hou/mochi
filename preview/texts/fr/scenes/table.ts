import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    month: "Mois",
    orders: "Commandes",
    sales: "Ventes",
    months: ["Sept.", "Oct.", "Nov.", "Déc."],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/table")>;
