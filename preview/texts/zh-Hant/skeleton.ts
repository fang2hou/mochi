import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    preparing: "即將開始",
    ready: "已確認",
    shape: "形狀變化",
    scene: "列表載入骨架",
    sceneNote:
      "將骨架尺寸對齊實際資料列與按鈕大小，內容載入完成時才不會產生版面位移。",
    show: "顯示內容",
    back: "切回載入中",
    compare: "疊加比對",
    first: "V2 上線啟動會議",
    second: "每月營運檢討",
    third: "Q3 人力編制討論",
    sato: "許雅筑",
    takahashi: "陳冠宇",
    nakamura: "黃詩涵",
  },
} satisfies FurtherTexts<typeof import("../../demos/skeleton")>;
