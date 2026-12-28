import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    bowl: "푸른 사발",
    cup: "돌결 컵",
    pack: "포장 대기",
    way: "배송 중",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/orders")>;
