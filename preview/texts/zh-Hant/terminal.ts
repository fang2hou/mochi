import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    scene: "串流輸出",
    sceneNote: "新行出現時會自動捲動到底部；往上捲動檢視時則會暫停跟隨。",
    failed: "執行失敗",
    done: "已完成",
    doneNote: "執行結束的指令會收合成單行，點擊即可檢視完整輸出。",
    running: "執行中",
    again: "重新播放",
    quiet: "無輸出內容",
    importing: "正在將 12 月報帳資料匯入會計系統",
    imported: "已將 12 月報帳資料匯入會計系統",
    checked: "單據總額與匯入金額不符",
    cleaned: "已清除暫存檔案",
  },
} satisfies FurtherTexts<typeof import("../../demos/terminal")>;
