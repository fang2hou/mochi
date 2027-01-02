import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    asked: "幫我報銷出差費用",
    reading: "正在讀取收據",
    done: "7 張收據已送出",
    placeholder: "輸入訊息",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/chat")>;
