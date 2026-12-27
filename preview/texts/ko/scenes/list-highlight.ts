import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { day: ["아침 회의", "점심 식사", "커피 타임"] },
} satisfies FurtherTexts<typeof import("../../../scenes/list-highlight")>;
