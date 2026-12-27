import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: [
    ["明年度計畫", "雅筑，今天早上"],
    ["辦公室搬遷", "昨天"],
    ["新人訓練講義", "12月5日"],
    ["新座位表", "12月1日"],
  ],
} satisfies FurtherTexts<typeof import("../../../scenes/list")>;
