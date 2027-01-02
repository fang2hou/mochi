import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    asked: "출장비 정산해 줘",
    reading: "영수증을 읽고 있어요",
    done: "영수증 7장 신청 완료",
    placeholder: "메시지 입력",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/chat")>;
