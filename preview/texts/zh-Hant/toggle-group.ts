import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote: "預設為單選，再次點擊已選取的項目即可取消選取。",
    several: "多選",
    withCount: "顯示數量",
    withIcon: "搭配圖示",
    joined: "相連按鈕列",
    joinedNote: "傳入 joined 讓整組切換按鈕連成同一條控制列。",
    scene: "文字格式工具列",
    kind: "類型",
    customer: "客戶",
    product: "產品",
    person: "成員",
    term: "專有名詞",
    format: "文字樣式",
    bold: "粗體",
    italic: "斜體",
    underline: "底線",
    strike: "刪除線",
    sentence: "這段文字會即時套用上方選取的格式。",
    disabled: "停用",
  },
} satisfies FurtherTexts<typeof import("../../demos/toggle-group")>;
