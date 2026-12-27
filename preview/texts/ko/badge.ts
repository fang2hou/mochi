import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    sizes: "크기",
    tones: "톤",
    tonesNote:
      "배지는 읽기 전용 상태 전용입니다. 태그에는 칩을, 동작에는 버튼을 사용하세요.",
    draft: "초안",
    selected: "선택됨",
    done: "완료",
    check: "검토 필요",
    expired: "만료됨",
    failed: "실패",
    ai: "AI 제안",
    withIcon: "아이콘 포함",
    withIconNote: "",
    saved: "저장됨",
    left3: "3개 남음",
    recording: "녹음 중",
    scene: "목록에서 상태 표시",
    sceneNote: "상태 배지는 한눈에 훑어보기 쉽도록 행 오른쪽 끝에 배치합니다.",
    task1: "견적서 금액 재확인",
    task2: "다음 회의 일정 잡기",
    task3: "출시 일정 공유",
    overdue: "2일 지남",
  },
} satisfies FurtherTexts<typeof import("../../demos/badge")>;
