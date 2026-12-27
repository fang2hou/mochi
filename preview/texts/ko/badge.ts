import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    sizes: "크기",
    tones: "톤",
    tonesNote:
      "앞쪽 점이 톤을 나타내며 배지는 상태만 표시하므로, 태그에는 Chip을, 동작에는 Button을 씁니다.",
    draft: "초안",
    selected: "선택됨",
    done: "완료",
    check: "검토 필요",
    expired: "만료됨",
    ai: "AI 제안",
    withIcon: "아이콘 포함",
    withIconNote: "점 대신 아이콘을 넣으면 해당 톤의 색상이 적용됩니다.",
    saved: "저장됨",
    left3: "3개 남음",
    recording: "녹음 중",
    scene: "목록에서 상태 표시",
    sceneNote: "상태 배지는 한눈에 훑어보기 쉽도록 행 오른쪽 끝에 배치합니다.",
    task1: "견적서 금액 재확인",
    task2: "다음 회의 일정 잡기",
    task3: "출시 일정 공유",
    overdue: "2일 지남",
    numberOnly: "숫자만 표시",
    unread: "읽지 않음",
  },
} satisfies FurtherTexts<typeof import("../../demos/badge")>;
