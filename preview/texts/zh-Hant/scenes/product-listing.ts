import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    save: "加入收藏",
    sweater: "小羊毛毛衣",
    shirt: "牛津布襯衫",
    beanie: "羅紋針織帽",
    currency: "TWD",
    prices: [2380, 1680, 790],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/product-listing")>;
