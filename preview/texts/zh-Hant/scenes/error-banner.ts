import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    failed: "未能寄出",
    again: "重試",
    lines: ["雅筑您好：", "附件為本次報價單，", "請您過目確認。"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/error-banner")>;
