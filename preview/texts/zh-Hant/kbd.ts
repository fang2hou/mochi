import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    combined: "組合鍵",
    one: "單一按鍵",
    scene: "快捷鍵一覽",
    sceneNote: "傳入 mod 時，在 Apple 裝置會顯示 ⌘，其他平台則顯示 Ctrl。",
    open: "開啟搜尋",
    undo: "復原",
    redo: "重做",
    up: "將段落上移",
    close: "關閉",
  },
} satisfies FurtherTexts<typeof import("../../demos/kbd")>;
