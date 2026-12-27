import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote: "현재 보고 있는 항목에는 current를 전달합니다.",
    grouped: "그룹 구분",
    counted: "개수 표시",
    framed: "헤더와 푸터",
    searched: "검색 포함",
    narrowNote:
      "화면이 breakpoint보다 좁아지면 드로어로 전환되고, 페이지를 고르면 자동으로 닫힙니다.",
    hiding: "접기와 너비 조절",
    hidingNote:
      "collapsible을 전달하면 트리거나 Cmd+B로 접고 펼칠 수 있고, resizable을 더하면 가장자리를 끌어 너비를 조절합니다.",
    whole: "앱 전체 레이아웃",
    wholeNote:
      "storageKey를 지정하면 다시 방문했을 때도 사이드바 너비와 접힘 상태가 유지됩니다.",
    narrow: "좁은 화면",
    navigation: "노트",
    notes: "노트",
    search: "페이지 검색",
    none: "검색 결과 없음",
    person: "김서연",
    page: "선택한 페이지가 여기에 표시됩니다.",
    mine: "내 문서",
    team: "팀",
    more: "더 보기",
    inbox: "수신함",
    today: "오늘",
    drafts: "임시 보관",
    starred: "중요",
    minutes: "회의록",
    members: "멤버",
    archive: "보관함",
    settings: "설정",
  },
} satisfies FurtherTexts<typeof import("../../demos/sidebar")>;
