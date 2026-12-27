import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    withLabel: "附標籤與數值",
    tones: "色調",
    tonesNote: "固定配額的用量請用 Meter；正在推進的工作進度請改用 Progress。",
    usage: "目前用量",
    scene: "儲存空間",
    sceneNote: "每個類別的上限皆為 50 GB。",
    audio: "會議錄音",
    attached: "附件檔案",
    exported: "匯出備份",
  },
} satisfies FurtherTexts<typeof import("../../demos/meter")>;
