import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { lunch: "一起吃午餐？", no: "改天", yes: "一起去" },
} satisfies FurtherTexts<typeof import("../../../scenes/button-pair")>;
