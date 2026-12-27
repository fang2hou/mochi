import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    playing: "녹음 재생",
    playingNote:
      "이 예시에서는 실제 음성 대신 타이머가 돌아갑니다. 오디오를 연결할 때는 position에 () => audio.currentTime * 1000을 넘깁니다.",
    hearing: "실시간 받아쓰기",
    hearingNote:
      "변환된 지점을 heardMs로 넘기면 그 위치까지만 텍스트와 표시가 나타납니다.",
    gap: "알아들을 수 없는 구간",
    wave: "파형만 표시",
    label: "꽃집 통화 녹음",
    one: "테이블 열두 개에 올릴 꽃장식이 필요합니다.",
    two: "식사 자리라 향이 너무 강한 꽃은 빼 주세요.",
    three: "그리고 네 시 전까지는 세팅이 끝나야 합니다.",
    tables: "테이블 12개",
    smell: "강한 향 제외",
    time: "16시 전 세팅",
    again: "처음부터",
  },
} satisfies FurtherTexts<typeof import("../../demos/recording")>;
