import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    statesNote:
      "링에 포인터를 올리거나 누르면 항목별 토큰 사용량이 나타납니다. 80%에서 주황색, 95%에서 빨간색으로 바뀝니다.",
    enough: "여유 있음",
    low: "한도 근접",
    full: "거의 참",
    conversation: "대화 내역",
    files: "첨부 파일",
    instructions: "시스템 지침",
    lowNote:
      "더 이상 쓰지 않는 첨부 파일을 지우면 대화를 더 길게 이어 갈 수 있어요.",
    fullNote:
      "이 예시에서는 다음 답변부터 앱이 이전 메시지를 요약합니다. 원문이 필요하면 필요한 부분을 새 대화에 복사하세요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/context-meter")>;
