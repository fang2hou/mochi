import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote:
      "메뉴가 하나 열려 있는 동안 포인터나 좌우 화살표 키로 이웃한 메뉴를 바로 열 수 있습니다.",
    choices: "체크박스와 라디오 항목",
    disabled: "비활성화",
    commands: "문서 명령",
    file: "파일",
    edit: "편집",
    view: "보기",
    zoom: "배율",
    help: "도움말",
    newDocument: "새 문서",
    open: "열기…",
    export: "내보내기",
    plainText: "일반 텍스트",
    print: "인쇄…",
    undo: "실행 취소",
    redo: "다시 실행",
    cut: "잘라내기",
    copy: "복사",
    paste: "붙여넣기",
    shortcuts: "키보드 단축키",
    contact: "지원 문의",
    ruler: "눈금자",
    outline: "문서 개요",
    pageSize: "용지 크기",
  },
} satisfies FurtherTexts<typeof import("../../demos/menubar")>;
