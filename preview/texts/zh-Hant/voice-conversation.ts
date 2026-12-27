import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    scene: "即時語音對話",
    sceneNote:
      "Agent 說話時可隨時插話打斷，按 Esc 即可結束語音模式。此示範使用模擬音訊。",
    states: "各種狀態",
    statesNote: "請從語音用戶端傳入即時音量與逐字稿文字。",
    names: {
      connecting: "連線中",
      listening: "聆聽中",
      thinking: "思考中",
      speaking: "說話中",
    },
    question: [["這筆"], ["訂單", "定單"], ["什麼時候會到？"]],
    answer: ["1月15日", "星期五上午", "就會送達。"],
  },
} satisfies FurtherTexts<typeof import("../../demos/voice-conversation")>;
