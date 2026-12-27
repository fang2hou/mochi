import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote:
      "同一個面板會移動到指標所在的項目，並依 columns 設定的欄數貼合內容大小。",
    current: "目前頁面",
    currentNote: "active 用於標示目前所在頁面，螢幕報讀軟體也能辨識。",
    narrow: "窄版空間",
    narrowNote: "當空間放不下所有項目時，相同的內容會自動收進抽屜選單。",
    brand: "晴島",
    product: "產品",
    calendar: "行事曆",
    calendarText: "查看成員空檔並預約會議室",
    documents: "文件",
    documentsText: "多人共同編輯，保留清楚的修改紀錄",
    chat: "聊天",
    chatText: "簡短提問，即時回覆",
    invoices: "請款單",
    invoicesText: "寄出請款單並追蹤入帳狀態",
    resources: "資源",
    guides: "使用指南",
    courses: "課程",
    news: "最新動態",
    help: "說明中心",
    prices: "方案價格",
    overview: "總覽",
    signIn: "登入",
  },
} satisfies FurtherTexts<typeof import("../../demos/navigation-menu")>;
