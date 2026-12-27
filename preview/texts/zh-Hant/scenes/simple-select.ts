import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    sizes: ["中杯", "大杯"],
    drinks: [
      ["紅茶", "NT$35", "NT$45"],
      ["拿鐵", "NT$65", "NT$80"],
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/simple-select")>;
