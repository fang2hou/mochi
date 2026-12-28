import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    reduced: "할인가",
    reducedNote:
      "스크린 리더가 현재 가격과 이전 가격을 구분해 읽어 주며 법적 표기 문구가 필요할 때는 beforeLabel을 설정합니다.",
    from: "시작 가격",
    per: "단위당 가격",
    perMonth: "1개월당",
    perWeight: "100g당",
    coffee: "원두 250g",
    sizes: "크기",
    plan: "월간 및 연간 결제",
    period: "결제 주기",
    monthly: "월간",
    yearly: "연간",
    currency: "KRW",
    low: 68000,
    high: 85000,
    bag: 15000,
    weight: 6000,
    seat: 12000,
    seatYearly: 10000,
  },
} satisfies FurtherTexts<typeof import("../../demos/price")>;
