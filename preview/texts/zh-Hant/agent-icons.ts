import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    agent: "Agent",
    subAgent: "子 Agent",
    thinking: "思考",
    voice: "語音",
    sizes: "尺寸",
    other: "無品牌標誌的 Agent",
    otherNote: "與其他產品標誌並排時，用來代表沒有專屬標誌的 Agent。",
    scene: "Agent 模式",
    write: "潤飾",
    split: "委派",
    think: "推理",
    talk: "對話",
    advice: "使用準則",
    adviceDo: "凡是 AI 產生的內容，皆統一使用同一個 Agent 圖示。",
    adviceDont: "避免在不同 AI 功能之間混用星星、機器人與大腦等圖示。",
  },
} satisfies FurtherTexts<typeof import("../../demos/agent-icons")>;
