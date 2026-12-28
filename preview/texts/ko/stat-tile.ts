import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    compared: "전월 대비 변화",
    comparedNote:
      "better는 증가와 감소 중 어느 쪽이 긍정적인지 지정합니다. 생략하면 변화가 중립으로 표시됩니다.",
    orders: "주문 수",
    returns: "반품 수",
    visitors: "방문자 수",
    since: "전월 대비",
    basic: "기본",
    main: "핵심 지표 강조",
    noted: "보조 설명 포함",
    long: "긴 수치",
    loading: "불러오는 중",
    mainNote:
      "그룹 안에서 가장 중요한 지표 하나에만 primary를 전달해 강조하세요.",
    loadingNote:
      "불러오는 동안에도 타일 높이가 유지되어 주변 요소가 밀리지 않습니다.",
    figures: "지표 묶음",
    month: "이번 달",
    made: "작성 문서",
    items: "건",
    time: "사용 시간",
    change: "12% 증가",
    hours: "시간",
    cost: "이용 요금",
    toggle: "로딩 전환",
    spent: "₩124,000",
  },
} satisfies FurtherTexts<typeof import("../../demos/stat-tile")>;
