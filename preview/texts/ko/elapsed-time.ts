import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote:
      "고정폭 숫자를 사용하므로 초가 바뀌어도 너비가 흔들리지 않습니다.",
    hours: "1시간 이상",
    stopped: "정지 상태",
    stoppedNote: "종료 시각을 until로 전달하면 해당 시점에 타이머가 멈춥니다.",
    minutes: "분 단위 경과",
    minutesNote:
      "분 단위로만 보여 줄 때는 15초마다 갱신되는 ElapsedMinutes를 사용합니다.",
    languages: "다국어 표기",
    scene: "녹음 타이머",
    sceneNote: "",
    paused: "일시정지됨",
    recording: "녹음 중",
    resume: "이어서 녹음",
    pause: "일시정지",
  },
} satisfies FurtherTexts<typeof import("../../demos/elapsed-time")>;
