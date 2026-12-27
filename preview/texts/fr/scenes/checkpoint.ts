import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: "Couverture passée en bleu",
    name: "Premier jet",
    after: ["Trois photos ajoutées", "Titre agrandi"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/checkpoint")>;
