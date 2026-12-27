import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    change: "변경",
    align: "정렬",
    alignNote:
      "가장 긴 텍스트에 맞춰 컨테이너 너비가 고정됩니다. 버튼을 눌러 값을 바꿔 보세요.",
    body: "본문",
    heading: "제목",
    numbered: "번호 매기기 목록",
    quote: "인용구",
    scene: "녹음 컨트롤",
    sceneNote:
      "일시정지와 녹음 재개 사이를 오가도 옆에 있는 회의 종료 버튼이 밀리지 않습니다.",
    pause: "일시정지",
    resume: "녹음 재개",
    end: "회의 종료",
  },
} satisfies FurtherTexts<typeof import("../../demos/stable-width-text")>;
