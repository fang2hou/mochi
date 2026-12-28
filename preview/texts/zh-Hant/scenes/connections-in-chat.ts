import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    request: "可以查看你的行事曆嗎？",
    connect: "連接",
    notNow: "暫不連接",
    connected: "已連接",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/connections-in-chat")>;
