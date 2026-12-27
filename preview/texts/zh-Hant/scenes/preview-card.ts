import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    text: ["鑰匙請找", "雅筑", "拿。"],
    short: "雅筑",
    name: "許雅筑",
    place: ["總務櫃檯", "3 樓"],
    phone: ["分機", "8021"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/preview-card")>;
