import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    centered: "單獨置中",
    centeredNote:
      "單獨使用時請加上 centered，無論停止按鈕是否出現，都會保持置中。",
    scene: "朗讀回覆",
    sceneNote:
      "請將 ReadAloud 放在 MessageActions 的最後一個位置，避免出現停止按鈕時推擠旁邊的圖示。此示範不會播放聲音，6 秒後自動結束。",
    answer: "會議室星期五 15:00 後都有空。如果需要幫你預約，請告訴我出席人數。",
    states: "各種狀態",
    disabled: "停用狀態",
  },
} satisfies FurtherTexts<typeof import("../../demos/read-aloud")>;
