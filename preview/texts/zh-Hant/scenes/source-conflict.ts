import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    question: "晚餐有幾位？",
    list: "名單",
    call: "通話",
    twelve: "12 位",
    fifteen: "15 位",
    use: "採用",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/source-conflict")>;
