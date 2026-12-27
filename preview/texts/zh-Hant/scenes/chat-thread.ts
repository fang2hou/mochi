import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: "11:30 開始營業。",
    question: "下雨也方便去嗎？",
    answer: "可以，走地下連通道",
    more: "完全不會淋到雨。",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/chat-thread")>;
