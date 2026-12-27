import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "결제 금액 내역",
    changed: "바뀐 합계 비교",
    changedNote:
      "배송 방법을 바꿨을 때처럼 이전 금액을 함께 보여 주려면 before에 이전 합계를 넘깁니다.",
    several: "여러 상품 주문",
    severalNote:
      "합계 아래의 note에는 추후 적립되는 혜택이나 별도로 결제되는 항목을 적습니다.",
    lamp: "미니 돔",
    lampNote: "세이지, 1개",
    lampPrice: "₩45,000",
    bulb: "여분 전구",
    bulbNote: "전구색, 2개",
    bulbPrice: "₩12,000",
    shipping: "배송비",
    shippingPrice: "₩3,000",
    fast: "당일 특급배송",
    fastPrice: "₩7,000",
    tax: "선물 포장",
    taxPrice: "₩2,000",
    taxPriceSeveral: "₩3,000",
    sum: "₩50,000",
    fastSum: "₩54,000",
    severalSum: "₩63,000",
    points: "배송 완료 후 적립금 ₩1,800이 지급됩니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/order-summary")>;
