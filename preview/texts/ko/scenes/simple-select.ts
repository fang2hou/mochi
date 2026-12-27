import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    sizes: ["레귤러", "라지"],
    drinks: [
      ["녹차", "₩3,500", "₩4,000"],
      ["라떼", "₩4,500", "₩5,000"],
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/simple-select")>;
