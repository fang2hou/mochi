import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    word: "Merci à tous",
    group: "Style du texte",
    bold: "Gras",
    italic: "Italique",
    underline: "Souligné",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/toggle-group")>;
