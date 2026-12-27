import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    scene: "狀態切換",
    sceneNote:
      "聆聽時 mochi 為白色，思考時會往上看，說話時則轉為主題強調色並隨語音張口。",
    connecting: "連線中",
    listening: "聆聽中",
    thinking: "思考中",
    speaking: "說話中",
    states: "狀態",
    muted: "已靜音",
    atRest: "待機",
    sizes: "尺寸",
  },
} satisfies FurtherTexts<typeof import("../../demos/voice-avatar")>;
