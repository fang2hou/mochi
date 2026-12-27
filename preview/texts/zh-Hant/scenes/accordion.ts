import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    badge: "識別證不見？",
    badgeAnswer: "請洽櫃檯補辦。",
    leave: "臨時請假？",
    leaveAnswer: "請提前一天申請。",
    costs: "差旅報帳？",
    costsAnswer: "隨當月薪資撥款。",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/accordion")>;
