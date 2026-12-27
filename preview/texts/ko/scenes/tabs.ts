import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "회의",
    plan: "일정",
    people: "참석자",
    items: [
      ["10:00", "오프닝"],
      ["10:15", "시안 공유"],
      ["11:00", "질의응답"],
    ],
    names: ["서연", "지훈", "수빈"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/tabs")>;
