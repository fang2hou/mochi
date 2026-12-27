import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    asking: "請求麥克風權限",
    listening: "收音中",
    refused: "權限遭拒",
    silent: "未偵測到語音",
    broken: "收音中斷",
    sample: "幫我預約明天的會議室。",
    scene: "即時語音輸入",
    sceneNote:
      "尚未定稿的字詞會以較淡的顏色顯示，定稿後仍可在送出前修改。此示範不會實際錄音。",
    pieces: [
      ["幫我看看"],
      ["會議室", "會意室"],
      ["星期五"],
      ["下午"],
      ["有沒有空。"],
    ],
    states: "各種狀態",
    statesNote: "若聽寫中途斷線，已辨識出的文字仍會保留在輸入框內。",
    heard: "收音中斷但保留文字",
  },
} satisfies FurtherTexts<typeof import("../../demos/dictation")>;
