import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "Nouveaux clients",
    unit: "comptes",
    note: "+12 vs mois dernier",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/stat-tile")>;
