import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    emptyTitle: "空白狀態",
    hint: "輸入會議標題",
    click: "點擊直接編輯",
    clickNote:
      "點擊即可原位修改，不會造成版面位移；按 Enter 或點擊外部儲存，按 Esc 取消。",
    title: "標題",
    wraps: "多行文字",
    name: "會議標題",
    kickoff: "V2 上線啟動會",
    point: "待確認事項",
    question: "確認預計上線日期、工程交接時程，以及與既有系統的串接方式。",
    selection: "文字選取範圍",
    selectionNote: "選取文字時會顯示圓角底色，取代瀏覽器預設的直角方框。",
    agenda: "討論主題",
    plans: "檢視第 3 季團隊編制與職缺需求",
  },
} satisfies FurtherTexts<typeof import("../../demos/inline-edit")>;
