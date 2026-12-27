import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    lazy: "預先延遲載入",
    lazyNote:
      "滑鼠移入按鈕時即預先載入編輯器模組，點擊後可立即開啟，不會閃過載入骨架。",
    write: "在這裡開始輸入內容。",
    closed: "編輯器已關閉。",
    close: "關閉",
    edit: "編輯",
  },
} satisfies FurtherTexts<typeof import("../../demos/lazy-module")>;
