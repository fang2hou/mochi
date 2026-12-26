import {
  agentCommands,
  componentsJson,
  createCommand,
  listCommand,
  themeImports,
} from "../../tooling/agent-setup";
import { brand, installCommand } from "../../tooling/brand";
import type { PackageManager } from "../../tooling/package-managers";
import type { Language, Texts } from "./language";

const repositoryAddress = `https://github.com/${brand.repository}`;
const skillAgents =
  "https://github.com/vercel-labs/skills/blob/main/docs/agents.md";

const block = (code: string, language = "sh") =>
  `\`\`\`${language}\n${code}\n\`\`\``;

interface Commands extends ReturnType<typeof agentCommands> {
  readonly manager: PackageManager;
}

const prompts: Texts<(commands: Commands) => string> = {
  ja: ({
    manager,
    claude,
    codex,
    other,
  }) => `このプロジェクトに mochi を導入し、今後の開発で使えるようにセットアップしてください。

mochi は、Base UI と素の CSS で構築された React 19 のコンポーネント集です。shadcn CLI でソースコードをプロジェクトに取り込みます。
リポジトリ: ${repositoryAddress}
デモサイト: ${brand.site}

前提ルール
- 先にプロジェクトの構成を確認し、既存のコードスタイルに合わせてください。
- 既存のファイルや設定の上書き、置換、削除、およびプロジェクト外への変更を行う前には、必ず私に確認してください。
- --overwrite は使わないでください。CLI から既存ファイルの上書きを求められた場合は「いいえ」を選び、差分を私に提示してください。
- コマンドは ${manager} 用に記載しています。プロジェクトのロックファイルが別のパッケージマネージャーのものである場合はそちらを優先し、npx、pnpm dlx、bunx など対応する形式に読み替えてください。
- git が必要です。
- コミットはしないでください。

1. プロジェクトの確認
React 19、TypeScript、および CSS を import できるバンドラー（Vite や Next.js など）が必要です。このディレクトリに React プロジェクトがない場合は、次のコマンドで作成してよいか私に確認し、作成後に依存パッケージをインストールしてください。
${block(createCommand(manager))}

2. コンポーネントの配置先
ルートに components.json がない場合は、次の内容で作成してください。コンポーネントは aliases で指定したディレクトリに追加されます。ソースディレクトリが異なる場合は src/ui を調整してください。
${block(componentsJson, "json")}
すでにある場合は変更せず、手順 3 のコマンドに --path src/mochi を付け、以降のパスもそれに合わせてください。

3. 最初のコンポーネントとテーマ
${block(`${installCommand(manager, "button")} --yes`)}
エントリーファイル（src/main.tsx、Next.js なら app/layout.tsx）でテーマを一度だけ import します。プロジェクト独自のスタイルより前、Tailwind CSS を使っている場合はその後に記述してください。
${block(themeImports, "ts")}
<html> の lang 属性は、製品の表示言語に合わせてください。

4. スキル
mochi のスキルがすでに存在する場合は上書きされるため、実行前に私に確認してください。あなた自身のエージェントに対応するコマンドを実行します。
- Claude Code: ${claude.skill}
- Codex: ${codex.skill}
- その他: ${other.skill} --agent <名前> --yes
  <名前> は ${skillAgents} で確認してください。

5. MCP
shadcn の MCP サーバーは mochi のコンポーネント一覧を GitHub から直接取得するため、components.json への追記は不要です。shadcn という名前のサーバーがすでに設定されていれば、そのまま使ってください。
- Claude Code: ${claude.mcp}
- Codex: ${codex.mcp}
  プロジェクト外の ~/.codex/config.toml に書き込むため、実行前に私に確認してください。
- その他: mcpServers を読み込むエージェントであれば、設定ファイルに次の内容を追記してください。既存のサーバー設定は残します。
${block(other.mcp, "json")}
  OpenCode のように設定形式が異なる場合は、公式ドキュメントに従って同じサーバーを追加してください。

6. 動作確認
- ${listCommand(manager)} でコンポーネント一覧が表示されること。
- 手順 4 の出力先ディレクトリに SKILL.md が存在すること。
- 型チェックとビルドが通ること。
- MCP サーバーは、再起動と私の承認が完了するまで使えない場合があります。必要な操作を私に伝え、利用可能になったらレジストリに ${brand.repository} を指定して dialog を検索してください。

最後に、作成または変更したファイル、変更しなかった箇所、私が対応すべき作業をまとめて報告してください。mochi で UI を実装する際は、事前にスキルを読んでください。`,

  zh: ({
    manager,
    claude,
    codex,
    other,
  }) => `请为当前项目安装并配置 mochi，同时配好对应的 Skill 和 MCP。

mochi 是基于 Base UI 与纯 CSS 的 React 19 组件库，通过 shadcn CLI 将组件源码直接添加到项目中。
仓库：${repositoryAddress}
在线演示：${brand.site}

注意事项
- 先检查项目结构，沿用现有的代码风格。
- 覆盖、替换、删除已有文件或配置，或修改项目目录以外的内容前，必须先向我确认。
- 不要使用 --overwrite。若 CLI 询问是否覆盖已有文件，请选择“否”并向我展示差异。
- 下方命令按 ${manager} 编写。若项目的锁文件对应其他包管理器，请以项目为准，改用 npx、pnpm dlx 或 bunx 等对应命令。
- 环境需已安装 git。
- 不要提交代码。

1. 检查项目环境
需要 React 19、TypeScript，以及支持导入 CSS 的构建工具（如 Vite 或 Next.js）。如果当前目录还没有 React 项目，请先向我确认是否用以下命令创建，创建后再安装依赖。
${block(createCommand(manager))}

2. 配置组件目录
如果根目录没有 components.json，请按以下内容创建。组件会安装到 aliases 指定的目录；若源码不在 src 下，请相应调整 src/ui。
${block(componentsJson, "json")}
如果已有该文件，请勿修改，改为在第 3 步命令后加上 --path src/mochi，并同步调整后续导入路径。

3. 安装第一个组件和主题
${block(`${installCommand(manager, "button")} --yes`)}
在入口文件（src/main.tsx，Next.js 为 app/layout.tsx）中引入一次主题样式：放在项目自定义样式之前；若使用了 Tailwind，则放在 Tailwind 样式之后。
${block(themeImports, "ts")}
将 <html> 的 lang 属性设为产品界面的语言。

4. 安装 Skill
如果项目中已有 mochi 的 Skill，该命令会直接覆盖，执行前请先向我确认。按你所属的智能体选择对应命令：
- Claude Code：${claude.skill}
- Codex：${codex.skill}
- 其他智能体：${other.skill} --agent <名称> --yes
  <名称> 请在 ${skillAgents} 中查找。

5. 配置 MCP
shadcn MCP 服务器会直接从 GitHub 读取 mochi 的组件列表，无需写入 components.json。如果已配置名为 shadcn 的服务器，直接复用即可。
- Claude Code：${claude.mcp}
- Codex：${codex.mcp}
  该命令会写入项目目录外的 ~/.codex/config.toml，执行前请先向我确认。
- 其他智能体：若支持 mcpServers 配置，请将以下内容合并到其配置文件中，并保留原有的其他服务器。
${block(other.mcp, "json")}
  若配置格式不同（如 OpenCode），请参照其官方文档添加同一服务器。

6. 验证结果
- 运行 ${listCommand(manager)} 可正常列出组件。
- 第 4 步输出的目录中存在 SKILL.md。
- 类型检查与构建均能通过。
- MCP 服务器可能需要重启智能体并由我授权后才能生效。请告知我需要执行的操作；生效后，用它在 ${brand.repository} 注册表中搜索 dialog。

最后请汇总新建或修改的文件、未改动的部分，以及还需我配合的操作。后续使用 mochi 开发界面前，请先阅读该 Skill。`,

  en: ({
    manager,
    claude,
    codex,
    other,
  }) => `Set up mochi in this project and configure your environment to use it.

mochi is a React 19 component library built on Base UI and plain CSS. The shadcn CLI copies component source files directly into the project.
Repository: ${repositoryAddress}
Live preview: ${brand.site}

Ground rules
- Inspect the project first and follow its existing conventions.
- Ask me before overwriting, replacing, or deleting any existing file or setting, and before modifying anything outside this project.
- Never pass --overwrite. If the CLI prompts to overwrite a file, answer no and show me the diff.
- Commands below use ${manager}. If the project's lockfile belongs to a different package manager, use that one instead (npx, pnpm dlx, or bunx).
- git must be installed.
- Do not create any commits.

1. Check the project
Requires React 19, TypeScript, and a bundler that supports CSS imports (such as Vite or Next.js). If this folder does not contain a React project yet, ask me before scaffolding one with this command and installing dependencies:
${block(createCommand(manager))}

2. Configure the component directory
If there is no components.json at the project root, create one with this content. Components are installed into the path under aliases (adjust src/ui if the source directory differs):
${block(componentsJson, "json")}
If components.json already exists, leave it untouched, pass --path src/mochi in step 3, and adjust subsequent import paths to match.

3. Install the first component and base styles
${block(`${installCommand(manager, "button")} --yes`)}
Import the tokens and base styles once in the entry file (src/main.tsx, or app/layout.tsx in Next.js), before your app's own stylesheets and after Tailwind if present:
${block(themeImports, "ts")}
Set the lang attribute on <html> to match the product's UI language.

4. Install the skill
If the mochi skill is already installed, this command replaces it, so ask me first. Run the command for your agent:
- Claude Code: ${claude.skill}
- Codex: ${codex.skill}
- Other agents: ${other.skill} --agent <name> --yes
  Look up <name> in ${skillAgents}.

5. Connect MCP
The shadcn MCP server reads the mochi registry directly from GitHub, so components.json needs no extra registry entry. If a server named shadcn is already configured, keep it.
- Claude Code: ${claude.mcp}
- Codex: ${codex.mcp}
  This writes to ~/.codex/config.toml outside the project, so ask me first.
- Other agents: if your agent reads mcpServers, merge this into its config file while preserving existing servers:
${block(other.mcp, "json")}
  If your agent uses a different config schema (such as OpenCode), follow its official docs to register the same server.

6. Verify the setup
- ${listCommand(manager)} lists the available components.
- The directory printed in step 4 contains SKILL.md.
- Type checking and the production build both pass.
- If the MCP server requires a restart and approval before it becomes active, tell me what to do. Once active, query the ${brand.repository} registry for dialog.

Summarize which files you created or modified, what you left untouched, and any remaining steps for me. Always read the mochi skill before building UI with mochi.`,
};

export const agentPrompt = (language: Language, manager: PackageManager) =>
  prompts[language]({ manager, ...agentCommands(manager) });
