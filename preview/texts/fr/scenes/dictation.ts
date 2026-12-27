import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    words: ["Dis à Camille ", "que j’arrive ", "en retard"],
    stop: "Annuler",
    keep: "Garder",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/dictation")>;
