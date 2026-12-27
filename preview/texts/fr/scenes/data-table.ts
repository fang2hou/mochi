import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    customer: "Client",
    amount: "Montant",
    rows: [
      ["Librairie du Chêne", "1 350 €"],
      ["Clinique des Érables", "3 180 €"],
      ["Imprimerie du Port", "640 €"],
      ["Hôtel du Lac", "920 €"],
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/data-table")>;
