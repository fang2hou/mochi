import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    longCommand: "長指令",
    file: "顯示檔名",
    fileNote: "過長的程式碼行會水平捲動，不會自動換行。",
    painted: "語法醒目提示",
    paintedNote: "請自行執行語法標色工具，再將標色後的節點作為 children 傳入。",
    long: "最大行數",
    longNote: "內容高度超過 maxRows 時會改為垂直捲動。",
    command: "單行指令",
    commandNote: "過長的指令會維持單行並提供水平捲動。",
    query: "overdue-invoices.sql",
    comment: "-- 逾期超過 30 天的未付發票，依金額由大到小排序",
    versions: "多語言切換",
    versionsNote:
      "程式碼區塊會維持在最長版本的高度，避免下方內容發生版面位移。",
    managers: "套件管理工具",
    managersNote: "具有相同 storageKey 的程式碼區塊會共用並記住選取項目。",
  },
} satisfies FurtherTexts<typeof import("../../demos/code-block")>;
