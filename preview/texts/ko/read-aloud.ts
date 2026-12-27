import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    scene: "소리 내어 읽기",
    sceneNote:
      "중지 버튼이 생길 때 옆 아이콘이 밀리지 않도록 ReadAloud는 MessageActions의 맨 끝에 두세요. 이 데모는 실제 소리를 재생하지 않고 6초 뒤에 완료됩니다.",
    answer:
      "금요일 오후 3시부터 대회의실이 비어 있어요. 참석 인원을 알려 주시면 바로 예약해 드릴게요.",
    states: "상태",
    disabled: "비활성화",
  },
} satisfies FurtherTexts<typeof import("../../demos/read-aloud")>;
