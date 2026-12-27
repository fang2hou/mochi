import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    rows: [
      "Frais de train",
      "Cartes de visite",
      "Fournitures",
      "Affranchissement",
    ],
    dates: ["8 déc.", "5 déc.", "4 déc.", "1 déc."],
    chosen: "2 sélectionnés",
    archive: "Archiver",
    remove: "Supprimer",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/action-bar")>;
