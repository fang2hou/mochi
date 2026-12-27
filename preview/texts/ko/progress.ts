import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    labelled: "레이블과 수치 표시",
    empty: "0% 상태",
    barely: "0% 직후",
    complete: "완료",
    unknown: "진행률 미정",
    tones: "톤",
    importing: "가져오기 진행률",
    edges: "경계 상태",
    edgesNote:
      "0%, 0에 가까운 값, 100%, 진행률을 알 수 없는 로딩 상태를 모두 자연스럽게 표현합니다.",
    loading: "불러오기 진행률",
    scene: "파일 가져오기",
    sceneNote:
      "숫자가 바뀌어도 카운터 너비가 일정하게 유지되어 레이아웃 밀림이 생기지 않습니다.",
    files: "파일 가져오는 중",
    done: (done, all) => `${all}개 중 ${done}개`,
    back: "이전 단계",
    forward: "다음 단계",
  },
} satisfies FurtherTexts<typeof import("../../demos/progress")>;
