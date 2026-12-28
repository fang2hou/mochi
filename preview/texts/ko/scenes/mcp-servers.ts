import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    search: "페이지 검색",
    remove: "페이지 삭제",
    always: "허용",
    ask: "확인",
    never: "차단",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/mcp-servers")>;
