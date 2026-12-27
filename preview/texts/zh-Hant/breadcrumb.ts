import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    long: "長路徑",
    longNote: "放不下的中間層級會收合至選單中，點擊即可檢視所有隱藏層級。",
    narrow: "過長的頁面名稱",
    narrowNote: "最後一層會留到最後才截斷，游標停留在上方時會顯示完整名稱。",
    withIcon: "加上圖示",
    asLink: "搭配路由",
    asLinkNote: "透過 render 傳入路由的連結元件。",
    home: "首頁",
    documents: "文件",
    sales: "業務部",
    year: "2026 年",
    customers: "客戶",
    fair: "秋季商展",
    quote: "攤位裝潢報價單",
    longQuote: "攤位裝潢報價單（第二版，含燈光配置與架高地板）",
    settings: "設定",
    members: "成員",
  },
} satisfies FurtherTexts<typeof import("../../demos/breadcrumb")>;
