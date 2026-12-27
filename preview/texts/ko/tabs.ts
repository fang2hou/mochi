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
      "탭에 fill 속성을 지정하면 패널의 전체 너비를 고르게 나누어 쓰며, 가장자리의 핸들을 드래그해 변화를 확인할 수 있습니다.",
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
    tabsRoom: "여유 공간에 맞춘 표시",
    tabsRoomNote:
      "선택한 항목의 작업 버튼이 나타나면 탭이 스스로 아이콘으로 줄어듭니다.",
    selectAll: "전체 선택",
    archive: "보관",
    remove: "삭제",
    mails: "메시지",
    inbox: "받은편지함",
    unread: "안 읽음",
    sent: "보낸편지함",
    inboxText: "서연 님이 다음 주 디자인 리뷰 일정표를 보내왔습니다.",
    unreadText: "민수 님이 새 아이콘 시안과 피드백 문서를 공유했습니다.",
    sentText: "재무팀에 지난달 출장 경비 정산 내역을 전달했습니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/tabs")>;
