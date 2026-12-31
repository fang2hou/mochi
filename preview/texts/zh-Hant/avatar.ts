import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    faces: "所有圖案",
    facesNote:
      "沒有照片時顯示這些圖案。圖案由 ID 或姓名決定，同一個人始終不變。",
    choose: "指定與替換圖案",
    byId: "由 ID 決定",
    chosen: "指定圖案",
    own: "自訂圖案",
    failed: "圖片載入失敗",
    tonesNote: "圖片載入失敗時，會自動顯示圖案。",
    names: "顯示姓名",
    namesNote: '旁邊沒有姓名、又需要認出是誰時，請使用 variant="name"。',
    image: "照片頭像",
    tones: "色調",
    sizes: "尺寸",
    sizesNote:
      "提供 48、36、32、28 與 24 px 五種尺寸，圓角半徑與同高度的按鈕一致。",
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
