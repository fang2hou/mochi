import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    text: ["열쇠는 ", "서연 님", "께 문의하세요."],
    short: "서연",
    name: "김서연",
    place: ["안내 데스크", "3층"],
    phone: ["내선", "8021"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/preview-card")>;
