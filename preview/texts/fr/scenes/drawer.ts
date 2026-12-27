import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "Mission à Lyon",
    items: [
      ["TGV", "84 €"],
      ["Hôtel", "126 €"],
    ],
    total: ["Total", "210 €"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/drawer")>;
