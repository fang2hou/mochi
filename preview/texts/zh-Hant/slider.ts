import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    withValue: "顯示標籤與數值",
    percent: "百分比",
    disabled: "停用",
    volume: "音量",
    share: "比例",
    light: "亮度",
    range: "區間範圍",
    hours: "上班時段",
    from: "開始時間",
    to: "結束時間",
    scene: "閱讀字級調整",
    textSize: "文字大小",
    text: "拖曳滑桿調整至適合閱讀的文字大小。",
  },
} satisfies FurtherTexts<typeof import("../../demos/slider")>;
