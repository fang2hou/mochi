import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    read: "平均評分",
    readNote:
      "星級會以半顆星為單位四捨五入，傳入count時會在旁邊顯示精確平均分。",
    single: "單則評價",
    give: "給予評分",
    howWas: "這件襯衫穿起來如何？",
    sizes: "尺寸",
    none: "尚無評分",
    disabled: "停用",
    shirt: "亞麻襯衫",
  },
} satisfies FurtherTexts<typeof import("../../demos/rating")>;
