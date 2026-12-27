import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    first: "솔잎포인트",
    second: "여울리워드",
    shop: "초록담장마트",
    level: "실버",
    link: "카드 연동",
    points: 3200,
    worth: 3200,
    currency: "KRW",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/member-card")>;
