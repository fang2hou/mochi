import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    market: "태성마트",
    drug: "코스모아",
    airline: "대양항공 패스",
    level: "실버",
    country: "KR",
    number: "2906284017359462",
    link: "카드 연동",
    points: 3200,
    worth: 3200,
    currency: "KRW",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/member-card")>;
