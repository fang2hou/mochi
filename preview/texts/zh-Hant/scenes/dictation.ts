import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    words: ["跟雅筑說", "我會稍微", "晚到"],
    stop: "取消",
    keep: "保留",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/dictation")>;
