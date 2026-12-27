import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    pressed: "토글 항목",
    disabled: "비활성화",
    editor: "편집기 도구 모음",
    editorNote:
      "Tab으로 도구 모음에 들어간 뒤 방향키로 컨트롤 사이를 이동합니다.",
    withInput: "검색창과 링크",
    vertical: "세로 방향",
    format: "서식",
    undo: "실행 취소",
    redo: "다시 실행",
    heading: "제목 2",
    bold: "굵게",
    italic: "기울임꼴",
    strike: "취소선",
    link: "링크",
    bullets: "글머리 기호 목록",
    documents: "문서",
    search: "문서 검색",
    guide: "가이드",
    layout: "정렬",
    left: "왼쪽 정렬",
    center: "가운데 정렬",
    right: "오른쪽 정렬",
  },
} satisfies FurtherTexts<typeof import("../../demos/toolbar")>;
