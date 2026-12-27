import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "摘自通話",
    wish: "需求",
    limit: "限制",
    question: "待確認",
    window: "靠窗的辦公桌",
    budget: "上限 NT$48,000",
    dog: "可以帶狗上班嗎？",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/finding-list")>;
