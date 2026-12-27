import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: "표지를 파란색으로 변경",
    name: "초안",
    after: ["사진 3장 추가", "제목 크기 확대"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/checkpoint")>;
