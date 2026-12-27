import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    post: ["일반 배송", "3일 안에 도착"],
    fast: ["빠른 배송", "내일 오전에 도착"],
    pick: ["직접 수령", "오늘 안내 데스크에서 수령"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/radio-group")>;
