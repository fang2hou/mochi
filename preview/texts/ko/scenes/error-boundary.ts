import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    today: "오늘",
    time: "오후 2:00",
    what: "치과 예약",
    retry: "재시도",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/error-boundary")>;
