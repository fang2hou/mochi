import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    failed: "전송 실패",
    again: "재시도",
    lines: [
      "김서연 매니저님,",
      "요청하신 견적서 전달드립니다.",
      "검토 후 의견 부탁드립니다.",
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/error-banner")>;
