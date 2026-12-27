import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    change: "切換",
    align: "對齊方式",
    alignNote: "容器會維持最長字串的寬度；點擊按鈕即可依序切換文字。",
    body: "內文",
    heading: "標題",
    numbered: "編號清單",
    quote: "引言",
    scene: "錄音控制列",
    sceneNote:
      "在「暫停」與「繼續錄音」之間切換時，旁邊的「結束會議」按鈕不會跟著位移。",
    pause: "暫停",
    resume: "繼續錄音",
    end: "結束會議",
  },
} satisfies FurtherTexts<typeof import("../../demos/stable-width-text")>;
