import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    calendar: "行事曆",
    mail: "郵件",
    drive: "雲端硬碟",
    signIn: "重新登入",
    connected: "已連接",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/connections")>;
