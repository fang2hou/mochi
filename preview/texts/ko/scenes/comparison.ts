import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "캐리어",
    small: "기내용",
    large: "장기 여행용",
    weight: "무게",
    smallWeight: "2.1kg",
    largeWeight: "3.6kg",
    days: "수납 분량",
    smallDays: "3일",
    largeDays: "10일",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/comparison")>;
