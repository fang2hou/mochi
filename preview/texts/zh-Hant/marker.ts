import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    busy: "執行中狀態",
    action: "附帶操作按鈕",
    notes: "附帶圖示",
    notesNote: "用來標示對話串中的事件、時間或段落分隔，與雙方的對話訊息區隔。",
    busyNote: "進行中的標記會顯示微光動畫，並向螢幕報讀軟體播報狀態更新。",
    read: "已讀取 3 個檔案",
    joined: "許雅筑已加入對話",
    working: "正在查詢行事曆",
    condensing: "正在摘要先前的對話內容",
    stopped: "已停止產生回覆",
    again: "再試一次",
    lines: "分隔線與時間標記",
    unread: "以下未讀",
    saved: "已儲存",
    scene: "用於對話串中",
    question: "星期五 14:00 有空的會議室嗎？",
    checking: "正在查詢會議室",
    checked: "已查詢會議室",
    answer: "大會議室已經被訂走了，不過 2 樓會議室 14:00 到 16:00 有空。",
  },
} satisfies FurtherTexts<typeof import("../../demos/marker")>;
