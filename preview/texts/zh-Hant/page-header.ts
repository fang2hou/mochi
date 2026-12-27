import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    emptyTitle: "未命名狀態",
    loadingTitle: "載入中",
    narrowTitle: "窄寬度",
    places: "搭配導覽與操作按鈕",
    placesNote: "",
    rename: "行內重新命名",
    renameNote: "點擊標題或編輯按鈕即可改名；按 Enter 儲存，按 Esc 取消。",
    narrow: "載入與窄寬度處理",
    narrowNote: "空間不足時會優先截斷標題文字，確保狀態徽章完整顯示。",
    help: "說明",
    settings: "設定",
    title: "上線計畫",
    knowledge: "文件庫",
    switch: "切換檢視",
    all: "全部",
    preparing: "準備中",
    untitled: "未命名",
    long: "Q2 工程團隊招募計畫與新人報到時程",
    check: "待確認",
  },
} satisfies FurtherTexts<typeof import("../../demos/page-header")>;
