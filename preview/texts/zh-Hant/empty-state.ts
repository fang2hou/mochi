import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    forms: "圖示與標題",
    titleOnly: "僅顯示標題",
    loading: "載入狀態",
    searching: "正在搜尋文件…",
    documents: "文件",
    none: "尚無文件",
    noneText: "建立或匯入的文件都會顯示在這裡。",
    importIt: "匯入",
    create: "新增文件",
    results: "搜尋結果",
    noMatch: "找不到符合「報價單」的文件",
    nothing: "找不到相關結果",
  },
} satisfies FurtherTexts<typeof import("../../demos/empty-state")>;
