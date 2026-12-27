import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    lazy: "지연 로딩",
    lazyNote:
      "버튼에 마우스를 올리는 순간 편집기를 미리 불러오므로, 클릭했을 때 스켈레톤 깜빡임 없이 바로 열립니다.",
    write: "여기에 내용을 입력하세요.",
    closed: "편집기가 닫혀 있습니다.",
    close: "닫기",
    edit: "편집",
  },
} satisfies FurtherTexts<typeof import("../../demos/lazy-module")>;
