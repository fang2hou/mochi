import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    pressed: "切換狀態按鈕",
    disabled: "停用",
    editor: "編輯器工具列",
    editorNote: "按 Tab 進入工具列後，可用方向鍵在各個控制項之間移動。",
    withInput: "搭配輸入框與連結",
    vertical: "垂直排列",
    format: "文字格式",
    undo: "復原",
    redo: "重做",
    heading: "標題 2",
    bold: "粗體",
    italic: "斜體",
    strike: "刪除線",
    link: "連結",
    bullets: "項目符號清單",
    documents: "文件",
    search: "搜尋文件",
    guide: "使用指南",
    layout: "對齊方式",
    left: "靠左對齊",
    center: "置中對齊",
    right: "靠右對齊",
  },
} satisfies FurtherTexts<typeof import("../../demos/toolbar")>;
