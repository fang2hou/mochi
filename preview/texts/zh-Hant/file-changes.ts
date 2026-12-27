import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote: "點擊資料夾可收合內容；未傳入點擊處理函式時，檔案列僅供檢視。",
    open: "可點擊開啟檔案",
    openNote: "傳入點擊處理函式後，點選檔案即可開啟差異比對或預覽。",
    opened: "已開啟",
    nothing: "尚未開啟任何檔案。",
    title: "自訂標題",
    heading: "變更的檔案",
    contract: "合約/2027/服務合約書.docx",
    secrecy: "合約/2027/澄海科技保密協議_修訂版_v4.docx",
    minutes: "會議記錄/12月例會.md",
    draft: "會議記錄/12月例會草稿.md",
    month: "本月報表.xlsx",
  },
} satisfies FurtherTexts<typeof import("../../demos/file-changes")>;
