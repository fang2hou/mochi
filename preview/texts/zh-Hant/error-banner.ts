import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    label: "自訂徽章文字",
    labelNote: "傳入 badge 即可替換預設的「失敗」標示。",
    usage: "無法載入用量資料",
    offline: "離線",
    kept: "目前的變更已暫存於本機，恢復連線後會自動同步",
    scene: "匯出失敗提示",
    sceneNote: "清楚說明失敗原因，並在旁邊提供可立即重試的操作。",
    retry: "再試一次",
    failed: "無法匯出會議記錄，請確認網路連線後再試一次。",
  },
} satisfies FurtherTexts<typeof import("../../demos/error-banner")>;
