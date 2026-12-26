import type { AgentId } from "../../tooling/agent-setup";
import { brand } from "../../tooling/brand";
import { defineTexts } from "./language";

type PerAgent = Readonly<Record<AgentId, string>>;

const perAgent = (notes: PerAgent) => (agent: AgentId) => notes[agent];

export const agentSetupTexts = defineTexts({
  ja: {
    title: "導入はエージェントにおまかせ",
    lead: "プロンプトをコピーして渡すだけ。mochi の導入からスキルと MCP の設定、動作確認まで、エージェントが進めます。",
    copy: "エージェントに渡すプロンプトをコピー",
    read: "プロンプトを読む",
    promptTitle: "エージェントに渡すプロンプト",
    close: "閉じる",
    byHand: "自分で設定する",
    agent: "使っているエージェント",
    other: "その他",
    command: "コマンド",
    configuration: "設定",
    ask: "頼み方の例",
    skill: "スキル",
    skillText:
      "部品の選び方、手の加え方、デザインのルールをエージェントに教えます。画面を作るときも、直すときも、見直すときも役立ちます。",
    skillNote: perAgent({
      claude: ".claude/skills に入ります。",
      codex: ".agents/skills に入ります。",
      other: "実行すると、入れる場所を選べます。",
    }),
    skillRequest: "mochi で設定画面を作って",
    mcpText:
      "エージェントが shadcn の MCP サーバーを通して mochi の部品を探し、そのまま追加できます。どんな部品があるか知りたいときに便利です。",
    mcpNote: perAgent({
      claude:
        ".mcp.json に書き込まれます。次に起動したとき、shadcn の使用を許可してください。",
      codex:
        "~/.codex/config.toml に書き込まれ、すべてのプロジェクトで使えます。追加したら Codex を再起動してください。",
      other:
        "mcpServers を読むツール向けの設定です。Pi では .pi/mcp.json に入れます。OpenCode は形式が異なるので、公式ドキュメントを見てください。",
    }),
    mcpRequest: `${brand.repository} から日付を選ぶ部品を探して`,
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
