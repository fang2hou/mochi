import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote:
      "태그나 속성, 적용 중인 필터에는 칩을 쓰고, 짧은 상태 표시에는 배지를 씁니다.",
    tones: "톤",
    before: "회의 전",
    guests: "참석자",
    client: "고객사",
    logged: "기록됨",
    unsaved: "저장 안 됨",
    three: "3건",
    ai: "AI 제안",
    deeper: "차분한 배경 위",
    leading: "앞쪽 아이콘",
    loggedAt: "오후 2:32 기록",
    trailing: "뒤쪽 요소",
    name: "김서연",
    scene: "저장 상태 전환",
    sceneNote: "문서 제목을 클릭하면 저장 상태가 순서대로 바뀝니다.",
    title: "4분기 실적 리뷰",
    editing: "편집 중",
    saving: "저장 중",
    saved: "저장됨",
  },
} satisfies FurtherTexts<typeof import("../../demos/chip")>;
