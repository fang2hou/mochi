import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    rows: ["高鐵差旅費", "名片印製", "文具耗材", "郵資掛號"],
    dates: ["12月8日", "12月5日", "12月4日", "12月1日"],
    chosen: "已選 2 項",
    archive: "封存",
    remove: "刪除",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/action-bar")>;
