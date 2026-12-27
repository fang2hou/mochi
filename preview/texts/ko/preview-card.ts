import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    above: "링크 위에 표시",
    beside: "링크 옆에 표시",
    scene: "본문 속 링크",
    sceneNote:
      "포인터를 올리거나 포커스하면 잠시 뒤 열리며, 카드 위에 머무는 동안에는 닫히지 않습니다.",
    person: "김서연",
    personLink: "서연 님",
    planningDept: "기획팀",
    manager: "프로덕트 매니저",
    personNote:
      "요금제 개편안을 다듬고 있으며 화요일 정기 회의에서 전환 일정을 공유할 예정입니다.",
    latest: "최근 회의",
    latestAt: "12월 22일 주간 회의",
    tasks: "할 일",
    threeTasks: "3건, 지연 없음",
    memo: "요금제 개편안",
    document: "문서",
    memoAt: "12월 18일 수정",
    memoNote:
      "연간 할인안 세 가지와 기존 계약 고객의 요금 동결 기간을 비교합니다.",
    author: "작성자",
    comments: "댓글",
    twoOpen: "미해결 2건",
    weekly: "주간 회의",
    meeting: "회의",
    weeklyDay: "매주 화요일",
    weeklyTime: "오전 10:00~10:45",
    lessNote:
      "긴 제목은 두 줄에서 말줄임 처리되며, 비워 둔 영역은 빈틈 없이 붙습니다.",
    longTitle: "긴 제목",
    minutes: "회의록",
    minutesTitle:
      "회의록: 기존 계약 고객의 신규 요금제 전환 방안과 안내 일정 (2026년 하반기)",
    noText: "본문 생략",
    noFacts: "메타데이터 생략",
    colleague: "박지훈",
    support: "고객지원팀",
    titleOnly: "제목만 표시",
    noMark: "아이콘 생략",
    term: "요금 동결",
    termNote:
      "요금이 인상된 뒤에도 기존 고객에게 이전 요율을 그대로 유지해 주는 기간입니다.",
    weeklyNote:
      "지난주에는 전환 절차를 점검했고, 이번 주에는 고객 지원 담당을 정합니다.",
    guests: "참석자",
    six: "6명",
    nextOne: "다음 일정",
    nextAt: "12월 29일",
    p1: "논의 끝에 ",
    p2: "이 정리한 ",
    p3: "의 2안으로 진행하기로 했습니다. 기존 계약 조건은 다음 ",
    p4: "에서 확정하고 당일에 관련 팀에 안내합니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/preview-card")>;
