import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote:
      "폴더를 클릭하면 접힙니다. 클릭 핸들러를 넘기지 않으면 파일 행은 읽기 전용으로만 표시됩니다.",
    open: "파일 클릭 동작",
    openNote:
      "클릭 핸들러를 전달해 파일을 선택했을 때 변경 비교 화면이나 미리보기를 엽니다.",
    opened: "열림",
    nothing: "아직 연 파일이 없습니다.",
    title: "제목 지정",
    heading: "변경된 파일",
    contract: "계약서/2027/용역 계약서.docx",
    secrecy: "계약서/2027/비밀유지계약서 타래모루 수정본 v4.docx",
    minutes: "회의록/12월 주간 회의.md",
    draft: "회의록/12월 주간 회의 초안.md",
    month: "이번 달 매출.xlsx",
  },
} satisfies FurtherTexts<typeof import("../../demos/file-changes")>;
