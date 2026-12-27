import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote:
      "기본 설정에서는 항목을 하나만 고를 수 있고, 선택된 항목을 다시 클릭하면 해제됩니다.",
    several: "다중 선택",
    withCount: "건수 표시",
    withIcon: "아이콘 포함",
    joined: "연결된 막대 형태",
    joinedNote: "joined를 전달하면 여러 토글이 하나의 막대로 이어집니다.",
    scene: "텍스트 서식 도구",
    kind: "분류",
    customer: "고객사",
    product: "제품",
    person: "담당자",
    term: "용어",
    format: "글자 서식",
    bold: "굵게",
    italic: "기울임꼴",
    underline: "밑줄",
    strike: "취소선",
    sentence: "선택한 서식이 이 문장에 바로 적용됩니다.",
    disabled: "비활성화",
  },
} satisfies FurtherTexts<typeof import("../../demos/toggle-group")>;
