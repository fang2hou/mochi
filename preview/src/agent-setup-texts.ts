import type { AgentId } from "../../tooling/agent-setup";
import { brand } from "../../tooling/brand";
import { defineTexts } from "./language";

type PerAgent = Readonly<Record<AgentId, string>>;

const perAgent = (notes: PerAgent) => (agent: AgentId) => notes[agent];

export const agentSetupTexts = defineTexts({
  ja: {
    title: "エージェントによるセットアップ",
    lead: "プロンプトをコピーして渡すだけで、mochi のインストール、スキルと MCP の設定、動作確認まで完了します。",
    copy: "エージェント用プロンプトをコピー",
    read: "プロンプトを表示",
    promptTitle: "エージェントに渡すプロンプト",
    close: "閉じる",
    byHand: "手動での設定",
    agent: "使用するエージェント",
    other: "その他",
    command: "コマンド",
    configuration: "設定",
    ask: "プロンプト例",
    skill: "スキル",
    skillText:
      "コンポーネントの選び方やカスタマイズ方法、デザインルールをエージェントに伝えます。画面の新規実装、修正、レビューに使えます。",
    skillNote: perAgent({
      claude: ".claude/skills に追加されます。",
      codex: ".agents/skills に追加されます。",
      other: "実行時にインストール先を選択できます。",
    }),
    skillRequest: "mochi で設定画面を作って",
    mcpText:
      "エージェントが shadcn の MCP サーバー経由で mochi のコンポーネントを検索し、そのままプロジェクトへ追加できます。",
    mcpNote: perAgent({
      claude:
        ".mcp.json に書き込まれます。次回起動時に shadcn サーバーの使用を許可してください。",
      codex:
        "~/.codex/config.toml に書き込まれ、全プロジェクトで有効になります。追加後に Codex を再起動してください。",
      other:
        "mcpServers を読み込むツール向けの設定です。Pi では .pi/mcp.json に追加します。OpenCode は形式が異なるため、公式ドキュメントを参照してください。",
    }),
    mcpRequest: `${brand.repository} から日付ピッカーのコンポーネントを探して`,
  },
  zh: {
    title: "交给智能体自动配置",
    lead: "复制提示词发给智能体，即可自动完成 mochi 安装、Skill 与 MCP 配置及结果验证。",
    copy: "复制智能体提示词",
    read: "查看提示词",
    promptTitle: "智能体配置提示词",
    close: "关闭",
    byHand: "手动配置",
    agent: "当前智能体",
    other: "其他",
    command: "命令",
    configuration: "配置",
    ask: "提问示例",
    skill: "Skill",
    skillText:
      "向智能体说明如何选型、定制组件并遵循设计规范，适用于新建、修改与走查页面。",
    skillNote: perAgent({
      claude: "安装到 .claude/skills。",
      codex: "安装到 .agents/skills。",
      other: "运行后会提示选择安装目录。",
    }),
    skillRequest: "用 mochi 做一个设置页面",
    mcpText:
      "智能体可通过 shadcn MCP 服务器检索并直接安装 mochi 组件，方便随时查看可用组件。",
    mcpNote: perAgent({
      claude: "写入 .mcp.json。下次启动时，请允许使用 shadcn。",
      codex: "写入 ~/.codex/config.toml，对所有项目生效。添加后请重启 Codex。",
      other:
        "适用于支持 mcpServers 的工具（例如 Pi 写入 .pi/mcp.json）。OpenCode 格式不同，请参照其官方文档。",
    }),
    mcpRequest: `在 ${brand.repository} 中查找日期选择器组件`,
  },
  en: {
    title: "Let your agent set it up",
    lead: "Copy one prompt and hand it over. Your agent installs mochi, adds the skill, connects MCP and checks the result.",
    copy: "Copy the prompt for your agent",
    read: "Read the prompt",
    promptTitle: "The prompt for your agent",
    close: "Close",
    byHand: "Set it up yourself",
    agent: "Your agent",
    other: "Other",
    command: "Command",
    configuration: "Configuration",
    ask: "Try asking",
    skill: "Skill",
    skillText:
      "Teaches your agent which part to pick, how to change it and which design rules to keep. Use it to build, change or review a page.",
    skillNote: perAgent({
      claude: "Goes into .claude/skills.",
      codex: "Goes into .agents/skills.",
      other: "Asks where the skill should go.",
    }),
    skillRequest: "Build a settings page with mochi",
    mcpText:
      "Your agent searches the parts of mochi through the shadcn MCP server and adds what it finds. Use it to see what there is.",
    mcpNote: perAgent({
      claude:
        "Written to .mcp.json. Approve shadcn the next time Claude Code starts.",
      codex:
        "Written to ~/.codex/config.toml, for all your projects. Restart Codex afterwards.",
      other:
        "For tools that read mcpServers; Pi takes it in .pi/mcp.json. OpenCode has a form of its own, shown in its documentation.",
    }),
    mcpRequest: `Find a date picker in ${brand.repository}`,
  },
});
