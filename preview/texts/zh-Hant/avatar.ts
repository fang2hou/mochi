import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    image: "照片頭像",
    tones: "色調",
    sizes: "尺寸",
    sizesNote:
      "提供 48、36、32、28 與 24 px 五種尺寸，圓角半徑與同高度的按鈕一致。",
    names: "姓名縮寫",
    tonesNote: "",
    failed: "圖片載入失敗時",
    scene: "頭像群組",
    sceneNote: "",
    review: "每月營運檢討",
    six: "6 位出席者",
    guests: "出席者",
    others: "另外 3 位",
    sato: "許雅筑",
    takahashi: "陳冠宇",
    nakamura: "黃詩涵",
    watanabe: "張哲維",
  },
} satisfies FurtherTexts<typeof import("../../demos/avatar")>;
