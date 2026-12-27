import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote: "月份名稱、每週起始日與休假日會自動跟隨頁面的語系設定。",
    range: "限制可選日期範圍",
    rangeNote: "可將可選範圍限制在特定區間內，例如未來兩週。",
    noClear: "隱藏清除按鈕",
    locales: "指定語系",
    localesNote:
      "僅在日曆需要與頁面其他部分使用不同語言或地區格式時，才需額外傳入 locale。",
    locale: "語言與地區",
    date: "日期",
  },
} satisfies FurtherTexts<typeof import("../../demos/calendar")>;
