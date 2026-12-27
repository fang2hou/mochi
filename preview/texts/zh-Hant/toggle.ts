import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    pressed: "按下狀態",
    pressedTones: "按下時的色調",
    iconOnly: "僅圖示",
    pressedIcons: "按下時的圖示",
    counted: "顯示數量",
    iconSizes: "圖示尺寸",
    iconNote: "僅顯示圖示時，請傳入 label 提供無障礙名稱。",
    tones: "色調",
    tonesNote: "啟用時文字會轉為粗體，但按鈕寬度保持不變。",
    unread: "僅看未讀",
    pin: "釘選",
    disabled: "停用",
    sizes: "尺寸",
    star: "收藏",
    filled: "按下時改為實心圖示",
    filledNote: "透過 pressedIcon 指定啟用狀態下要替換的實心圖示。",
    bookmark: "書籤",
    notify: "通知",
    mine: "我負責的",
    bold: "粗體",
    scene: "追蹤動態按鈕",
    follow: "追蹤更新",
  },
} satisfies FurtherTexts<typeof import("../../demos/toggle")>;
