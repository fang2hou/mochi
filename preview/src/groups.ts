import { defineTexts } from "./define-texts";

export const groups = [
  "screens",
  "actions",
  "forms",
  "time",
  "navigation",
  "overlays",
  "feedback",
  "content",
  "layout",
  "shopping",
  "conversation",
  "agents",
  "evidence",
  "voice",
  "motion",
] as const;

// What an example screen is about. They stand in this order, for by name thirty screens would mix a shop with a chat.
export const screenTopics = [
  "agents",
  "account",
  "docs",
  "magazine",
  "pricing",
  "shop",
  "booking",
  "forms",
  "dashboard",
  "files",
  "support",
  "status",
] as const;

export type ScreenTopic = (typeof screenTopics)[number];

export type DemoGroup = (typeof groups)[number];

export const groupNames = defineTexts<Readonly<Record<DemoGroup, string>>>({
  ja: {
    screens: "使用例",
    actions: "アクション",
    forms: "フォーム",
    time: "日時",
    navigation: "ナビゲーション",
    overlays: "オーバーレイ",
    feedback: "フィードバック",
    content: "データ表示",
    layout: "レイアウト",
    shopping: "買い物と決済",
    conversation: "チャット",
    agents: "AI エージェント",
    evidence: "結果と根拠",
    voice: "音声",
    motion: "モーション",
  },
  zh: {
    screens: "示例",
    actions: "操作",
    forms: "表单",
    time: "时间",
    navigation: "导航",
    overlays: "浮层",
    feedback: "反馈",
    content: "数据展示",
    layout: "布局",
    shopping: "购物与支付",
    conversation: "对话",
    agents: "AI Agent",
    evidence: "结果与依据",
    voice: "语音",
    motion: "动效",
  },
  en: {
    screens: "Examples",
    actions: "Actions",
    forms: "Forms",
    time: "Time",
    navigation: "Navigation",
    overlays: "Overlays",
    feedback: "Feedback",
    content: "Data display",
    layout: "Layout",
    shopping: "Commerce",
    conversation: "Chat",
    agents: "AI agents",
    evidence: "Results and sources",
    voice: "Voice",
    motion: "Motion",
  },
});
