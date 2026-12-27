import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    lamp: "탁상 스탠드",
    note: "세이지",
    price: "₩45,000",
    shipping: "배송비",
    shippingPrice: "₩3,000",
    free: "무료",
    sum: "₩48,000",
    freeSum: "₩45,000",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/order-summary")>;
