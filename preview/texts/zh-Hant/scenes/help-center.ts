import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    word: "手機遺失",
    answer: "使用復原碼登入",
    other: "設定新手機",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/help-center")>;
