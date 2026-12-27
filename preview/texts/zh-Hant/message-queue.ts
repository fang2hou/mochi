import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote: "排隊中的訊息可隨時編輯、移除或立即送出。",
    scene: "搭配訊息輸入框",
    sceneNote:
      "將 onQueue 傳入 Composer 後，Agent 忙碌時送出的訊息會先排在輸入框上方等候。",
    first: "金額全部以千元為單位顯示。",
    second: "跑完之後幫我補一段簡短摘要，我要轉寄給冠宇。",
    draft: "旁邊順便放去年的數字對照。",
    sent: "已送出：",
  },
} satisfies FurtherTexts<typeof import("../../demos/message-queue")>;
