import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "文章側邊目錄",
    line: "窄螢幕單行顯示",
    lineNote:
      "寬度小於 breakpoint 時會收合為單行顯示目前標題，點擊即可展開列表。",
    progress: "閱讀進度",
    read: "閱讀進度",
    before: "出發前",
    beforeText:
      "請至少提前 1 週向主管提出核准申請。填寫目的地、日期與預估費用。",
    booking: "預訂",
    bookingText:
      "請透過差旅平台預訂，讓費用直接由公司結算。若從其他管道預訂，請保留確認信。",
    trains: "高鐵與火車",
    trainsText: "請預訂標準車廂對號座。車程超過 4 小時可搭乘商務車廂。",
    hotels: "住宿",
    hotelsText:
      "每晚住宿上限為含稅 4,500 元。若找不到符合預算的飯店，請事先詢問。",
    receipts: "收據與發票",
    receiptsText: "請在取得單據當天拍照上傳。公司不再收取紙本收據。",
    allowance: "出差日支費",
    allowanceText: "日支費會隨下個月薪資一併發放。",
    questions: "聯絡窗口",
    questionsText: "如有疑問請聯絡差旅服務窗口。",
  },
} satisfies FurtherTexts<typeof import("../../demos/page-contents")>;
