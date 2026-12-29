import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    preparing: "即將開始",
    ready: "已確認",
    scene: "列表載入骨架",
    sceneNote:
      "將骨架尺寸對齊實際資料列與按鈕大小，內容載入完成時才不會產生版面位移。",
    show: "顯示內容",
    back: "切回載入中",
    compare: "疊加比對",
    first: "V2 上線啟動會議",
    second: "每月營運檢討",
    third: "Q3 人力編制討論",
    sato: "許雅筑",
    takahashi: "陳冠宇",
    nakamura: "黃詩涵",
    textShape: "段落文字",
    rowShape: "列表列",
    tableShape: "表格",
    cardShape: "卡片",
    chartShape: "圖表",
    shapesNote:
      "每種骨架版型的高度皆與右側載入後的內容一致，切換時不會造成版面位移。",
    slow: "慢速（1.5 秒）",
    quick: "立即完成",
    page: "載入轉場時機",
    pageNote:
      "資料若在 0.12 秒內載入完畢就不會閃現骨架；一旦顯示骨架，則至少維持 0.3 秒才淡出。",
    text: "我們已決議在下個月上線前先提供兩份報價方案，並附表對照費用與導入時程的差異，週五前會寄給所有相關人員。",
    people: [
      ["許雅筑", "業務部"],
      ["陳冠宇", "工程部"],
      ["黃詩涵", "人資部"],
    ],
    head: ["待辦事項", "負責人", "截止日"],
    rows: [
      ["寄出報價單", "雅筑", "12月4日"],
      ["建置測試伺服器", "冠宇", "12月9日"],
      ["寄發說明會邀請", "詩涵", "12月11日"],
      ["確認合約條款", "雅筑", "12月15日"],
    ],
    card: "進行中",
    cardText:
      "4 項待辦已完成 2 項，各負責人會在本週確認剩餘進度，並於週二例會回報。",
    chart: ["7月", "8月", "9月", "10月", "11月", "12月"],
    bar: "單條組合",
    barNote: "Skeleton 是灰條，可設 width、height、radius 組出自訂載入骨架。",
  },
} satisfies FurtherTexts<typeof import("../../demos/skeleton")>;
