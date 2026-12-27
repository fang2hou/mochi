import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    mark: "서연",
    name: "김서연",
    first: "금요일 회의 시간이",
    second: "오후 3시로 바뀌었어요.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/skeleton")>;
