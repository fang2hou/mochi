import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    ask: "寄來的馬克杯款式不對。",
    answer: "正確的品項已經寄出了。",
    customer: "許雅筑",
    me: "陳冠宇",
    waiting: "待回覆",
    solved: "已解決",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/support-request")>;
