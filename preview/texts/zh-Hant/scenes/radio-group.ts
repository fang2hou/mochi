import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    post: ["標準宅配", "3 天內送達"],
    fast: ["快捷配送", "明早送達"],
    pick: ["櫃檯自取", "今日即可領取"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/radio-group")>;
