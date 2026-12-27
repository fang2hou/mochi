import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    ask: "세금계산서를 보낼까요?",
    yes: "보내기",
    no: "보류",
    done: "발송됨",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/approval")>;
