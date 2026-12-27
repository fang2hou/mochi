import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "高雄出差",
    items: [
      ["高鐵", "NT$2,980"],
      ["住宿", "NT$3,200"],
    ],
    total: ["合計", "NT$6,180"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/drawer")>;
