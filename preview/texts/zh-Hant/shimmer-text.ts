import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote: "",
    grounds: "不同背景表面",
    groundsNote: "微光亮度會自動適應淺色與深色表面。",
    quiet: "次要文字色",
    dark: "深色背景",
    thinking: "思考中",
    reading: "正在讀取檔案",
    writing: "正在撰寫回覆",
    checking: "正在核對數值",
    lines: "多行文字",
    linesNote: "同一道微光會同步掃過所有行。",
    paragraph:
      "正在比對上週會議記錄與業務團隊提供的三份報價單，以下先列出差異最大的項目，再附上完整清單。",
    large: "大型標題",
    heading: "正在編列下一季預算表",
    slow: "自訂速度",
    wide: "加寬光帶",
    colour: "自訂光澤顏色",
    cssNote: "可在元件本身或外層容器上設定 CSS 變數。",
    end: "完成狀態",
    endNote: "作業完成後微光會自然淡出；系統開啟減少動態效果時則不會閃動。",
    comparing: "正在比對報價單",
    compared: "已完成報價單比對",
    start: "再播一次",
    stop: "停止",
  },
} satisfies FurtherTexts<typeof import("../../demos/shimmer-text")>;
