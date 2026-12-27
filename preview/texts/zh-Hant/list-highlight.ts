import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    current: "包含選取狀態",
    currentNote:
      "將 ListHighlight 放在列表容器的第一個子元素，即可同時處理滑鼠移入與選取項目的底色動畫。",
    hover: "僅滑鼠移入效果",
    hoverNote: "不傳入選取項目時，底色僅會跟隨滑鼠移入顯示。",
    periods: "時間範圍",
    today: "今天",
    yesterday: "昨天",
    week: "過去一週",
    month: "過去一個月",
    all: "全部時間",
  },
} satisfies FurtherTexts<typeof import("../../demos/list-highlight")>;
