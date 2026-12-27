import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    groups: "기본",
    counted: "항목 수 표시",
    disabled: "비활성화",
    scene: "점검 목록",
    groupsNote: "",
    own: "커스텀 트리거",
    ownNote: "원하는 버튼을 트리거로 전달하세요.",
    list: "점검 목록",
    contract: "계약 사항",
    c1: "계약 시작일 확인",
    c2: "대금 지급 조건",
    c3: "해지 조건",
    running: "운영",
    r1: "담당자 연락처",
    r2: "장애 접수 방법",
    other: "기타",
    nothing: "아직 항목이 없습니다",
    count: (count) => String(count),
    history: "변경 이력",
    historyText:
      "12월 17일에 김서연 님이 시작일을 변경했고, 12월 15일에 박지훈 님이 대금 지급 조건을 추가했습니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/collapsible")>;
