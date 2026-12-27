import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "여러 사람의 빈 시간 찾기",
    basicNote:
      "칸을 누르거나 드래그해 시간을 고르고, 선택한 블록을 끌거나 방향키로 15분씩 옮길 수 있습니다.",
    length: "회의 시간 길이",
    lengthNote:
      "minutes 동안 전원이 비어 있는 구간만 열립니다. 회의가 짧아지면 고를 수 있는 시간도 늘어납니다.",
    zone: "다른 시간대에 있는 참석자",
    zoneNote:
      "zone을 지정하면 보조 시간축과 심야 구간이 표시됩니다. 근무 시간 외 구간은 away로 표시하세요.",
    loading: "캘린더 불러오는 중",
    loadingNote:
      "loading 상태인 참석자는 일정을 다 불러올 때까지 가능 여부 계산에서 제외됩니다.",
    read: "읽기 전용",
    readNote: "onValueChange를 넘기지 않으면 시간을 선택할 수 없습니다.",
    minutes: "소요 시간",
    half: "30분",
    hour: "1시간",
    anna: "지훈",
    ben: "민수",
    far: "현우",
    farPlace: "베를린",
  },
} satisfies FurtherTexts<typeof import("../../demos/availability")>;
