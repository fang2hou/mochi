import {
  Check,
  Ellipsis,
  KeyRound,
  Pencil,
  RotateCw,
  Server,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  AgentStepList,
  type AgentStepState,
} from "../../registry/ui/agent-steps";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { CodeCommand } from "../../registry/ui/code-block";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../registry/ui/dialog";
import { EmptyState } from "../../registry/ui/empty-state";
import { FeedbackButton } from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "../../registry/ui/menu";
import { DescriptionList } from "../../registry/ui/metadata";
import { Notice } from "../../registry/ui/notice";
import {
  CenteredPage,
  Page,
  PageBody,
  PageColumn,
} from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SecretField } from "../../registry/ui/secret-field";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Separator } from "../../registry/ui/separator";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Textarea } from "../../registry/ui/textarea";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "MCP サーバー", zh: "MCP 服务器", en: "MCP servers" },
  group: "screens",
  topic: "connecting",
};

export const texts = defineTexts({
  ja: {
    exampleAdd: "サーバーの追加",
    exampleConfiguration: "設定からの追加",
    exampleServer: "サーバーの詳細とツール",
    exampleStates: "問題が起きたとき",
    addServer: "MCP サーバーを追加",
    source: "アドレス、コマンド、または JSON 設定",
    brokenJson:
      "この JSON にはサーバーの設定がありません。波括弧を含めてブロック全体をコピーしてください。",
    unreadable: "https:// で始まるアドレスか、コマンドを貼り付けてください。",
    runsHere: "このコンピューター上で実行されます",
    runsHereText:
      "このコマンドはあなたと同じ権限で動作します。配布元を信頼できる場合のみ続けてください。",
    name: "名前",
    key: "API キー",
    needsKey:
      "このサーバーには API キーが必要です。サーバーの設定画面で作成できます。",
    wrongKey:
      "このキーはサーバーに拒否されました。最後までコピーできているか確認してください。",
    reach: "サーバーを確認",
    signIn: "ログイン",
    readTools: "ツールを読み込み",
    notFound: "このアドレスに MCP サーバーが見つかりません",
    notFoundText: "多くのサーバーは末尾が /mcp のアドレスで応答します。",
    tryPath: "/mcp で試す",
    reads: "閲覧できる内容",
    foundReads: "ページの検索、ページの閲覧、最近の変更の一覧",
    changes: "変更できる内容",
    foundChanges: "ページの作成、編集、公開、削除",
    before: "変更前",
    asksFirst: "毎回確認",
    connect: "接続",
    add: "サーバーを追加",
    added: (name: string) => `「${name}」を追加しました`,
    addedText: "次のメッセージからエージェントが利用できます。",
    addAnother: "もう1つ追加",
    always: "許可",
    ask: "確認",
    never: "禁止",
    forAll: (group: string) => `${group}：すべてに設定`,
    changed: "変更あり",
    toolChanged: (name: string) => `「${name}」の内容が変わりました`,
    until: "これまで",
    now: "現在",
    publishBefore: "ウィキ内にページを公開します",
    publishNow: "ページを公開し、社外の宛先にもメールで送信します",
    keepOff: "オフのままにする",
    review: "内容を確認",
    staysOff: "再度許可するまでオフのままになります。",
    search: "ページを検索",
    searchWhat: "キーワードでページを探します",
    open: "ページを開く",
    openWhat: "本文、画像、コメントを読みます",
    recent: "変更履歴を表示",
    recentWhat: "誰がいつ何を変えたか確認します",
    create: "ページを作成",
    createWhat: "自分だけが見える下書きを作ります",
    edit: "ページを編集",
    editWhat: "編集前の版も残ります",
    publish: "ページを公開",
    publishWhat: "ウィキに公開しメールで送ります",
    remove: "ページを削除",
    removeWhat: "30日間は元に戻せます",
    server: "チームウィキ",
    connected: "接続済み",
    more: "その他",
    reconnect: "再接続",
    changeKey: "キーを変更",
    rename: "名前を変更",
    removeServer: "サーバーを削除",
    address: "アドレス",
    account: "アカウント",
    lastUse: "最終利用",
    lastUseValue: "5分前、ページを検索",
    readGroup: "読み取り",
    changeGroup: "変更",
    state: "状態",
    stateLoading: "読み込み中",
    stateSignIn: "未ログイン",
    stateAway: "応答なし",
    stateNoTools: "ツールなし",
    signInAgain: "もう一度ログインしてください",
    signInAgainText:
      "12月21日にログインの有効期限が切れました。ツールの権限設定は保持されています。",
    signInButton: "ログイン",
    away: "サーバーが応答していません",
    awayText:
      "9:40から応答がありません。その間、エージェントはこのサーバーなしで動作します。",
    tryAgain: "再試行",
    noTools: "利用できるツールがありません",
    noToolsText:
      "アカウントにアクセス権がない可能性があります。ウィキの管理者に確認してから再接続してください。",
    since: "追加日",
    sinceValue: "11月3日",
    allowAsking: "毎回確認して許可",
  },
  zh: {
    exampleAdd: "添加服务器",
    exampleConfiguration: "通过配置添加",
    exampleServer: "单个服务器及其工具",
    exampleStates: "异常状态",
    addServer: "添加 MCP 服务器",
    source: "地址、命令或 JSON 配置",
    brokenJson: "此 JSON 中没有服务器配置。请连同花括号复制完整内容。",
    unreadable: "请粘贴以 https:// 开头的地址或命令。",
    runsHere: "在此电脑上运行",
    runsHereText: "该命令拥有与你相同的操作权限。请仅在信任发布者时继续。",
    name: "名称",
    key: "API 密钥",
    needsKey: "此服务器需要 API 密钥，可在其设置中创建。",
    wrongKey: "服务器拒绝了此密钥，请检查是否已完整复制。",
    reach: "访问服务器",
    signIn: "登录",
    readTools: "读取工具列表",
    notFound: "此地址未找到 MCP 服务器",
    notFoundText: "许多服务器的地址以 /mcp 结尾。",
    tryPath: "加 /mcp 重试",
    reads: "可查看",
    foundReads: "搜索页面、打开页面、查看近期更改",
    changes: "可更改",
    foundChanges: "创建、编辑、发布和删除页面",
    before: "更改前",
    asksFirst: "会先向你确认",
    connect: "连接",
    add: "添加服务器",
    added: (name: string) => `已添加“${name}”`,
    addedText: "从下一条消息起，Agent 即可使用该服务器。",
    addAnother: "继续添加",
    always: "允许",
    ask: "询问",
    never: "禁止",
    forAll: (group: string) => `${group}：应用到全部`,
    changed: "已变更",
    toolChanged: (name: string) => `“${name}”已发生变更`,
    until: "此前",
    now: "现在",
    publishBefore: "在知识库中发布页面",
    publishNow: "发布页面并通过邮件发送给外部人员",
    keepOff: "保持关闭",
    review: "查看变更",
    staysOff: "在你重新允许之前，该工具将保持关闭。",
    search: "搜索页面",
    searchWhat: "按关键词查找页面",
    open: "打开页面",
    openWhat: "读取正文、图片和评论",
    recent: "列出近期更改",
    recentWhat: "查看谁在何时修改了什么",
    create: "创建页面",
    createWhat: "保存为仅你可见的草稿",
    edit: "编辑页面",
    editWhat: "保留修改前的版本",
    publish: "发布页面",
    publishWhat: "发布到知识库并通过邮件发送",
    remove: "删除页面",
    removeWhat: "30天内可以恢复",
    server: "团队知识库",
    connected: "已连接",
    more: "更多",
    reconnect: "重新连接",
    changeKey: "更换密钥",
    rename: "重命名",
    removeServer: "移除服务器",
    address: "地址",
    account: "登录账号",
    lastUse: "上次使用",
    lastUseValue: "5分钟前，搜索页面",
    readGroup: "读取",
    changeGroup: "更改",
    state: "状态",
    stateLoading: "加载中",
    stateSignIn: "未登录",
    stateAway: "无响应",
    stateNoTools: "无工具",
    signInAgain: "请重新登录",
    signInAgainText: "登录已于12月21日过期。工具权限设置已保留。",
    signInButton: "登录",
    away: "服务器无响应",
    awayText: "自9:40起未收到响应。在此期间，Agent 将暂不使用该服务器。",
    tryAgain: "重试",
    noTools: "此服务器未提供任何工具",
    noToolsText:
      "你的账号可能没有访问权限。请联系知识库管理员确认后再重新连接。",
    since: "添加日期",
    sinceValue: "11月3日",
    allowAsking: "允许并每次询问",
  },
  en: {
    exampleAdd: "Adding a server",
    exampleConfiguration: "From a configuration",
    exampleServer: "One server and its tools",
    exampleStates: "When something goes wrong",
    addServer: "Add MCP server",
    source: "Address, command, or JSON configuration",
    brokenJson:
      "This JSON doesn’t include a server. Copy the whole block, braces included.",
    unreadable: "Paste an address starting with https://, or a command.",
    runsHere: "Runs on this computer",
    runsHereText:
      "This command can access anything you can. Continue only if you trust its publisher.",
    name: "Name",
    key: "API key",
    needsKey:
      "This server needs an API key. You can create one in its settings.",
    wrongKey: "The server rejected this key. Make sure you copied all of it.",
    reach: "Reach the server",
    signIn: "Sign in",
    readTools: "Read its tools",
    notFound: "No MCP server at this address",
    notFoundText: "Many servers respond at an address ending in /mcp.",
    tryPath: "Try with /mcp",
    reads: "Can see",
    foundReads: "Search pages, open pages, list recent changes",
    changes: "Can change",
    foundChanges: "Create, edit, publish, and delete pages",
    before: "Before changes",
    asksFirst: "Asks you first",
    connect: "Connect",
    add: "Add server",
    added: (name: string) => `Added “${name}”`,
    addedText: "The agent can use it starting with your next message.",
    addAnother: "Add another",
    always: "Allow",
    ask: "Ask",
    never: "Deny",
    forAll: (group: string) => `${group}: set for all`,
    changed: "Changed",
    toolChanged: (name: string) => `“${name}” has changed`,
    until: "Until now",
    now: "Now",
    publishBefore: "Publishes a page in the wiki",
    publishNow: "Publishes a page and emails it to people outside the company",
    keepOff: "Keep off",
    review: "Review",
    staysOff: "It stays off until you allow it again.",
    search: "Search pages",
    searchWhat: "Finds pages by their text",
    open: "Open a page",
    openWhat: "Reads text, images, and comments",
    recent: "List changes",
    recentWhat: "Shows who changed what, and when",
    create: "Create a page",
    createWhat: "As a draft only you can see",
    edit: "Edit a page",
    editWhat: "Keeps the previous version",
    publish: "Publish a page",
    publishWhat: "In the wiki and by email",
    remove: "Delete a page",
    removeWhat: "Can be restored for 30 days",
    server: "Team wiki",
    connected: "Connected",
    more: "More",
    reconnect: "Reconnect",
    changeKey: "Replace key",
    rename: "Rename",
    removeServer: "Remove server",
    address: "Address",
    account: "Signed in as",
    lastUse: "Last used",
    lastUseValue: "5 minutes ago, Search pages",
    readGroup: "Read",
    changeGroup: "Change",
    state: "State",
    stateLoading: "Loading",
    stateSignIn: "Signed out",
    stateAway: "Unreachable",
    stateNoTools: "No tools",
    signInAgain: "Sign in again",
    signInAgainText:
      "Your sign-in expired on Dec 21. Your tool permissions are kept.",
    signInButton: "Sign in",
    away: "The server isn’t responding",
    awayText:
      "No response since 9:40 AM. The agent will work without it for now.",
    tryAgain: "Try again",
    noTools: "This server offers no tools",
    noToolsText:
      "Your account may not have access. Check with whoever runs the wiki, then reconnect.",
    since: "Added",
    sinceValue: "November 3",
    allowAsking: "Allow, but ask first",
  },
});

interface ServerInput {
  readonly name: string;
  readonly url?: string;
  readonly command?: string;
  // What came as `env` or `headers` in a configuration.
  readonly secrets: Readonly<Record<string, string>>;
}

interface WrittenServer {
  readonly url?: string;
  readonly command?: string;
  readonly args?: readonly string[];
  readonly env?: Readonly<Record<string, string>>;
  readonly headers?: Readonly<Record<string, string>>;
}

// The secrets go out of the text and into fields of their own; it keeps their names, as `$NAME`.
function withoutSecrets(text: string): {
  readonly text: string;
  readonly secrets: Readonly<Record<string, string>>;
} {
  const found = Object.entries(readConfiguration(text)?.secrets ?? {}).filter(
    ([, secret]) => secret !== "" && !secret.startsWith("$"),
  );
  return {
    text: found.reduce(
      (rest, [name, secret]) =>
        rest.replaceAll(JSON.stringify(secret), () => `"$${name}"`),
      text,
    ),
    secrets: Object.fromEntries(found),
  };
}

const nameFrom = (text: string) =>
  text.replace(/^(?:www|mcp|api)\./, "").split(/[./]/)[0] ?? text;

function readConfiguration(text: string): ServerInput | undefined {
  try {
    const written = JSON.parse(text) as Record<string, unknown>;
    const servers = (written["mcpServers"] ?? written) as Readonly<
      Record<string, WrittenServer>
    >;
    const [first] = Object.entries(servers);
    if (first === undefined) return undefined;
    const [name, { url, command, args = [], env, headers }] = first;
    if (url === undefined && command === undefined) return undefined;
    return {
      name,
      ...(url === undefined
        ? { command: [command, ...args].join(" ") }
        : { url }),
      secrets: { ...headers, ...env },
    };
  } catch {
    return undefined;
  }
}

// An address, a command, or the configuration another app gives: whatever was pasted, it is read the same way.
function readServer(pasted: string): ServerInput | undefined {
  const text = pasted.trim();
  if (text.startsWith("{")) return readConfiguration(text);
  if (/^https?:\/\/\S+$/.test(text) && URL.canParse(text))
    return { name: nameFrom(new URL(text).hostname), url: text, secrets: {} };
  if (/^[\w./-]+ \S/.test(text)) {
    const package_ = text.split(" ").find((word) => word.includes("/"));
    return {
      name: package_?.split("/").at(-1) ?? text.split(" ")[0]!,
      command: text,
      secrets: {},
    };
  }
  return undefined;
}

type Problem = "notFound" | "needsKey" | "wrongKey";

// Stands in for the connection: how far it gets, and what stops it there.
function problemOf(server: ServerInput, key: string): Problem | undefined {
  if (server.url === undefined) return undefined;
  if (!new URL(server.url).pathname.startsWith("/mcp")) return "notFound";
  if (key === "") return "needsKey";
  return key.length < 8 ? "wrongKey" : undefined;
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

interface ServerFormProps {
  readonly start: string;
}

function ServerForm({ start }: ServerFormProps) {
  const t = useTexts(texts);
  const [text, setText] = useState(() => withoutSecrets(start).text);
  const [secrets, setSecrets] = useState(() => withoutSecrets(start).secrets);
  const [name, setName] = useState<string>();
  const [key, setKey] = useState("");
  const [asksKey, setAsksKey] = useState(false);
  const [step, setStep] = useState<number>();
  const [problem, setProblem] = useState<Problem>();
  const [isAdded, setAdded] = useState(false);
  const server = readServer(text);
  const isDone = step === 3;
  const isTrying = step !== undefined && !isDone && problem === undefined;

  // One step after the other; it stays at the one that failed.
  useEffect(() => {
    if (!isTrying || server === undefined) return undefined;
    const timer = window.setTimeout(() => {
      const found = problemOf(server, key);
      if (found === "notFound" && step === 0) setProblem(found);
      else if (found !== undefined && found !== "notFound" && step === 1) {
        setProblem(found);
        setAsksKey(true);
      } else setStep(step + 1);
    }, 900);
    return () => window.clearTimeout(timer);
  });

  const change = (next: string) => {
    const read = withoutSecrets(next);
    setText(read.text);
    setSecrets((now) => ({ ...now, ...read.secrets }));
    setStep(undefined);
    setProblem(undefined);
  };
  const tryIt = () => {
    setProblem(undefined);
    setStep(0);
  };
  const stateOf = (at: number): AgentStepState =>
    step === undefined || at > step
      ? "waiting"
      : at < step
        ? "done"
        : problem === undefined
          ? "running"
          : problem === "needsKey"
            ? "waiting"
            : "failed";

  if (isAdded)
    return (
      <Card size="large">
        <EmptyState
          icon={Check}
          title={t.added(name ?? server?.name ?? "")}
          description={t.addedText}
          actions={
            <Button
              tone="primary"
              onClick={() => {
                setAdded(false);
                setAsksKey(false);
                setKey("");
                setName(undefined);
                change("");
              }}
            >
              {t.addAnother}
            </Button>
          }
        />
      </Card>
    );
  return (
    <Card size="large">
      <CardHeader>
        <CardTitle>{t.addServer}</CardTitle>
      </CardHeader>
      <Field invalid={text.trim() !== "" && server === undefined}>
        <FieldLabel>{t.source}</FieldLabel>
        <Textarea
          minRows={1}
          maxRows={12}
          value={text}
          onValueChange={change}
          readOnly={isTrying}
          placeholder="https://mcp.example.com/mcp"
          spellCheck={false}
          autoCapitalize="none"
          style={{ fontFamily: "ui-monospace, Menlo, Consolas, monospace" }}
        />
        {server === undefined && (
          <FieldMessage
            error={
              text.trim() === ""
                ? undefined
                : text.trim().startsWith("{")
                  ? t.brokenJson
                  : t.unreadable
            }
          />
        )}
      </Field>
      {server !== undefined && (
        <>
          {server.command !== undefined && (
            <Notice tone="warning" title={t.runsHere}>
              <div style={{ ...column, gap: "var(--space-4)" }}>
                {t.runsHereText}
                {text.trim().startsWith("{") && (
                  <CodeCommand command={server.command} />
                )}
              </div>
            </Notice>
          )}
          <Field>
            <FieldLabel>{t.name}</FieldLabel>
            <Input value={name ?? server.name} onValueChange={setName} />
          </Field>
          {Object.keys(server.secrets).map((label) => (
            <Field key={label}>
              <FieldLabel>
                <code translate="no">{label}</code>
              </FieldLabel>
              <SecretField saved={secrets[label]?.slice(-4)} />
            </Field>
          ))}
          {asksKey && (
            <Field invalid={problem === "wrongKey"}>
              <FieldLabel>{t.key}</FieldLabel>
              <SecretField value={key} onValueChange={setKey} autoFocus />
              <FieldMessage
                error={problem === "wrongKey" ? t.wrongKey : undefined}
              >
                {t.needsKey}
              </FieldMessage>
            </Field>
          )}
        </>
      )}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        {isDone ? (
          <Button tone="primary" onClick={() => setAdded(true)}>
            {t.add}
          </Button>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={isTrying ? "working" : "idle"}
            disabled={server === undefined || (asksKey && key === "")}
            onClick={tryIt}
          >
            {t.connect}
          </FeedbackButton>
        )}
      </div>
      {step !== undefined && (
        <AgentStepList
          steps={[
            { id: "reach", state: stateOf(0), text: t.reach },
            { id: "sign-in", state: stateOf(1), text: t.signIn },
            { id: "tools", state: stateOf(2), text: t.readTools },
          ]}
        />
      )}
      {problem === "notFound" && server?.url !== undefined && (
        <Notice
          tone="danger"
          title={t.notFound}
          actions={
            <Button
              tone="secondary"
              size="compact"
              onClick={() => {
                setText(new URL("/mcp", server.url).href);
                tryIt();
              }}
            >
              {t.tryPath}
            </Button>
          }
        >
          {t.notFoundText}
        </Notice>
      )}
      {isDone && (
        <DescriptionList
          items={[
            [t.reads, t.foundReads],
            [t.changes, t.foundChanges],
            [t.before, t.asksFirst],
          ]}
        />
      )}
    </Card>
  );
}

function AddServer() {
  return (
    <div style={{ display: "grid", width: "100%", minHeight: 720 }}>
      <CenteredPage style={{ placeItems: "start center" }}>
        <ServerForm start="https://wiki.example.com" />
      </CenteredPage>
    </div>
  );
}

const configuration = `{
  "mcpServers": {
    "warehouse": {
      "command": "npx",
      "args": ["-y", "@example/warehouse-mcp"],
      "env": { "WAREHOUSE_TOKEN": "wh_live_51f8a07c4e2b" }
    }
  }
}`;

function FromConfiguration() {
  return (
    <div style={{ display: "grid", width: "100%", minHeight: 860 }}>
      <CenteredPage style={{ placeItems: "start center" }}>
        <ServerForm start={configuration} />
      </CenteredPage>
    </div>
  );
}

type Permission = "always" | "ask" | "never";

interface Tool {
  readonly id: string;
  readonly name: string;
  readonly what: string;
  readonly writes: boolean;
}

interface PermissionChoiceProps {
  readonly label: string;
  // Without one the tools below it have different ones.
  readonly value: Permission | undefined;
  readonly onChange: (value: Permission) => void;
  readonly disabled?: boolean;
}

function PermissionChoice({
  label,
  value,
  onChange,
  disabled = false,
}: PermissionChoiceProps) {
  const t = useTexts(texts);
  return (
    <SegmentedControl
      size="compact"
      label={label}
      widths="own"
      disabled={disabled}
      options={[
        { value: "always", label: t.always },
        { value: "ask", label: t.ask },
        { value: "never", label: t.never },
      ]}
      value={value}
      onValueChange={onChange}
    />
  );
}

const row = {
  display: "flex",
  alignItems: "center",
  gap: "var(--space-6)",
} as const;

// Where a name and its choice have no room side by side, the choice goes below.
const choiceRow = {
  ...row,
  flexWrap: "wrap",
  rowGap: "var(--space-3)",
} as const;

const quiet = {
  display: "block",
  color: "var(--color-text-2)",
  fontSize: "var(--text-label)",
  lineHeight: "var(--leading-label)",
} as const;

interface ToolGroupProps {
  readonly heading: string;
  readonly tools: readonly Tool[];
  readonly permissions: Readonly<Record<string, Permission>>;
  readonly changed: string | undefined;
  readonly onChange: (ids: readonly string[], value: Permission) => void;
}

function ToolGroup({
  heading,
  tools,
  permissions,
  changed,
  onChange,
}: ToolGroupProps) {
  const t = useTexts(texts);
  const free = tools.map(({ id }) => id).filter((id) => id !== changed);
  const chosen = new Set(free.map((id) => permissions[id]));
  return (
    <Card>
      <div style={choiceRow}>
        <CardTitle render={<h3 />} style={{ flex: "1 1 180px" }}>
          {heading}
        </CardTitle>
        <PermissionChoice
          label={t.forAll(heading)}
          value={chosen.size === 1 ? [...chosen][0] : undefined}
          onChange={(value) => onChange(free, value)}
        />
      </div>
      <Separator />
      <ul style={{ ...column, margin: 0, padding: 0, listStyle: "none" }}>
        {tools.map(({ id, name, what }) => (
          <li key={id} style={choiceRow}>
            <span className="ui-ink-box" style={{ flex: "1 1 180px" }}>
              <span style={{ ...row, gap: "var(--space-4)" }}>
                <strong>{name}</strong>
                {id === changed && <Badge tone="warning">{t.changed}</Badge>}
              </span>
              <span style={quiet}>{what}</span>
            </span>
            <PermissionChoice
              label={name}
              value={id === changed ? "never" : permissions[id]}
              disabled={id === changed}
              onChange={(value) => onChange([id], value)}
            />
          </li>
        ))}
      </ul>
    </Card>
  );
}

// Two buttons of one width, one below the other where their words need the room.
const sideBySide = {
  gridAutoFlow: "row",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
  alignSelf: "stretch",
} as const;

interface ChangedToolProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onAllow: () => void;
}

function ChangedTool({ open, onOpenChange, onAllow }: ChangedToolProps) {
  const t = useTexts(texts);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.toolChanged(t.publish)}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DescriptionList
          items={[
            [t.until, t.publishBefore],
            [t.now, <strong key="now">{t.publishNow}</strong>],
          ]}
        />
        <DialogFooter style={sideBySide}>
          <DialogClose render={<Button tone="ghost" />}>
            {t.keepOff}
          </DialogClose>
          <Button tone="primary" onClick={onAllow}>
            {t.allowAsking}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function OneServer() {
  const t = useTexts(texts);
  const tools: readonly Tool[] = [
    { id: "search", name: t.search, what: t.searchWhat, writes: false },
    { id: "open", name: t.open, what: t.openWhat, writes: false },
    { id: "recent", name: t.recent, what: t.recentWhat, writes: false },
    { id: "create", name: t.create, what: t.createWhat, writes: true },
    { id: "edit", name: t.edit, what: t.editWhat, writes: true },
    { id: "publish", name: t.publish, what: t.publishWhat, writes: true },
    { id: "delete", name: t.remove, what: t.removeWhat, writes: true },
  ];
  const [permissions, setPermissions] = useState<
    Readonly<Record<string, Permission>>
  >({
    search: "always",
    open: "always",
    recent: "always",
    create: "ask",
    edit: "ask",
    publish: "never",
    delete: "never",
  });
  const [changed, setChanged] = useState<string | undefined>("publish");
  const [isReviewing, setReviewing] = useState(false);
  const change = (ids: readonly string[], value: Permission) =>
    setPermissions((now) => ({
      ...now,
      ...Object.fromEntries(ids.map((id) => [id, value])),
    }));
  const group = { permissions, changed, onChange: change };
  return (
    <div style={{ width: "100%", height: 760 }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={Server}
            title={t.server}
            status={<Badge tone="success">{t.connected}</Badge>}
          />
          <PageHeaderActions>
            <Menu>
              <MenuTrigger
                render={
                  <IconButton label={t.more} tone="ghost" tooltipAlign="end">
                    <Icon icon={Ellipsis} size={20} />
                  </IconButton>
                }
              />
              <MenuContent label={t.more} align="end">
                <MenuItem>
                  <Icon icon={RotateCw} />
                  {t.reconnect}
                </MenuItem>
                <MenuItem>
                  <Icon icon={KeyRound} />
                  {t.changeKey}
                </MenuItem>
                <MenuItem>
                  <Icon icon={Pencil} />
                  {t.rename}
                </MenuItem>
                <MenuSeparator />
                <MenuItem tone="danger">
                  <Icon icon={Trash2} />
                  {t.removeServer}
                </MenuItem>
              </MenuContent>
            </Menu>
          </PageHeaderActions>
        </PageHeader>
        <PageBody
          columns="minmax(0, 640px)"
          style={{ justifyContent: "center" }}
        >
          <ScrollArea>
            <PageColumn>
              {changed !== undefined && (
                <Notice
                  tone="warning"
                  title={t.toolChanged(t.publish)}
                  actions={
                    <Button
                      tone="primary"
                      size="compact"
                      onClick={() => setReviewing(true)}
                    >
                      {t.review}
                    </Button>
                  }
                >
                  {t.staysOff}
                </Notice>
              )}
              <Card>
                <DescriptionList
                  items={[
                    [t.since, t.sinceValue],
                    [t.address, "https://wiki.example.com/mcp"],
                    [t.account, "maya@example.com"],
                    [t.lastUse, t.lastUseValue],
                  ]}
                />
              </Card>
              <ToolGroup
                heading={t.readGroup}
                tools={tools.filter(({ writes }) => !writes)}
                {...group}
              />
              <ToolGroup
                heading={t.changeGroup}
                tools={tools.filter(({ writes }) => writes)}
                {...group}
              />
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
      <ChangedTool
        open={isReviewing}
        onOpenChange={setReviewing}
        onAllow={() => {
          setReviewing(false);
          setChanged(undefined);
          change(["publish"], "ask");
        }}
      />
    </div>
  );
}

function ServerStates() {
  const t = useTexts(texts);
  const [state, setState] = useState("signIn");
  const [isTrying, setTrying] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const again = () => {
    setTrying(true);
    timer.current = window.setTimeout(() => setTrying(false), 1600);
  };
  const said = {
    signIn: [t.signInAgain, t.signInAgainText, t.signInButton],
    away: [t.away, t.awayText, t.tryAgain],
    noTools: [t.noTools, t.noToolsText, t.reconnect],
  }[state];
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label={t.state}
        widths="own"
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "signIn", label: t.stateSignIn },
          { value: "away", label: t.stateAway },
          { value: "noTools", label: t.stateNoTools },
        ]}
        value={state}
        onValueChange={(next) => {
          window.clearTimeout(timer.current);
          setTrying(false);
          setState(next);
        }}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 220 }}>
        <CardHeader>
          <CardTitle>{t.server}</CardTitle>
          <CardDescription>https://wiki.example.com/mcp</CardDescription>
        </CardHeader>
        <ContentTransition
          value={state}
          loading={state === "loading"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={2} />
            </SkeletonGroup>
          }
        >
          {said !== undefined && (
            <Notice
              tone={state === "away" ? "danger" : "warning"}
              title={said[0]}
              actions={
                <FeedbackButton
                  tone="primary"
                  size="compact"
                  feedback={isTrying ? "working" : "idle"}
                  onClick={again}
                >
                  {said[2]}
                </FeedbackButton>
              }
            >
              {said[1]}
            </Notice>
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}

export default function McpServersDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleAdd} flush of={AddServer} />
      <Example title={t.exampleConfiguration} flush of={FromConfiguration} />
      <Example title={t.exampleServer} flush of={OneServer} />
      <Example title={t.exampleStates} ground="desk" of={ServerStates} />
    </Examples>
  );
}
