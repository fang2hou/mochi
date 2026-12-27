import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    way: "배송 진행 단계",
    wayNote:
      "current는 현재 머물러 있는 단계이며, 그 앞 단계는 모두 완료로 표시됩니다.",
    moving: "단계 이동",
    move: "다음 단계",
    restart: "처음부터",
    cancelled: "주문 취소",
    label: "배송 현황",
    ordered: "주문 완료",
    packed: "상품 준비",
    shipped: "배송 중",
    delivered: "배송 완료",
    orderedAt: "1월 19일",
    packedAt: "1월 20일",
    shippedAt: "1월 20일",
    deliveredAt: "1월 21일",
    withFacts: "주문 정보 함께 표시",
    number: "주문번호",
    arrival: "도착 예정",
    sendTo: "배송지",
    address: "서울특별시 마포구 성미산로 42, 302호",
  },
} satisfies FurtherTexts<typeof import("../../demos/parcel-track")>;
