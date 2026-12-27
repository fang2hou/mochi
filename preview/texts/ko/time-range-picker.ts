import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    lang: "ko",
    langs: "다국어 표기",
    langsNote:
      "시작 시각을 바꾸면 시간 간격을 유지한 채 종료 시각도 함께 이동합니다. PageUp과 PageDown으로 1시간씩 넘길 수 있습니다.",
    unset: "미선택 상태",
    unsetNote:
      "처음에 비워 두려면 unselected를 전달하고, 열렸을 때 스크롤해 보여 줄 시간대는 range로 지정합니다.",
    scene: "날짜와 시간대",
    sceneNote:
      "Calendar와 함께 배치해 한 패널에서 날짜와 시간을 같이 고를 수 있습니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/time-range-picker")>;
