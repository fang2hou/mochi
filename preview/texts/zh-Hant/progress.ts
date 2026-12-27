import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    labelled: "附標籤與數值",
    empty: "尚未開始",
    barely: "剛起步",
    complete: "已完成",
    unknown: "進度未知",
    tones: "色調",
    importing: "匯入進度",
    edges: "邊界狀態",
    edgesNote: "支援 0%、極小百分比、100% 以及未知進度的動畫顯示。",
    loading: "載入進度",
    scene: "匯入檔案",
    sceneNote: "數字跳動時會維持等寬對齊，避免版面位移。",
    files: "正在匯入檔案",
    done: (done, all) => `${done} / ${all}`,
    back: "退回一步",
    forward: "前進一步",
  },
} satisfies FurtherTexts<typeof import("../../demos/progress")>;
