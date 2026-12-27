import {
  agentCommands,
  componentsJson,
  createCommand,
  listCommand,
  themeImports,
} from "../../tooling/agent-setup";
import { brand, installCommand, setupCommand } from "../../tooling/brand";
import type { PackageManager } from "../../tooling/package-managers";
import { defineTexts, textsIn } from "./define-texts";
import type { SiteLanguage } from "./languages";

export const repositoryAddress = `https://github.com/${brand.repository}`;
export const skillAgents =
  "https://github.com/vercel-labs/skills/blob/main/docs/agents.md";

export const block = (code: string, language = "sh") =>
  `\`\`\`${language}\n${code}\n\`\`\``;

interface Commands extends ReturnType<typeof agentCommands> {
  readonly manager: PackageManager;
}

export const prompts = defineTexts<(commands: Commands) => string>({
  ja: ({
    manager,
    claude,
    codex,
    other,
  }) => `このプロジェクトで mochi を使えるようにセットアップしてください。

mochi は Base UI と素の CSS で作られた React 19 向けコンポーネント集で、shadcn CLI を使ってソースコードごとプロジェクトに取り込みます。
リポジトリ: ${repositoryAddress}
デモサイト: ${brand.site}

作業ルール
- まずプロジェクトの構成を確認し、既存のコードスタイルに合わせてください。
- 既存のファイルや設定を上書き、置換、削除するときや、プロジェクト外のファイルを変更するときは、必ず事前に私に確認してください。
- --overwrite は使わないでください。CLI に上書きしてよいか聞かれたら「いいえ」を選び、差分を私に見せてください。
- 以下のコマンドは ${manager} 用です。ロックファイルが別のパッケージマネージャーのものならそちらに合わせ、bunx、pnpm dlx、npx などを適宜読み替えてください。ロックファイルがない場合は、${manager} がインストールされていれば ${manager} を、なければマシンで使えるパッケージマネージャーを使ってください。
- git が使える状態で作業してください。
- コミットはしないでください。

1. プロジェクトを確認する
React 19、TypeScript、CSS を import できるバンドラー（Vite や Next.js など）が必要です。このディレクトリにまだ React プロジェクトがない場合は、次のコマンドで作成してよいか私に確認し、作成後に依存パッケージをインストールしてください。
${block(createCommand(manager))}

2. mochi を追加する
Tailwind CSS v4 を使っている場合は A、それ以外は B の手順で進めてください。

A. Tailwind CSS v4 を使っている場合
プロジェクトのルートで次のコマンドを実行してください。スクリプトがコンポーネントを追加し、Tailwind を読み込んでいる CSS とつなぎ、AGENTS.md に目印付きのデザインルールを追記します。components.json はない場合だけ作成され、スクリプト自身のファイルはプロジェクトに残りません。
${block(setupCommand(manager, "button"))}
- ページのフォント、文字サイズ、スクロールは既存のままで変わりません。新規アプリの場合は、ページ全体に mochi のスタイルを当てるか私に確認し、当てるなら --page を付けてください。
- 私が AGENTS.md や CLAUDE.md を変更したくない場合は --no-agents を付けてください。
- 最後にスクリプトが表示する案内を私に見せ、その対応を行う前に確認してください。tokens.css や base.css は自分で import しないでください。

B. Tailwind CSS v4 を使っていない場合
プロジェクトのルートに components.json がなければ、次の内容で作成してください。コンポーネントは aliases で指定したディレクトリに追加されます。プロジェクトのソース構成に合わせて src/ui のパスは調整してください。
${block(componentsJson, "json")}
すでに components.json がある場合は書き換えず、次のコマンドに --path src/mochi を付け、以降のパスもそれに合わせてください。
${block(`${installCommand(manager, "button")} --yes`)}
エントリーファイル（src/main.tsx、Next.js なら app/layout.tsx）でベース CSS を一度だけ import します。プロジェクト独自のスタイルより前、Tailwind CSS v3 を使っている場合はその後に置いてください。
${block(themeImports, "ts")}

どちらの場合も、<html> の lang 属性はアプリの表示言語に合わせてください。

3. スキルを追加する
すでに mochi のスキルがある場合は上書きされるため、実行前に私に確認してください。あなた自身のエージェントに合ったコマンドを実行します。
- Claude Code: ${claude.skill}
- Codex: ${codex.skill}
- その他: ${other.skill} --agent <名前> --yes
  <名前> は ${skillAgents} で確認してください。

4. MCP サーバーを設定する
shadcn の MCP サーバーは mochi のコンポーネント一覧を GitHub から直接取得するため、components.json への追記は不要です。すでに shadcn という名前のサーバーが設定されていれば、そのまま使ってください。
- Claude Code: ${claude.mcp}
- Codex: ${codex.mcp}
  プロジェクト外の ~/.codex/config.toml を更新するため、実行前に私に確認してください。
- その他: mcpServers 形式の設定ファイルを読み込むエージェントなら、既存のサーバー設定を残したまま次の内容を追加してください。
${block(other.mcp, "json")}
  OpenCode のように設定形式が違う場合は、公式ドキュメントに沿って同じサーバーを追加してください。

5. 動作を確認する
- ${listCommand(manager)} でコンポーネント一覧が表示されること。
- 手順 3 の追加先ディレクトリに SKILL.md があること。
- 型チェックとビルドが通ること。
- MCP サーバーは、再起動と私の許可が済むまで使えないことがあります。必要な操作があれば私に伝え、使えるようになったらレジストリに ${brand.repository} を指定して dialog を検索してください。

最後に、作成や変更をしたファイル、変更しなかった箇所、私の方で必要な作業をまとめて報告してください。今後 mochi で UI を作るときは、先にスキルを読んでから進めてください。`,

  zh: ({
    manager,
    claude,
    codex,
    other,
  }) => `帮我在当前项目里装好 mochi，并配好对应的 Skill 和 MCP。

mochi 是基于 Base UI 和纯 CSS 的 React 19 组件库，通过 shadcn CLI 直接把组件源码加进项目。
仓库：${repositoryAddress}
在线预览：${brand.site}

动手前的约定
- 先看一眼项目结构，保持现有的代码风格。
- 需要覆盖、替换、删除已有文件或配置，或者改动项目目录外的文件时，先问过我再动。
- 不要加 --overwrite。如果 CLI 询问是否覆盖已有文件，选“否”，并把差异发给我看。
- 下面的命令用的是 ${manager}。如果项目锁文件对应别的包管理器，以锁文件为准，相应调整命令（bunx、pnpm dlx、npx）。如果项目没有锁文件，已安装 ${manager} 就用 ${manager}，否则改用机器上可用的包管理器。
- 环境里需要已安装 git。
- 不要提交代码。

1. 检查项目环境
项目需要 React 19、TypeScript，以及支持导入 CSS 的构建工具（如 Vite 或 Next.js）。如果当前目录还没有 React 项目，先问我是否用下面的命令初始化，建好后再装依赖。
${block(createCommand(manager))}

2. 添加 mochi
如果项目使用 Tailwind CSS v4，按 A 操作；否则按 B。

A. 使用 Tailwind CSS v4
在项目根目录运行下面的命令。脚本会添加组件，接入引入了 Tailwind 的样式文件，并在 AGENTS.md 中写入一段带标记的设计规则。只有在没有 components.json 时才会新建它，脚本自身不会在项目里留下任何文件。
${block(setupCommand(manager, "button"))}
- 页面原有的字体、字号和滚动方式默认保持不变。如果是新项目，先问我要不要让 mochi 接管整页样式；需要的话加上 --page。
- 如果我不希望改动 AGENTS.md 或 CLAUDE.md，加上 --no-agents。
- 把脚本最后输出的提示发给我看，先问过我再按提示修改。不要自己去引入 tokens.css 或 base.css。

B. 未使用 Tailwind CSS v4
如果根目录没有 components.json，按下面的内容新建一个。组件会装进 aliases 指定的目录；如果源码不在 src 下，把里面的 src/ui 改成实际路径。
${block(componentsJson, "json")}
如果已经有这个文件，不要改它，直接在下面的命令后面加上 --path src/mochi，后面的导入路径也跟着调整。
${block(`${installCommand(manager, "button")} --yes`)}
在入口文件（src/main.tsx，Next.js 是 app/layout.tsx）里引入一次基础样式：放在项目自定义样式前面；如果用了 Tailwind v3，放在 Tailwind 样式后面。
${block(themeImports, "ts")}

无论哪种方式，都把 <html> 的 lang 属性设成产品界面的语言。

3. 安装 Skill
如果项目里已经装过 mochi 的 Skill，运行命令会直接覆盖，执行前先跟我确认。按你对应的 Agent 选择命令：
- Claude Code：${claude.skill}
- Codex：${codex.skill}
- 其他 Agent：${other.skill} --agent <名称> --yes
  <名称> 从 ${skillAgents} 里查。

4. 配置 MCP
shadcn 的 MCP 服务器会直接从 GitHub 读取 mochi 的组件列表，不用写入 components.json。如果已经配过名叫 shadcn 的服务器，直接复用现有的。
- Claude Code：${claude.mcp}
- Codex：${codex.mcp}
  这条命令会写入项目目录外的 ~/.codex/config.toml，运行前先跟我确认。
- 其他 Agent：如果支持 mcpServers 配置，把下面的内容合并进配置文件，保留原有的其他服务器。
${block(other.mcp, "json")}
  如果配置格式不同（比如 OpenCode），参照它的官方文档添加同一个服务器。

5. 检查是否生效
- 运行 ${listCommand(manager)} 能正常列出组件。
- 第 3 步输出的目录里有 SKILL.md。
- 类型检查和构建都能通过。
- MCP 服务器可能要重启 Agent 并由我授权后才生效。把需要我做的操作告诉我；生效后，用它在 ${brand.repository} 里搜一下 dialog。

最后帮我汇总一下新建或改动了哪些文件、哪些地方没动，以及还需要我配合做什么。之后用 mochi 写界面前，先读一遍这个 Skill。`,

  en: ({
    manager,
    claude,
    codex,
    other,
  }) => `Set up mochi in this project, along with its agent skill and MCP server.

mochi is a React 19 component library built on Base UI and plain CSS. The shadcn CLI copies component source files directly into the project.
Repository: ${repositoryAddress}
Live preview: ${brand.site}

Ground rules
- Inspect the project first and follow its existing conventions.
- Ask me before overwriting, replacing, or deleting any file or setting, or changing anything outside this project.
- Never pass --overwrite. If the CLI prompts to overwrite a file, answer no and show me the diff.
- Commands below use ${manager}. If the project's lockfile belongs to a different package manager, follow the lockfile and change the commands accordingly (bunx, pnpm dlx, or npx). If there is no lockfile, use ${manager} if installed; otherwise use a package manager available on the machine.
- Make sure git is installed.
- Do not create any commits.

1. Check the project
mochi requires React 19, TypeScript, and a bundler that supports CSS imports (like Vite or Next.js). If there is no React app in this folder yet, ask me before creating one with this command and then installing dependencies with the package manager:
${block(createCommand(manager))}

2. Add mochi
Use A if the project uses Tailwind CSS v4, otherwise B.

A. With Tailwind CSS v4
Run this in the project root. The script adds the component, connects it to the stylesheet that imports Tailwind, and adds a marked block of design rules to AGENTS.md. It creates components.json only if there is none, and leaves no file of its own behind.
${block(setupCommand(manager, "button"))}
- The page keeps its own font, text size, and scrolling. For a new app, ask me whether mochi should style the whole page; if so, add --page.
- If I do not want AGENTS.md or CLAUDE.md changed, add --no-agents.
- Show me the notes the script prints at the end, and ask before acting on them. Do not import tokens.css or base.css yourself.

B. Without Tailwind CSS v4
If there is no components.json in the project root, create one with this content. Components go into the folder set under aliases (change src/ui if this project puts source files elsewhere):
${block(componentsJson, "json")}
If components.json already exists, leave it alone, pass --path src/mochi to the command below, and update the import paths to match.
${block(`${installCommand(manager, "button")} --yes`)}
Import the tokens and base styles once in the app's entry file (src/main.tsx, or app/layout.tsx in Next.js), after Tailwind v3 if the project uses it and before the app's own stylesheets:
${block(themeImports, "ts")}

In both cases, set the lang attribute on <html> to match the app's UI language.

3. Install the skill
If the mochi skill is already installed, this command replaces it, so ask me first. Run the command for your agent:
- Claude Code: ${claude.skill}
- Codex: ${codex.skill}
- Other agents: ${other.skill} --agent <name> --yes
  Look up <name> in ${skillAgents}.

4. Connect the shadcn MCP server
The shadcn MCP server reads mochi directly from GitHub, so components.json does not need a custom registry entry. If a shadcn server is already configured, keep it as is.
- Claude Code: ${claude.mcp}
- Codex: ${codex.mcp}
  This edits ~/.codex/config.toml outside the project, so ask me first.
- Other agents: if you use an mcpServers config file, merge this entry in without removing existing servers:
${block(other.mcp, "json")}
  If you use a different config format (like OpenCode), follow its docs to add the same server.

5. Check that everything works
- Run ${listCommand(manager)} and confirm it lists mochi's components.
- Confirm SKILL.md exists in the folder printed in step 3.
- Run type checking and a production build, and make sure both pass.
- If I need to restart or approve the MCP server before it works, tell me. If it is already active, test it by looking up dialog in ${brand.repository}.

When you finish, list the files you created or changed, anything you skipped, and any steps left for me. Always read the mochi skill before building UI with mochi.`,
});

export const agentPrompt = (language: SiteLanguage, manager: PackageManager) =>
  textsIn(prompts, language)({ manager, ...agentCommands(manager) });
