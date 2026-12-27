import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    reload: "새로고침",
    each: "기본 지원 언어",
    eachNote:
      "컴포넌트 내장 문구는 한국어, 영어, 일본어, 중국어, 프랑스어를 지원하며 날짜 표기 형식도 언어에 맞게 바뀝니다.",
    change: "언어 변경하기",
    changeNote:
      "앱 전체를 UiTextProvider로 감싸 언어를 한 번에 지정하거나, 개별 컴포넌트의 prop으로 특정 문구만 덮어쓸 수 있습니다.",
    language: "언어",
    one: "개별 문구 덮어쓰기",
    without: "Provider 없이 사용",
  },
} satisfies FurtherTexts<typeof import("../../demos/ui-text")>;
