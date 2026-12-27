import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    own: "自訂按鈕列",
    ownNote:
      "將 SelectionIndicator 放在軌道的第一個子元素，並在目前選取的按鈕加上 data-selected。",
    across: "跨容器滑動",
    acrossNote:
      "為不同容器內的指示器設定相同的 group prop，選取底色就會直接從舊位置滑向新位置。",
    none: "未選取狀態",
    switch: "切換檢視",
    meetings: "會議",
    knowledge: "文件庫",
    settings: "設定",
    clear: "取消選取",
  },
} satisfies FurtherTexts<typeof import("../../demos/selection-indicator")>;
