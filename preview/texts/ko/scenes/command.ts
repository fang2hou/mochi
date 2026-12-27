import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    query: "회의",
    items: ["회의록 작성", "회의실 예약", "새 회의 만들기"],
    group: "검색 결과",
    shortcutKeys: ["M", "G", "T"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/command")>;
