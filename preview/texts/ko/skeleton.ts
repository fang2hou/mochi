import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    preparing: "예정",
    ready: "확정",
    scene: "목록 로딩",
    sceneNote:
      "실제 들어올 행과 컨트롤 크기에 맞춰 스켈레톤 길이를 잡아 두면 데이터가 채워질 때 레이아웃 밀림이 없습니다.",
    show: "실제 내용 보기",
    back: "로딩 상태로 전환",
    compare: "겹쳐서 비교",
    first: "V2 출시 킥오프",
    second: "월간 실적 리뷰",
    third: "3분기 인력 운영 회의",
    sato: "김서연",
    takahashi: "박지훈",
    nakamura: "이수빈",
    textShape: "텍스트 블록",
    rowShape: "목록 행",
    tableShape: "테이블",
    cardShape: "카드",
    chartShape: "차트",
    shapesNote:
      "각 플레이스홀더가 실제 텍스트 높이와 정확히 맞물려 내용이 채워질 때 레이아웃 밀림이 없습니다.",
    slow: "느리게 (1.5초)",
    quick: "즉시",
    page: "로딩 전환 타이밍",
    pageNote:
      "0.12초 안에 불러오면 스켈레톤을 띄우지 않아 깜빡임을 막고, 한 번 표시되면 최소 0.3초 동안 유지됩니다.",
    text: "다음 달 출시에 앞서 견적서 두 가지 안을 먼저 보내기로 했습니다. 비용과 구축 기간 차이를 표로 정리해 금요일까지 참석자 전원에게 공유합니다.",
    people: [
      ["김서연", "영업팀"],
      ["박지훈", "개발팀"],
      ["이수빈", "인사팀"],
    ],
    head: ["할 일", "담당자", "마감일"],
    rows: [
      ["견적서 발송", "김서연", "12월 4일"],
      ["서버 환경 구성", "박지훈", "12월 9일"],
      ["설명회 초대장 발송", "이수빈", "12월 11일"],
      ["계약서 문구 검토", "김서연", "12월 15일"],
    ],
    card: "진행 중",
    cardText:
      "네 가지 할 일 중 두 건을 마쳤습니다. 남은 항목은 각 담당자가 이번 주에 검토해 화요일에 공유합니다.",
    chart: ["7월", "8월", "9월", "10월", "11월", "12월"],
    bar: "개별 막대",
    barNote:
      "Skeleton은 회색 막대이며 width·height·radius로 맞춤 스켈레톤을 조합합니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/skeleton")>;
