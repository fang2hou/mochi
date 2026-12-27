import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "Valises",
    small: "Cabine",
    large: "Séjour",
    weight: "Poids",
    smallWeight: "2,1 kg",
    largeWeight: "3,6 kg",
    days: "Capacité",
    smallDays: "3 jours",
    largeDays: "10 jours",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/comparison")>;
