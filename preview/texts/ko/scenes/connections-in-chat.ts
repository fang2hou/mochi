import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    request: "캘린더를 봐도 될까요?",
    connect: "연결",
    notNow: "지금 안 함",
    connected: "연결됨",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/connections-in-chat")>;
