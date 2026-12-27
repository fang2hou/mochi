import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    name: "相片空間",
    left: "剩餘 5 GB",
    little: "剩餘 1 GB",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/meter")>;
