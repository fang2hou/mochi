import { defineTexts } from "./define-texts";

// What an example screen is about.
export const screenTopics = [
  "connecting",
  "app",
  "shop",
  "reading",
  "support",
] as const;

// The sidebar, the opening page and the catalogue have this order.
export const zones = [
  {
    name: "parts",
    groups: [
      "actions",
      "choices",
      "fields",
      "navigation",
      "overlays",
      "status",
      "data",
      "text",
      "layout",
      "time",
      "shopping",
    ],
  },
  { name: "ai", groups: ["conversation", "agents", "evidence", "voice"] },
  { name: "screens", groups: screenTopics },
  { name: "developers", groups: ["motion", "setup"] },
] as const;

type Zone = (typeof zones)[number];
export type ZoneName = Zone["name"];
export type ScreenTopic = (typeof screenTopics)[number];
export type SideGroupName = Zone["groups"][number];
export type PartGroup = Exclude<SideGroupName, ScreenTopic>;

export const sideGroups: readonly SideGroupName[] = zones.flatMap(
  ({ groups }): readonly SideGroupName[] => groups,
);

export const groups = sideGroups.filter(
  (group): group is PartGroup => !screenTopics.some((topic) => topic === group),
);

// An example screen stands under what it is about.
export const sideGroupOf = ({
  group,
  topic,
}: {
  readonly group: string;
  readonly topic?: string | undefined;
}): string => topic ?? group;

export const zoneNames = defineTexts<Readonly<Record<ZoneName, string>>>({
  ja: {
    parts: "コンポーネント",
    ai: "AI コンポーネント",
    screens: "サンプル画面",
    developers: "開発者向け",
  },
  zh: {
    parts: "通用组件",
    ai: "AI 组件",
    screens: "页面示例",
    developers: "开发者工具",
  },
  en: {
    parts: "Components",
    ai: "AI components",
    screens: "Example screens",
    developers: "For developers",
  },
});

export const groupNames = defineTexts<Readonly<Record<SideGroupName, string>>>({
  ja: {
    actions: "操作とコマンド",
    choices: "選択と切り替え",
    fields: "テキストと入力欄",
    navigation: "移動と現在地",
    overlays: "オーバーレイ",
    status: "状態と通知",
    data: "データと一覧",
    text: "文字とアイコン",
    layout: "レイアウト",
    time: "日時と予定",
    shopping: "価格と支払い",
    conversation: "チャット",
    agents: "AI エージェント",
    evidence: "出典と確認",
    voice: "音声と読み上げ",
    motion: "アニメーション",
    setup: "アプリ設定",
    connecting: "外部ツール連携",
    app: "業務と管理",
    shop: "ストアと予約",
    reading: "記事とドキュメント",
    support: "ヘルプと稼働状況",
  },
  zh: {
    actions: "触发操作",
    choices: "选择与开关",
    fields: "输入与上传",
    navigation: "页面导航",
    overlays: "弹出层",
    status: "状态与反馈",
    data: "数据展示",
    text: "文本与标识",
    layout: "布局",
    time: "日期与日程",
    shopping: "价格与支付",
    conversation: "对话",
    agents: "Agent 执行",
    evidence: "来源与核对",
    voice: "语音交互",
    motion: "动效",
    setup: "应用配置",
    connecting: "工具与连接",
    app: "后台应用",
    shop: "商城与预订",
    reading: "文档与阅读",
    support: "帮助与工单",
  },
  en: {
    actions: "Actions and commands",
    choices: "Choices and toggles",
    fields: "Text and form inputs",
    navigation: "Navigation",
    overlays: "Overlays",
    status: "Status and alerts",
    data: "Data and tables",
    text: "Text and marks",
    layout: "Layout",
    time: "Dates and scheduling",
    shopping: "Pricing and payment",
    conversation: "Chat",
    agents: "Agent actions",
    evidence: "Sources and review",
    voice: "Voice and speech",
    motion: "Motion",
    setup: "App setup",
    connecting: "Connected tools",
    app: "Workspace and admin",
    shop: "Storefront and booking",
    reading: "Docs and editorial",
    support: "Help and service",
  },
});
