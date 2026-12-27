import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "제시간에 끝나는 회의",
    text: "회의가 끝난 뒤 무엇이 달라져야 하는지 한 문장으로 적어 보세요.",
    mark: "회의가 끝난 뒤 무엇이 달라져야 하는지",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/prose")>;
