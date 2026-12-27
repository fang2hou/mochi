import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    caret: "自訂文字游標",
    caretNote: "Caret 會在隨輸入自動增高的欄位中繪製 2 px 寬的文字游標。",
    start: "預計 3月10日正式上線\n2月下旬會先辦兩場客戶說明會。",
    memo: "備忘",
  },
} satisfies FurtherTexts<typeof import("../../demos/caret")>;
