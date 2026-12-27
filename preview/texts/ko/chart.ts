import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    bars: "막대 차트",
    barsNote:
      "xKey는 가로축 키를, config는 데이터 계열을 지정하며 Date 값은 페이지 언어에 맞춰 표시됩니다.",
    grouped: "그룹 막대 차트",
    groupedNote:
      "각 계열은 색상과 함께 고유한 패턴으로 구분되며 방향키로 데이터 지점 간에 이동할 수 있습니다.",
    stacked: "누적 막대 차트",
    lines: "선 차트",
    linesNote:
      "선마다 서로 다른 마커가 표시되고 valueFormat에 Intl.NumberFormat 옵션을 전달할 수 있습니다.",
    area: "영역 차트",
    areaNote:
      'style: "currency"를 설정하면 눈금의 큰 금액이 자동으로 축약됩니다.',
    shares: "구성 비율",
    sharesNote: "도넛 옆에 각 항목의 수치와 비율이 함께 표시됩니다.",
    newValues: "값 변경",
    newValuesNote:
      "데이터가 바뀌면 차트를 새로 그리는 대신 각 지점이 기존 위치에서 자연스럽게 이동합니다.",
    inTiles: "요약 카드 내부",
    inRows: "테이블 행 내부",
    belowZero: "음수 값",
    onTheWay: "불러오는 중",
    noData: "데이터 없음",
    oneValue: "단일 값",
    ordersByMonth: "월별 주문 수",
    ordersByChannel: "판매 채널별 주문 수",
    salesByMonth: "월별 매출액",
    replyTime: "평균 응답 시간",
    orders: "주문 수",
    sales: "매출액",
    web: "온라인 몰",
    shop: "오프라인 매장",
    phone: "전화",
    partner: "파트너사",
    chat: "채팅 상담",
    mail: "이메일",
    visitors: "방문자 수",
    returns: "반품 수",
    channel: "채널",
    lastWeeks: "최근 6주",
    balance: "회원 증감",
    showThisYear: "올해 보기",
    showLastYear: "작년 보기",
    toggleLoading: "로딩 상태 전환",
    currency: "KRW",
    scale: 1000,
  },
} satisfies FurtherTexts<typeof import("../../demos/chart")>;
