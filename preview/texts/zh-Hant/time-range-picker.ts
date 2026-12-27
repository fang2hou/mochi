import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    lang: "zh-TW",
    langs: "多語言格式",
    langsNote:
      "調整開始時間會一併平移結束時間以維持原有時長；按 PageUp 或 PageDown 可一次增減一小時。",
    unset: "預設未選取",
    unsetNote:
      "傳入 unselected 可在初始狀態留空；range 則決定選單展開時預先捲動到哪個時段。",
    scene: "結合日期與時段",
    sceneNote: "搭配 Calendar 即可在同一個面板內選好日期與起迄時間。",
  },
} satisfies FurtherTexts<typeof import("../../demos/time-range-picker")>;
