import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote: "採用等寬數字排印，秒數跳動時寬度不會晃動。",
    hours: "超過一小時",
    stopped: "停止計時",
    stoppedNote: "傳入 until 指定結束時間戳記，計時器即停在該時間差。",
    minutes: "經過分鐘數",
    minutesNote: '設定 unit="minutes" 後會顯示整數分鐘，並每滿一分鐘更新一次。',
    languages: "多語言顯示",
    scene: "錄音計時器",
    sceneNote: "",
    paused: "已暫停",
    recording: "錄音中",
    resume: "繼續",
    pause: "暫停",
  },
} satisfies FurtherTexts<typeof import("../../demos/elapsed-time")>;
