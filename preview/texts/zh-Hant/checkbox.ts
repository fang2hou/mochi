import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    checked: "已勾選",
    mixed: "部分勾選",
    withDescription: "附帶說明文字",
    disabledText: "停用並附文字",
    statesNote: "",
    invalid: "驗證錯誤",
    disabled: "停用",
    choose: "選取",
    all: "全選",
    agree: "同意",
    withText: "搭配文字標籤",
    withTextNote: "點擊文字或方框都能切換勾選狀態。",
    before: "會議開始前提醒我",
    beforeNote: "於 10 分鐘前透過電子郵件與應用程式推播通知",
    others: "同時提醒所有受邀者",
    keep: "保留錄音檔",
    scene: "全選與部分勾選",
    sceneNote:
      "最上方的核取方塊可一次切換全部項目，僅勾選部分項目時會顯示部分勾選狀態。",
    contents: "全選匯出內容",
    points: "重點摘要",
    page1: "共 1 頁",
    decisions: "決議與待辦事項",
    page2: "共 2 頁",
    transcript: "完整逐字稿",
    page24: "共 24 頁",
  },
} satisfies FurtherTexts<typeof import("../../demos/checkbox")>;
