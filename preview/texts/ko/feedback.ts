import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    atRest: "대기",
    workingTitle: "처리 중",
    doneTitle: "완료",
    failedTitle: "실패",
    failedNote: "스크린 리더로 실패를 알리며 바로 다시 누를 수 있습니다.",
    notSaved: "저장 실패",
    thinking: "로딩 점",
    check: "체크 애니메이션",
    states: "상태별 모습",
    statesNote:
      "대기, 처리 중, 완료 상태 전반에서 버튼 너비가 고정되어 옆 컨트롤이 밀리지 않습니다.",
    saveChanges: "변경 사항 저장",
    copy: "복사",
    rewrite: "다시 쓰기",
    alone: "단독 사용",
    drafting: "초안 작성 중",
    working: "처리 중",
    again: "다시 재생",
    scene: "비동기 동작",
    sceneNote:
      "버튼을 클릭하면 스피너와 체크 표시, 완료 시 테두리 점멸 효과를 확인할 수 있습니다.",
    saving: "저장하는 중",
    saved: "저장됨",
    copyMinutes: "회의록 복사",
    copying: "복사하는 중",
    copied: "복사됨",
    summarise: "요약하기",
    writing: "요약하는 중",
    written: "완료",
  },
} satisfies FurtherTexts<typeof import("../../demos/feedback")>;
