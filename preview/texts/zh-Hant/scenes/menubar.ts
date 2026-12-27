import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { menus: ["檔案", "編輯", "檢視"], items: ["復原", "重做", "尋找…"] },
} satisfies FurtherTexts<typeof import("../../../scenes/menubar")>;
