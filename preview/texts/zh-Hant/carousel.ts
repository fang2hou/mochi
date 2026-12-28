import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    sizes: "尺寸",
    sizesNote:
      "itemWidth 設定項目的最小寬度以依空間並排顯示，peek 則決定下一項露出的寬度。",
    count: "顯示計數",
    countNote:
      "項目過多不適合顯示圓點時，可用 CarouselCount 以數字呈現目前位置。",
    controlled: "外部控制",
    controlledNote: "透過 index 與 onIndexChange 可與縮圖或分頁同步切換。",
    single: "單項滿版",
    singleNote: "設定 peek={0} 時，單一項目會占滿整個容器寬度。",
    few: "項目全部容納時",
    fewNote: "當所有項目皆可完整顯示而不需捲動時，切換按鈕與圓點會自動隱藏。",
    label: "會議室",
    rooms: ["玉山", "樟樹", "松林", "日光", "海風", "山茶"],
    floors: ["2 樓", "2 樓", "3 樓", "3 樓", "5 樓", "6 樓"],
    steps: ["建立工作區", "邀請團隊成員", "規劃第一週行程"],
    stepTexts: [
      "輸入團隊成員都熟悉的名稱。",
      "傳送邀請連結，或以電子郵件加入同事。",
      "將既有的例行會議排入行事曆。",
    ],
    stepsLabel: "開始使用",
    quotes: [
      "現在整理週報只要十分鐘。",
      "誰在值班大家都看得很清楚。",
      "不用再把檔案來回傳送了。",
    ],
    people: ["林雅筑", "陳冠宇", "張家豪"],
    teams: ["營運總監", "客服組長", "設計師"],
    quotesLabel: "客戶回饋",
    thumbs: "縮圖",
    gallery: "亞麻襯衫",
    views: ["正面", "領口", "袖口", "下擺"],
  },
} satisfies FurtherTexts<typeof import("../../demos/carousel")>;
