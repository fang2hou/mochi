import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    shortNames: "짧은 이름",
    shortIcons: "아이콘으로 축약",
    shortening: "축약 조건",
    listShort: "체크",
    talkShort: "대화",
    sizes: "크기",
    basic: "기본",
    basicNote:
      "Tab 키로 탭 목록에 포커스를 둔 뒤 좌우 방향키로 탭을 전환합니다.",
    switch: "보기 전환",
    withDisabled: "비활성화된 탭 포함",
    scene: "사이드 패널",
    sceneNote:
      "탭이 패널 전체 너비에 맞춰 채워집니다. 오른쪽 아래 모서리를 드래그해 크기를 조절해 보세요.",
    info: "회의 상세 정보",
    list: "체크리스트",
    listText:
      "출시 일정 확정, 파트별 담당자 지정, 기존 사내 도구와의 연동 범위까지 세 가지를 확인해야 합니다.",
    digest: "핵심 요약",
    digestText:
      "다음 달 출시에 앞서 두 가지 견적 안을 먼저 전달하기로 합의했습니다.",
    talk: "대화 기록",
    talkText:
      "“먼저 실제 사용자 의견부터 들어 보시죠.”라는 말로 회의를 시작했습니다.",
    memo: "메모",
    memoText: "다음 정기 회의에는 개발팀도 함께 부르기로 함.",
    three: "출시 전에 확정해야 할 항목이 세 가지 있습니다.",
    later: "핵심 요약은 회의가 끝난 뒤에 생성됩니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/tabs")>;
