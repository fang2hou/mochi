import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "전원에게 발송할까요?",
    text: "128명에게 이메일이 전송됩니다.",
    cancel: "취소",
    send: "발송",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/dialog")>;
