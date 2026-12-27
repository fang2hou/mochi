import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    checkout: "주문 결제",
    checkoutNote:
      "차감 항목은 위에서 아래 순서로 적용됩니다. 각 항목에서 빠지는 금액과 남은 결제 금액은 takeOff로 계산합니다.",
    part: "포인트 일부 사용",
    partNote: "한 번에 사용할 수 있는 최소 포인트 단위는 step으로 정합니다.",
    inFull: "기프트카드로 전액 결제",
    advice: "차감 내역을 항목별로 보여 주기",
    adviceDo: "각 항목에서 얼마가 빠지고 얼마가 남는지 줄마다 보여 줍니다.",
    adviceDont: "결제 금액만 바뀌면 왜 그 금액이 되었는지 알기 어렵습니다.",
    payment: "결제",
    codeName: "프로모션 코드",
    pointsName: "태성포인트",
    pointsNote: "보유 3,200P",
    giftName: "기프트카드",
    giftNote: "잔액 ₩20,000",
    pay: "{amount} 결제",
    code: "WINTER3000",
    country: "KR",
    method: "card",
    currency: "KRW",
    total: 38000,
    coupon: 3000,
    points: 3200,
    pointWorth: 1,
    pointStep: 100,
    somePoints: 1000,
    gift: 20000,
  },
} satisfies FurtherTexts<typeof import("../../demos/order-savings")>;
