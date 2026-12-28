import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    question: "這有幫助嗎？",
    thanks: "感謝回饋",
    next: "下一篇",
    nextPage: "退款作業",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/guide")>;
