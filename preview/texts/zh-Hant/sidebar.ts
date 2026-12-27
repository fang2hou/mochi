import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote: "傳入 current 標示目前所在的項目。",
    grouped: "分組導覽",
    counted: "顯示數量",
    framed: "頁首與頁尾",
    searched: "搜尋篩選",
    narrowNote:
      "畫面寬度小於 breakpoint 時會自動轉為抽屜面板，點選頁面後即收合。",
    hiding: "收合與調整寬度",
    hidingNote:
      "加上 collapsible 可透過按鈕或 Cmd+B 收合側邊欄；加上 resizable 則可拖曳邊緣調整寬度。",
    whole: "應用程式版面",
    wholeNote: "設定 storageKey 即可在下次造訪時保留寬度與收合狀態。",
    narrow: "窄螢幕模式",
    navigation: "筆記",
    notes: "筆記",
    search: "搜尋頁面",
    none: "找不到符合的頁面",
    person: "許雅筑",
    page: "點選左側項目後，頁面內容會顯示在這裡。",
    mine: "個人",
    team: "團隊",
    more: "更多",
    inbox: "收件匣",
    today: "今天",
    drafts: "草稿",
    starred: "已加星號",
    minutes: "會議記錄",
    members: "成員",
    archive: "封存",
    settings: "設定",
  },
} satisfies FurtherTexts<typeof import("../../demos/sidebar")>;
