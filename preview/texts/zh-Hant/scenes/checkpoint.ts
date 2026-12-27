import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: "將封面改為藍色",
    name: "初稿",
    after: ["新增 3 張照片", "放大標題字級"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/checkpoint")>;
