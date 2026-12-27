import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { lunch: "같이 점심?", no: "다음에", yes: "좋아요" },
} satisfies FurtherTexts<typeof import("../../../scenes/button-pair")>;
