import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    figures: "숫자",
    figuresNote:
      "그대로인 숫자는 자리를 지키고 바뀐 자릿수만 위아래로 회전합니다.",
    more: "늘리기",
    less: "줄이기",
    going: (count) => `${count}명 참석`,
    price: "합계",
    priceOf: (count) => `₩${(count * 25000).toLocaleString("ko-KR")}`,
    words: "텍스트",
    wordsNote:
      "문구 길이가 달라지면 양옆 텍스트와 버튼도 그에 맞춰 부드럽게 밀려납니다.",
    next: "다음",
    states: [
      "회신 기한 3월 12일",
      "회신 기한 4월 5일",
      "회신 완료",
      "회신 불필요",
    ],
    line: "명령어",
    lineNote: "",
    tool: "도구",
    room: "너비 고정 텍스트",
    align: "정렬",
    body: "본문",
    heading: "제목",
    numbered: "번호 매기기 목록",
    quote: "인용구",
    change: "변경",
    pause: "일시정지",
    resume: "녹음 재개",
    end: "회의 종료",
    recording: "녹음 컨트롤",
    recordingNote:
      "일시정지와 녹음 재개 사이를 오가도 옆에 있는 회의 종료 버튼이 밀리지 않습니다.",
    roomNote:
      "variants에 후보를 주면 최장 폭을 유지해 옆이 안 밀립니다. 클릭 시 바뀝니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/text-morph")>;
