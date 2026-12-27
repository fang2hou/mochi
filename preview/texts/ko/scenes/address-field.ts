import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    path: ["도쿄도", "시부야구", "진구마에"],
    names: ["진난", "진구마에", "시부야", "요요기", "에비스"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/address-field")>;
