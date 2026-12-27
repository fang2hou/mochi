import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: "11시 반에 문 열어요.",
    question: "비 와도 가요?",
    answer: "네, 지하도로 가면",
    more: "비 안 맞아요.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/chat-thread")>;
