import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    figures: "數字跳動",
    figuresNote: "未變動的位數維持不動，僅有改變的數字上下翻動切換。",
    more: "增加",
    less: "減少",
    going: (count) => `${count} 人參加`,
    price: "總計",
    priceOf: (count) => `NT$${(count * 350).toLocaleString("en")}`,
    words: "短句切換",
    wordsNote: "文字長度改變時，相鄰的文字與按鈕會平滑推移。",
    next: "下一狀態",
    states: [
      "請於 3月12日前回覆",
      "請於 4月8日前回覆",
      "已收到回覆",
      "無須回覆",
    ],
    line: "CLI 指令",
    lineNote: "",
    tool: "工具",
    room: "固定寬度文字",
    align: "對齊方式",
    body: "內文",
    heading: "標題",
    numbered: "編號清單",
    quote: "引言",
    change: "切換",
    pause: "暫停",
    resume: "繼續錄音",
    end: "結束會議",
    recording: "錄音控制列",
    recordingNote:
      "在「暫停」與「繼續錄音」之間切換時，旁邊的「結束會議」按鈕不會跟著位移。",
    roomNote:
      "將所有字串傳入 variants 即可維持最長項寬度，不擠動相鄰元素。點擊可切換文字。",
  },
} satisfies FurtherTexts<typeof import("../../demos/text-morph")>;
