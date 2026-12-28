import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    period: "日期範圍",
    periodNote: '設定mode="range"後，單一輸入框即可容納開始與結束日期。',
    reporting: "統計期間",
    openEnd: "可選的結束日期",
    basic: "基本用法",
    empty: "未選取狀態",
    kept: "隱藏清除按鈕",
    bounds: "限制日期範圍",
    keptNote: "傳入 clearable={false} 隱藏清除按鈕。",
    boundsNote: "12月7日至 12月25日以外的日期皆無法選取。",
    langs: "多語言格式",
    langsNote: "日期格式、星期與按鈕文字皆跟隨頁面語系。",
    disabled: "停用",
    due: "截止日期",
    sceneNote: "串聯兩個日期選擇器，讓結束日期不會早於開始日期。",
    start: "開始日期",
    end: "結束日期",
    open: "未設定",
  },
} satisfies FurtherTexts<typeof import("../../demos/date-picker")>;
