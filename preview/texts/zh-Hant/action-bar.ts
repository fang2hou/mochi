import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    centred: "批次選取列",
    centredNote: "傳入 framed 可將多項操作收攏在同一條浮動列中。",
    selection: "選取操作",
    backButton: "返回按鈕",
    three: "已選取 3 項",
    move: "移動",
    remove: "刪除",
    clear: "取消選取",
    back: "返回列表",
  },
} satisfies FurtherTexts<typeof import("../../demos/action-bar")>;
