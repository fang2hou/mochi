import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    comment: "數到400顆星，公車就開了。",
    answer: "可以引用您的話嗎？",
    like: "讚",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/comments")>;
