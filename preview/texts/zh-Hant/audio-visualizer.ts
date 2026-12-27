import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    silent: "靜音",
    quiet: "輕聲",
    loud: "大聲",
    slider: "搭配滑桿測試",
    scene: "說話動態",
    sceneNote:
      "音波條會隨音量由中央向外跳動，安靜時恢復平直；開啟減少動態效果時則顯示為單一靜態橫條。",
    speak: "說話",
    states: "音量大小",
    level: "音量",
  },
} satisfies FurtherTexts<typeof import("../../demos/audio-visualizer")>;
