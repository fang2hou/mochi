import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    compared: "效果對照",
    corners: "維持圓角不變形",
    cornersNote:
      "將此 hook 套用在無文字的 Motion 表面容器上，可讓圓角在拉伸時維持正圓弧，文字則疊在上方圖層。",
    with: "有縮放修正",
    without: "無縮放修正",
    toggle: "切換尺寸",
    glide: "前後緣差速移動",
    glideNote: "一側邊緣先行移動、另一側隨後跟上，拉伸過程中圓角依然不會變形。",
    move: "移動位置",
    candidate: "待確認",
    candidateText:
      "報價單效期與客戶要求的日期不一致，寄出前請先向負責業務確認。",
  },
} satisfies FurtherTexts<typeof import("../../demos/use-scale-correction")>;
