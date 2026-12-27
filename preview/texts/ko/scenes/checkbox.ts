import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    room: "회의실 예약",
    slides: "발표 자료 인쇄",
    invite: "초대장 발송",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/checkbox")>;
