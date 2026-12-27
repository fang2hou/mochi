import type { AgentId } from "../../tooling/agent-setup";
import { brand } from "../../tooling/brand";
import { defineTexts } from "./define-texts";

type PerAgent = Readonly<Record<AgentId, string>>;

export const perAgent = (notes: PerAgent) => (agent: AgentId) => notes[agent];

export const agentSetupTexts = defineTexts({
  ja: {
    title: "エージェントにセットアップを任せる",
    lead: "手元のエージェントにプロンプトを貼り付けると、mochi を追加し、スキルと MCP を設定して動作まで確認します。",
    copy: "プロンプトをコピー",
    read: "プロンプトを表示",
    promptTitle: "エージェントに渡すプロンプト",
    close: "閉じる",
    byHand: "手動で設定する",
    agent: "使用するエージェント",
    other: "その他",
    command: "コマンド",
    configuration: "設定",
    ask: "プロンプト例",
    skill: "スキル",
    skillText:
      "コンポーネントの選び方や調整方法、デザインルールをエージェントに教えます。画面を新しく作るときも、手直しやチェックを頼むときも統一感のある UI に仕上がります。",
    skillNote: perAgent({
      claude: ".claude/skills に追加されます。",
      codex: ".agents/skills に追加されます。",
      other: "実行時にインストール先を選択できます。",
    }),
    skillRequest: "mochi で設定画面を作って",
    mcpText:
      "shadcn の MCP サーバーをつなぐと、エージェントが自分で mochi のコンポーネントを探してプロジェクトに追加できるようになります。",
    mcpNote: perAgent({
      claude:
        ".mcp.json に設定を追加します。次回起動時に shadcn サーバーを許可してください。",
      codex:
        "~/.codex/config.toml に設定を追加します。全プロジェクトで有効になり、Codex の再起動後に使えます。",
      other:
        "mcpServers 形式のツールなら設定ファイルにそのまま貼れます（Pi なら .pi/mcp.json）。OpenCode は書き方が違うため公式ドキュメントを確認してください。",
    }),
    mcpRequest: `${brand.repository} から日付ピッカーのコンポーネントを探して`,
  },
  zh: {
    title: "让 Agent 帮你配置",
    lead: "复制提示词发给 Agent，它会自动安装 mochi、写入 Skill、连接 MCP，并检查配置是否生效。",
    copy: "复制 Agent 提示词",
    read: "查看提示词",
    promptTitle: "发给 Agent 的提示词",
    close: "关闭",
    byHand: "手动配置",
    agent: "当前 Agent",
    other: "其他",
    command: "命令",
    configuration: "配置",
    ask: "指令示例",
    skill: "Skill",
    skillText:
      "告诉 Agent 如何选用和定制组件、遵守哪些设计规则，开发新页面、修改旧代码或检查界面时都适用。",
    skillNote: perAgent({
      claude: "安装到 .claude/skills。",
      codex: "安装到 .agents/skills。",
      other: "运行后会提示选择安装目录。",
    }),
    skillRequest: "用 mochi 做一个设置页面",
    mcpText:
      "连接 shadcn 的 MCP 服务器后，Agent 可以自行查找 mochi 组件并安装到项目中。",
    mcpNote: perAgent({
      claude:
        "命令会写入 .mcp.json；下次启动时，Claude Code 会询问是否启用 shadcn 服务，选择允许即可。",
      codex:
        "命令会写入 ~/.codex/config.toml，对所有项目生效；添加后需重启 Codex。",
      other:
        "适用于支持 mcpServers 的工具（例如 Pi 写入 .pi/mcp.json）。OpenCode 格式不同，请参照其官方文档。",
    }),
    mcpRequest: `在 ${brand.repository} 里找一下日期选择器组件`,
  },
  en: {
    title: "Let your agent set it up",
    lead: "Paste one prompt into Claude Code, Codex, or your coding agent. It sets up mochi, installs the skill and shadcn MCP server, and checks that your build passes.",
    copy: "Copy prompt",
    read: "View prompt",
    promptTitle: "Setup prompt",
    close: "Close",
    byHand: "Manual setup",
    agent: "Agent",
    other: "Other",
    command: "Command",
    configuration: "Configuration",
    ask: "Try asking",
    skill: "Skill",
    skillText:
      "Teaches your agent which components to pick, how to customize them, and which design rules to follow.",
    skillNote: perAgent({
      claude: "Installs to .claude/skills.",
      codex: "Installs to .agents/skills.",
      other: "The CLI asks which agent folder to install into.",
    }),
    skillRequest: "Build a settings page with mochi",
    mcpText:
      "Connects the shadcn MCP server so your agent can browse and install mochi components on its own.",
    mcpNote: perAgent({
      claude:
        "Writes to .mcp.json. Approve the shadcn server next time Claude Code starts.",
      codex: "Writes to ~/.codex/config.toml globally. Restart Codex to apply.",
      other:
        "Add this to your agent's mcpServers config (for example, .pi/mcp.json in Pi). For tools with their own format, like OpenCode, check their MCP docs.",
    }),
    mcpRequest: `Find a date picker in ${brand.repository}`,
  },
});
