import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote: "建構自訂版面時，可用 Surface 提供符合主題的背景色與圓角。",
    scroll: "可捲動內容",
    body: "當天下午 1 點到 4 點在捷運站步行 5 分鐘的活動中心集合，請自備圍裙與毛巾。活動風雨無阻，若臨時無法出席，請提前一天通知主辦人。",
    tones: "色調",
    tonesNote:
      "內部放入 ScrollArea 時，上下邊緣的漸層遮罩會自動貼合 Surface 的背景色。",
    outline: "加上外框",
    radius: "圓角大小",
    side: "局部主題模式",
    sideNote:
      "加上 light 或 dark class 即可為單一區塊指定淺色或深色模式，從內部開啟的選單也會自動跟隨。",
    party: "團隊搗麻糬聚會",
    joined: "參加",
    people: ["林佳穎", "張哲維", "鄭宇珊"],
    you: "你",
    answer: "出席回覆",
    yes: "參加",
    maybe: "再看看",
    no: "不克參加",
    note: "留話給主辦人",
    bring: "自備圍裙",
    remind: "前一天提醒我",
    rice: "餐點份數",
    pin: "釘選",
    send: "送出回覆",
    more: "更多",
    calendar: "加入行事曆",
    copy: "複製邀請連結",
    leave: "婉拒邀請",
  },
} satisfies FurtherTexts<typeof import("../../demos/surface")>;
