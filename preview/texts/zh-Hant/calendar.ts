import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    period: "日期範圍",
    periodNote: "選定開始與結束日期後才會觸發onChange。",
    booked: "房價與已預訂日期",
    bookedNote:
      '設定 unit="nights" 時，住宿結束日可落在 unavailable 的日期，並透過 dayNote 顯示價格。',
    weekday: "$3,200",
    weekend: "$4,200",
    limits: "最早與最晚日期",
    basic: "基本用法",
    basicNote: "月份名稱、每週起始日與休假日會自動跟隨頁面的語系設定。",
    limitsNote: "可將可選範圍限制在特定區間內，例如未來兩週。",
    noClear: "隱藏清除按鈕",
    locales: "指定語系",
    localesNote:
      "僅在日曆需要與頁面其他部分使用不同語言或地區格式時，才需額外傳入 locale。",
    locale: "語言與地區",
    date: "日期",
  },
} satisfies FurtherTexts<typeof import("../../demos/calendar")>;
