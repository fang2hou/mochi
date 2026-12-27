import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    rooms: ["玉山", "樟樹", "松林"],
    seats: ["8 人座", "4 人座", "12 人座"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/carousel")>;
