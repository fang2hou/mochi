import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote: "預設使用 lucide-react 的外框圖示。",
    filled: "實心圖示",
    filledNote: "啟用或選取狀態請改用 lucide-extended-react 的實心圖示。",
    duotone: "雙色調圖示",
    duotoneNote:
      "空白狀態等需要柔和視覺的區塊（20 px 以上，尤其是淺色模式），適合使用 lucide-extended-react 的雙色調圖示。",
    off: "關閉",
    on: "開啟",
    sizes: "尺寸",
    sizesNote: "線條粗細會隨尺寸微調，讓不同大小的圖示維持一致的視覺份量。",
    optical: "視覺大小微調",
    opticalNote:
      "視覺上偏小的圖示可傳入 opticalScale（例如 1.15）放大，與鄰近圖示對齊。",
    before: "調整前",
    after: "調整後",
    own: "專屬實心圖示",
    ownNote: "實心的暫停與停止圖示請使用 PauseGlyph 與 StopGlyph。",
    scene: "錄音控制列",
    sceneNote: "將圖示直接放進按鈕裡，不要另外墊在帶底色的方塊上。",
    stop: "停止錄音",
    pause: "暫停",
    mic: "測試麥克風",
    search: "搜尋",
  },
} satisfies FurtherTexts<typeof import("../../demos/icon")>;
