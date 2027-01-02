import { defineTexts } from "./define-texts";

export const screenTexts = defineTexts({
  ja: {
    sides: "コンポーネントと画面例の切り替え",
    components: "コンポーネント",
    screens: "画面例",
    allScreens: "画面例の一覧",
    allScreensText:
      "コンポーネントを組み合わせて作った画面です。コピーして、アプリの出発点として使えます。",
    componentsWay:
      "ボタンや入力欄などの部品です。必要なものだけをひとつずつ追加できます。",
    screensWay:
      "部品を組み合わせた一画面です。丸ごとコピーして、アプリの土台にできます。",
    width: "画面の幅",
    desktop: "デスクトップ",
    tablet: "タブレット",
    phone: "スマートフォン",
    alone: "この画面だけを新しいタブで開く",
    use: "この画面を使う",
    byCommand: "コマンドで追加する",
    byCommandNote: "画面と、使われているコンポーネントがまとめて入ります。",
    byAgent: "エージェントに頼む",
    byAgentNote: "追加から文言とデータの差し替えまでを頼むプロンプトです。",
    byHand: "コードをコピーする",
    byHandNote: "コンポーネントは別に追加してください。",
    copyPrompt: "プロンプトをコピー",
    copyCode: "コードをコピー",
    copyPartsCommand: "追加コマンドをコピー",
    madeOf: "使っているコンポーネント",
    states: "状態",
    code: "コード",
    file: "ファイル",
    usedIn: "このコンポーネントを使った画面",
    reviewed: "作者レビュー済み",
  },
  zh: {
    sides: "切换组件与范例",
    components: "组件",
    screens: "范例",
    allScreens: "全部范例",
    allScreensText: "用组件拼好的完整页面，复制过去就能当作应用的起点。",
    componentsWay: "按钮、输入框这样的基础部件，用到哪个装哪个。",
    screensWay: "用组件拼好的完整页面，整页复制，直接当作应用的起点。",
    width: "页面宽度",
    desktop: "桌面",
    tablet: "平板",
    phone: "手机",
    alone: "在新标签页中单独打开",
    use: "使用这个页面",
    byCommand: "用命令添加",
    byCommandNote: "页面和用到的组件会一起装好。",
    byAgent: "交给 Agent",
    byAgentNote: "一段提示词，从添加页面到替换文案和数据都交代清楚。",
    byHand: "复制代码",
    byHandNote: "用到的组件需要另外安装。",
    copyPrompt: "复制提示词",
    copyCode: "复制代码",
    copyPartsCommand: "复制安装命令",
    madeOf: "用到的组件",
    states: "各种状态",
    code: "代码",
    file: "文件",
    usedIn: "用到这个组件的范例",
    reviewed: "作者已审阅",
  },
  en: {
    sides: "Components or screens",
    components: "Components",
    screens: "Screens",
    allScreens: "All screens",
    allScreensText:
      "Complete screens put together from the components. Copy one as the starting point of your app.",
    componentsWay:
      "The basic parts, such as buttons and fields. Install just the ones you need.",
    screensWay:
      "Complete screens put together from those parts. Copy one and build your app from there.",
    width: "Screen width",
    desktop: "Desktop",
    tablet: "Tablet",
    phone: "Phone",
    alone: "Open on its own in a new tab",
    use: "Use this screen",
    byCommand: "Add it with a command",
    byCommandNote: "Brings the screen and every component it uses.",
    byAgent: "Hand it to an agent",
    byAgentNote:
      "A prompt that covers adding the screen and replacing its texts and data.",
    byHand: "Copy the code",
    byHandNote: "Install the components it uses separately.",
    copyPrompt: "Copy prompt",
    copyCode: "Copy code",
    copyPartsCommand: "Copy install command",
    madeOf: "Components used",
    states: "States",
    code: "Code",
    file: "File",
    usedIn: "Screens with this component",
    reviewed: "Reviewed by the author",
  },
});

interface ScreenToTake {
  readonly title: string;
  // How it comes into the project.
  readonly adding: string;
  // Where it is seen alone.
  readonly address: string;
}

export const screenPrompts = defineTexts<(screen: ScreenToTake) => string>({
  ja: ({
    title,
    adding,
    address,
  }) => `mochi の画面例「${title}」をこのアプリに追加してください。

1. ${adding}
2. どのページに表示するかを私に確認し、そこに組み込む。
3. サンプルの文言とデータを、このアプリのものに差し替える。サーバーの代わりをしている関数は、実際の通信に置き換える。
4. 型チェックとビルドが通ることを確認し、変更点をまとめて報告する。

見本: ${address}`,
  zh: ({
    title,
    adding,
    address,
  }) => `把 mochi 的范例页面“${title}”加到这个应用里。

1. ${adding}
2. 先问我放在哪个页面，再接进去。
3. 把示例文案和数据换成这个应用自己的，并把代替服务器的那个函数换成真实请求。
4. 确认类型检查和构建都能通过，最后告诉我改了什么。

效果参考：${address}`,
  en: ({
    title,
    adding,
    address,
  }) => `Add the mochi screen “${title}” to this app.

1. ${adding}
2. Ask me which page it belongs on, then put it there.
3. Replace the sample texts and data with those of this app, and the function that stands in for the server with real requests.
4. Make sure type checking and the build pass, then tell me what you changed.

What it looks like: ${address}`,
});

interface ScreenSource {
  readonly command: string;
  // Its code on GitHub.
  readonly file: string;
  readonly name: string;
}

export const screenSteps = defineTexts<{
  readonly byCommand: (screen: ScreenSource) => string;
  readonly fromGitHub: (screen: ScreenSource) => string;
}>({
  ja: {
    byCommand: ({ command }) =>
      `プロジェクトのルートで ${command} を実行する。画面と、使われているコンポーネントがコピーされます。既存のファイルが変わる場合は、先に --dry-run の結果を見せてください。`,
    fromGitHub: ({ command, file, name }) =>
      `プロジェクトのルートで ${command} を実行する。使われているコンポーネントがコピーされ、スタイルも読み込まれます。既存のファイルが変わる場合は、先に --dry-run の結果を見せてください。次に ${file} を、アプリのコンポーネントを置くフォルダーの screens/${name}/${name}.tsx に保存し、@/registry/mochi/ui/ で始まるインポートを、コマンドが表示したフォルダーに合わせて書き換える。`,
  },
  zh: {
    byCommand: ({ command }) =>
      `在项目根目录运行 ${command}，它会复制这个页面和用到的全部组件。如果会改动已有文件，先加 --dry-run 运行，把结果给我看。`,
    fromGitHub: ({ command, file, name }) =>
      `在项目根目录运行 ${command}，它会复制用到的全部组件并接好样式。如果会改动已有文件，先加 --dry-run 运行，把结果给我看。然后把 ${file} 存到应用组件目录下的 screens/${name}/${name}.tsx，并把以 @/registry/mochi/ui/ 开头的导入路径改成命令输出的那个文件夹。`,
  },
  en: {
    byCommand: ({ command }) =>
      `Run ${command} in the project root. It copies the screen and every component it uses. If that would change existing files, show me the result of --dry-run first.`,
    fromGitHub: ({ command, file, name }) =>
      `Run ${command} in the project root. It copies every component the screen uses and connects the styles. If that would change existing files, show me the result of --dry-run first. Then save ${file} as screens/${name}/${name}.tsx in the folder of the app’s own components, and point the imports that begin with @/registry/mochi/ui/ to the folder the command printed.`,
  },
});
