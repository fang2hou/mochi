import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    before: "초대장을 보내기 전",
    beforeNote:
      "비어 있는 사람은 조용히 표시되고 busy, off, night 상태만 눈에 띄게 드러납니다.",
    answers: "실시간 응답 확인",
    answersNote:
      "응답 상태가 바뀌면 제자리에서 자연스럽게 전환되며 스크린 리더에도 전달됩니다.",
    note: "메모가 달린 응답",
    noteNote: "note가 있으면 도시와 현지 시각 자리에 대신 표시됩니다.",
    again: "다시 요청",
    priya: "김서연",
    grace: "박지훈",
    daniel: "이민수",
    mateo: "정현우",
    here: "서울",
    london: "샌프란시스코",
    tokyo: "베를린",
    hereTime: "화 15:00",
    londonTime: "월 22:00",
    tokyoTime: "화 07:00",
    leaves: "30분 뒤에 먼저 일어나야 합니다",
  },
} satisfies FurtherTexts<typeof import("../../demos/attendee-list")>;
