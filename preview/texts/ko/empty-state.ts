import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    forms: "아이콘과 제목",
    titleOnly: "제목만 표시",
    loading: "불러오는 상태",
    searching: "문서 검색 중…",
    documents: "문서",
    none: "아직 문서가 없습니다",
    noneText: "새로 만들거나 가져온 문서가 여기에 표시됩니다.",
    importIt: "가져오기",
    create: "새 문서",
    results: "검색 결과",
    noMatch: "“견적서”와 일치하는 문서가 없습니다",
    nothing: "항목 없음",
  },
} satisfies FurtherTexts<typeof import("../../demos/empty-state")>;
