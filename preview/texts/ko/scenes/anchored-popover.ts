import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    text: ["마감은 ", "금요일", " 낮 12시입니다."],
    more: ["안내 데스크에서 서명한 뒤", "위층으로 전달해 주세요."],
    note: "월요일 아니었나요?",
    send: "전송",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/anchored-popover")>;
