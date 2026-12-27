import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { label: "Période", day: "Jour", week: "Semaine", month: "Mois" },
} satisfies FurtherTexts<typeof import("../../../scenes/segmented-control")>;
