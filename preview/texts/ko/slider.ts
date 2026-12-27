import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    withValue: "레이블과 현재 값 표시",
    percent: "백분율",
    disabled: "비활성화",
    volume: "음량",
    share: "비중",
    light: "화면 밝기",
    range: "범위 지정",
    hours: "업무 시간",
    from: "시작 시각",
    to: "종료 시각",
    scene: "글자 크기 조절",
    textSize: "글자 크기",
    text: "읽기 편한 글자 크기로 조절해 보세요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/slider")>;
