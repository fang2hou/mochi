import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    calendar: "캘린더",
    mail: "메일",
    drive: "클라우드 드라이브",
    signIn: "다시 로그인",
    connected: "연결됨",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/connections")>;
