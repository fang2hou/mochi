import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    total: "최종 결제액 기준 정렬",
    totalNote:
      "표시 가격과 세부 비용을 넘기면 상품가가 아니라 최종 결제액이 가장 낮은 판매처가 맨 위에 옵니다.",
    notes: "도착 예정일 표시",
    gone: "품절 처리",
    goneNote:
      "gone에 선택할 수 없는 이유를 넘기면 해당 판매처가 맨 아래로 내려갑니다.",
    label: "판매처 세 곳의 책상 스탠드 가격",
    lampStore: "조명공방",
    market: "한결마켓",
    home: "리빙숲",
    shipping: "배송비",
    tax: "안전 포장비",
    tomorrow: "내일 도착",
    friday: "금요일 도착",
    soldOut: "품절",
    prices: { lampStore: 45000, market: 43000, home: 48000 },
    shippings: { lampStore: 2500, market: 6000, home: 3000 },
    taxes: { lampStore: 1500, market: 1500, home: 1500 },
    write: (amount) =>
      amount < 0
        ? `−₩${(-amount).toLocaleString("ko-KR")}`
        : `₩${amount.toLocaleString("ko-KR")}`,
  },
} satisfies FurtherTexts<typeof import("../../demos/price-offers")>;
