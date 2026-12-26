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
  }) => `このプロジェクトに mochi を導入し、以後の作業で使えるように準備してください。

mochi は、Base UI と素の CSS でできた React 19 のコンポーネント集です。shadcn CLI を使って、ソースコードをプロジェクトに取り込みます。
リポジトリ: ${repositoryAddress}
動作見本: ${brand.site}

守ってほしいこと
- 先にプロジェクトの構成を調べ、既存の書き方に合わせてください。
- すでにあるファイルや設定の上書き、置き換え、削除と、プロジェクトの外への変更は、必ず事前に私に確認してください。
- --overwrite は使わないでください。既存ファイルを上書きするか CLI に聞かれたら「いいえ」と答え、差分を私に見せてください。
- コマンドは ${manager} 用に書いています。プロジェクトのロックファイルが別のパッケージマネージャーのものなら、そちらを優先し、npx、pnpm dlx、bunx など、対応する書き方に読み替えてください。
- git も必要です。
- コミットはしないでください。

1. プロジェクトの確認
React 19、TypeScript、CSS を import できるバンドラー（Vite や Next.js など）が必要です。このフォルダーに React のプロジェクトがなければ、次のコマンドで作ってよいか私に確認し、作成後に依存パッケージを入れてください。
${block(createCommand(manager))}

2. 部品の置き場所
ルートに components.json がなければ、次の内容で作ってください。部品は aliases のフォルダーに入ります。ソースの置き場所が違う場合は src/ui を変えてください。
${block(componentsJson, "json")}
すでにある場合は変更せず、手順3のコマンドに --path src/mochi を付けてください。以降のパスもそれに合わせます。

3. 最初の部品とテーマ
${block(`${installCommand(manager, "button")} --yes`)}
エントリーファイル（src/main.tsx、Next.js なら app/layout.tsx）で、テーマを一度だけ読み込みます。プロジェクト独自のスタイルより前、Tailwind があればその後に書いてください。
${block(themeImports, "ts")}
<html> の lang は、製品の表示言語に合わせてください。

4. スキル
mochi のスキルがすでに入っている場合、このコマンドは中身を置き換えます。その場合は実行前に私に確認してください。あなた自身に当てはまるものを実行します。
- Claude Code: ${claude.skill}
- Codex: ${codex.skill}
- その他: ${other.skill} --agent <名前> --yes
  <名前> は ${skillAgents} で調べてください。

5. MCP
shadcn の MCP サーバーが、mochi の部品一覧を GitHub から直接読みます。components.json への追記は不要です。shadcn という名前のサーバーがすでにあれば、そのまま使ってください。
- Claude Code: ${claude.mcp}
- Codex: ${codex.mcp}
  プロジェクトの外にある ~/.codex/config.toml に書き込むため、先に私に確認してください。
- その他: mcpServers を読むエージェントなら、その設定ファイルに次の内容を加えてください。ほかのサーバーの設定は残します。
${block(other.mcp, "json")}
  OpenCode のように形式が異なる場合は、公式ドキュメントに従って同じサーバーを追加してください。

6. 動作確認
- ${listCommand(manager)} で部品の一覧が表示される。
- 手順4で表示されたフォルダーに SKILL.md がある。
- 型チェックとビルドが通る。
- MCP サーバーは、再起動して私が許可するまで使えないことがあります。必要な操作を私に伝え、使えるようになったら、レジストリに ${brand.repository} を指定して dialog を検索してください。

最後に、作成または変更したファイル、手を付けなかったもの、私がすることをまとめてください。mochi で画面を作るときは、先にスキルを読んでください。`,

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
  }) => `Set up mochi in this project and get yourself ready to work with it.

mochi is a library of React 19 components on Base UI with plain CSS. The shadcn CLI copies their source into the project.
Repository: ${repositoryAddress}
Every part at work: ${brand.site}

Ground rules
- Look at the project first and follow the way it is written.
- Ask me before you overwrite, replace or delete a file or setting that is already there, and before you change anything outside this project.
- Never use --overwrite. If the CLI asks whether to overwrite a file, answer no and show me the difference.
- The commands are written for ${manager}. If the lock file of the project belongs to another package manager, that one goes first: use its own form instead, such as npx, pnpm dlx or bunx.
- git has to be installed.
- Do not commit.

1. Check the project
It needs React 19, TypeScript and a bundler that takes CSS imports, such as Vite or Next.js. If there is no React project in this folder, ask me whether to create one with this command, then install its packages.
${block(createCommand(manager))}

2. Choose the folder for the parts
If there is no components.json at the root, create it with this content. The parts go into the folder under aliases; change src/ui if the source lives elsewhere.
${block(componentsJson, "json")}
If there is one, leave it as it is, add --path src/mochi to the command in step 3 and adjust the paths that follow.

3. Add the first part and the theme
${block(`${installCommand(manager, "button")} --yes`)}
Import the theme once in the entry file (src/main.tsx, or app/layout.tsx in Next.js), before the project's own styles and after Tailwind if it is used.
${block(themeImports, "ts")}
Set lang on <html> to the language of the product.

4. Install the skill
If the project already has the mochi skill, this command replaces it, so ask me first. Run the one for the agent you are:
- Claude Code: ${claude.skill}
- Codex: ${codex.skill}
- Any other agent: ${other.skill} --agent <name> --yes
  Look up <name> in ${skillAgents}.

5. Connect MCP
The shadcn MCP server reads the parts of mochi straight from GitHub; components.json needs no entry for it. If there is already a server named shadcn, keep it.
- Claude Code: ${claude.mcp}
- Codex: ${codex.mcp}
  This writes to ~/.codex/config.toml, outside the project, so ask me first.
- Any other agent: if it reads mcpServers, add this to its configuration file and keep the servers that are already there.
${block(other.mcp, "json")}
  If its form differs, as that of OpenCode does, follow its official documentation to add the same server.

6. Check the result
- ${listCommand(manager)} lists the parts.
- The folder named in the output of step 4 has a SKILL.md.
- The project passes its type check and builds.
- The MCP server may not work until you have been restarted and I have approved it. Tell me what to do. Once it works, use it to search the registry ${brand.repository} for dialog.

Finish with the files you created or changed, what you left alone and what is left for me to do. Read the skill before you build anything with mochi.`,
};

export const agentPrompt = (language: Language, manager: PackageManager) =>
  prompts[language]({ manager, ...agentCommands(manager) });
