import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    sizes: "尺寸",
    tones: "色調",
    tonesNote:
      "圓點代表色調，徽章僅用來標示狀態；標籤請用 Chip，操作請用 Button。",
    draft: "草稿",
    selected: "已選取",
    done: "已完成",
    check: "待審閱",
    expired: "已過期",
    ai: "AI 建議",
    withIcon: "搭配圖示",
    withIconNote: "以圖示取代圓點時，圖示會套用該色調的顏色。",
    saved: "已儲存",
    left3: "剩餘 3 項",
    recording: "錄音中",
    scene: "用於列表",
    sceneNote: "將狀態徽章靠右對齊，瀏覽列表時更容易一眼掃過。",
    task1: "核對報價單金額",
    task2: "敲定下次會議時間",
    task3: "寄出上線時程表",
    overdue: "逾期 2 天",
    numberOnly: "純數字",
    unread: "未讀",
  },
} satisfies FurtherTexts<typeof import("../../demos/badge")>;
