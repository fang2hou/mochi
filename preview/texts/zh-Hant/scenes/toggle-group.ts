import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    word: "感謝協助",
    group: "文字樣式",
    bold: "粗體",
    italic: "斜體",
    underline: "底線",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/toggle-group")>;
