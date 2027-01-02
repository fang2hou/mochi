import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    groups: "기본",
    counted: "항목 수 표시",
    disabled: "비활성화",
    scene: "점검 목록",
    groupsNote: "",
    own: "커스텀 트리거",
    ownNote:
      "어떤 버튼이든 트리거로 쓸 수 있습니다. CollapsibleIcon을 넣으면 두 화살표가 열고 닫을 때 방향을 바꿉니다.",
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
    file: "서비스 계약서",
    fileState: "버전 4, 12월 17일 수정",
    by1: "김서연",
    change1: "님이 시작일을 4월 1일로 변경",
    at1: "12월 17일",
    by2: "이지훈",
    change2: "님이 대금 지급을 월말 정산으로 변경",
    at2: "12월 15일",
    by3: "최민준",
    change3: "님이 해지 통보 기한을 60일로 연장",
    at3: "12월 11일",
  },
} satisfies FurtherTexts<typeof import("../../demos/collapsible")>;
