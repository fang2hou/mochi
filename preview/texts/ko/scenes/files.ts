import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    photo: "옥상 테라스.jpg",
    plan: "평면도.pdf",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/files")>;
