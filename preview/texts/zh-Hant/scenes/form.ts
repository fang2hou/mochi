import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    name: "姓名",
    nameValue: "陳怡君",
    bring: "我會帶",
    bringValue: "檸檬塔",
    send: "我會出席",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/form")>;
