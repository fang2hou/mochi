import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote:
      "Chip 適合標示標籤、屬性或已套用的篩選條件；單純的狀態請改用 Badge。",
    tones: "色調",
    before: "會前準備",
    guests: "出席者",
    client: "客戶",
    logged: "已記錄",
    unsaved: "未儲存",
    three: "3 個項目",
    ai: "AI 建議",
    deeper: "深色底面",
    leading: "前置圖示",
    loggedAt: "14:32 記錄",
    trailing: "後置元素",
    name: "許雅筑",
    scene: "儲存狀態切換",
    sceneNote: "點擊文件標題可依序切換不同儲存狀態。",
    title: "Q4 營運檢討報告",
    editing: "編輯中",
    saving: "儲存中",
    saved: "已儲存",
  },
} satisfies FurtherTexts<typeof import("../../demos/chip")>;
