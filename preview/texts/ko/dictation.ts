import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    asking: "마이크 권한 요청",
    listening: "듣는 중",
    refused: "권한 거부됨",
    silent: "음성이 감지되지 않음",
    broken: "연결 끊김",
    sample: "내일 쓸 회의실 하나 예약해 주세요.",
    scene: "실시간 음성 입력",
    sceneNote:
      "확정 전 어절은 흐리게 표시되며 전송하기 전에 텍스트를 수정할 수 있습니다. 이 데모는 실제 음성을 녹음하지 않습니다.",
    pieces: [
      ["금요일 오후에"],
      [" 회의실", " 회이실"],
      [" 비어 있는지"],
      [" 확인해"],
      [" 주세요."],
    ],
    states: "상태",
    statesNote:
      "받아쓰기가 중간에 끊기더라도 이미 변환된 텍스트는 입력창에 그대로 남습니다.",
    heard: "입력 도중 끊김",
  },
} satisfies FurtherTexts<typeof import("../../demos/dictation")>;
