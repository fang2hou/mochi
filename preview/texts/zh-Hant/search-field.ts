import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    withText: "預設填入關鍵字",
    sizes: "尺寸",
    sizesNote: "",
    quarter: "季度",
    disabled: "停用",
    scene: "篩選列表",
    sceneNote: "按 Esc 可清空搜尋文字。",
    search: "搜尋成員",
    byName: "依姓名搜尋",
    none: "找不到符合的成員",
    person1: "陳冠宇",
    person2: "許雅筑",
    person3: "黃詩涵",
    person4: "吳承翰",
    person5: "林佳穎",
    person6: "張哲維",
  },
} satisfies FurtherTexts<typeof import("../../demos/search-field")>;
