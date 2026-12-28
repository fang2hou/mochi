import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    house: "호숫가 집",
    nights: "3박",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/holiday-stay")>;
