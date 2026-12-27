import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    emptyTitle: "제목 없는 상태",
    loadingTitle: "불러오는 중",
    narrowTitle: "좁은 너비",
    places: "탐색 경로와 작업 버튼",
    placesNote: "",
    rename: "제목 바로 바꾸기",
    renameNote:
      "제목이나 편집 버튼을 누르면 바로 수정합니다. Enter로 저장하고 Esc로 취소합니다.",
    narrow: "로딩과 좁은 화면",
    narrowNote:
      "공간이 좁아지면 상태 배지가 가려지지 않도록 제목부터 먼저 말줄임 처리됩니다.",
    help: "도움말",
    settings: "설정",
    title: "출시 계획",
    knowledge: "문서",
    switch: "보기 전환",
    all: "전체",
    preparing: "예정",
    untitled: "제목 없음",
    long: "2분기 개발 직군 채용 계획과 온보딩 일정",
    check: "검토 필요",
  },
} satisfies FurtherTexts<typeof import("../../demos/page-header")>;
