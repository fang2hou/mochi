import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    photo: "頂樓露台.jpg",
    plan: "平面圖.pdf",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/files")>;
