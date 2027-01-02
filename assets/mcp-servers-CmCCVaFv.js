var e={texts:{exampleAdd:`新增伺服器`,exampleConfiguration:`從設定檔新增`,exampleServer:`單一伺服器與其工具`,exampleStates:`發生問題時`,addServer:`新增 MCP 伺服器`,source:`網址、指令或 JSON 設定`,brokenJson:`這段 JSON 沒有伺服器設定，請連同大括號複製完整內容。`,unreadable:`請貼上以 https:// 開頭的網址或指令。`,runsHere:`在此電腦上執行`,runsHereText:`這項指令擁有與你相同的權限，請確認信任發布者再繼續。`,name:`名稱`,key:`API 金鑰`,needsKey:`此伺服器需要 API 金鑰，可在其設定中建立。`,wrongKey:`伺服器拒絕了這組金鑰，請確認是否已完整複製。`,reach:`連線至伺服器`,signIn:`登入`,readTools:`讀取工具清單`,notFound:`在此網址找不到 MCP 伺服器`,notFoundText:`許多伺服器的網址會以 /mcp 結尾。`,tryPath:`加 /mcp 重試`,reads:`可查看`,foundReads:`搜尋頁面、開啟頁面、列出近期變更`,changes:`可變更`,foundChanges:`建立、編輯、發布及刪除頁面`,before:`變更前`,asksFirst:`會先向你確認`,connect:`連接`,add:`新增伺服器`,added:e=>`已新增「${e}」`,addedText:`從下一則訊息開始，Agent 就能使用此伺服器。`,addAnother:`繼續新增`,always:`允許`,ask:`詢問`,never:`禁止`,forAll:e=>`${e}：套用至全部`,changed:`已變更`,toolChanged:e=>`「${e}」已變更`,until:`先前`,now:`現在`,publishBefore:`在知識庫中發布頁面`,publishNow:`發布頁面並透過電子郵件寄給公司外部人員`,keepOff:`保持關閉`,review:`檢視變更`,staysOff:`在你重新允許之前，此工具會保持關閉。`,search:`搜尋頁面`,searchWhat:`依關鍵字尋找頁面`,open:`開啟頁面`,openWhat:`讀取內文、圖片與留言`,recent:`列出近期變更`,recentWhat:`查看誰在何時修改了什麼`,create:`建立頁面`,createWhat:`儲存為僅自己可見的草稿`,edit:`編輯頁面`,editWhat:`保留修改前的版本`,publish:`發布頁面`,publishWhat:`發布至知識庫並以郵件寄送`,remove:`刪除頁面`,removeWhat:`30天內可以還原`,server:`團隊知識庫`,connected:`已連接`,more:`更多`,reconnect:`重新連接`,changeKey:`更換金鑰`,rename:`重新命名`,removeServer:`移除伺服器`,address:`網址`,account:`登入帳號`,lastUse:`上次使用`,lastUseValue:`5分鐘前，搜尋頁面`,readGroup:`讀取`,changeGroup:`變更`,state:`狀態`,stateLoading:`載入中`,stateSignIn:`未登入`,stateAway:`無回應`,stateNoTools:`無工具`,signInAgain:`請重新登入`,signInAgainText:`登入已於12月21日過期，工具權限設定仍會保留。`,signInButton:`登入`,away:`伺服器沒有回應`,awayText:`自9:40起便無回應。在此期間，Agent 會先在不使用它的情況下運作。`,tryAgain:`重試`,noTools:`此伺服器未提供任何工具`,noToolsText:`你的帳號可能沒有存取權限。請向知識庫管理員確認後再重新連接。`,since:`新增日期`,sinceValue:`11月3日`,allowAsking:`允許並每次詢問`},code:{"add-server":`import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { AgentStepList, type AgentStepState } from "./ui/agent-steps";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CodeCommand } from "./ui/code-block";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { DescriptionList } from "./ui/metadata";
import { Notice } from "./ui/notice";
import { CenteredPage } from "./ui/page";
import { SecretField } from "./ui/secret-field";
import { Textarea } from "./ui/textarea";

interface ServerInput {
  readonly name: string;
  readonly url?: string;
  readonly command?: string;
  // What came as \`env\` or \`headers\` in a configuration.
  readonly secrets: Readonly<Record<string, string>>;
}

interface WrittenServer {
  readonly url?: string;
  readonly command?: string;
  readonly args?: readonly string[];
  readonly env?: Readonly<Record<string, string>>;
  readonly headers?: Readonly<Record<string, string>>;
}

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
        rest.replaceAll(JSON.stringify(secret), () => \`"$\${name}"\`),
      text,
    ),
    secrets: Object.fromEntries(found),
  };
}

const nameFrom = (text: string) =>
  text.replace(/^(?:www|mcp|api)\\./, "").split(/[./]/)[0] ?? text;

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

function readServer(pasted: string): ServerInput | undefined {
  const text = pasted.trim();
  if (text.startsWith("{")) return readConfiguration(text);
  if (/^https?:\\/\\/\\S+$/.test(text) && URL.canParse(text))
    return { name: nameFrom(new URL(text).hostname), url: text, secrets: {} };
  if (/^[\\w./-]+ \\S/.test(text)) {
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
          title={\`已新增「\${name ?? server?.name ?? ""}」\`}
          description="從下一則訊息開始，Agent 就能使用此伺服器。"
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
              繼續新增
            </Button>
          }
        />
      </Card>
    );
  return (
    <Card size="large">
      <CardHeader>
        <CardTitle>新增 MCP 伺服器</CardTitle>
      </CardHeader>
      <Field invalid={text.trim() !== "" && server === undefined}>
        <FieldLabel>網址、指令或 JSON 設定</FieldLabel>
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
                  ? "這段 JSON 沒有伺服器設定，請連同大括號複製完整內容。"
                  : "請貼上以 https:// 開頭的網址或指令。"
            }
          />
        )}
      </Field>
      {server !== undefined && (
        <>
          {server.command !== undefined && (
            <Notice tone="warning" title="在此電腦上執行">
              <div style={{ ...column, gap: "var(--space-4)" }}>
                這項指令擁有與你相同的權限，請確認信任發布者再繼續。
                {text.trim().startsWith("{") && (
                  <CodeCommand command={server.command} />
                )}
              </div>
            </Notice>
          )}
          <Field>
            <FieldLabel>名稱</FieldLabel>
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
              <FieldLabel>API 金鑰</FieldLabel>
              <SecretField value={key} onValueChange={setKey} autoFocus />
              <FieldMessage
                error={
                  problem === "wrongKey"
                    ? "伺服器拒絕了這組金鑰，請確認是否已完整複製。"
                    : undefined
                }
              >
                此伺服器需要 API 金鑰，可在其設定中建立。
              </FieldMessage>
            </Field>
          )}
        </>
      )}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        {isDone ? (
          <Button tone="primary" onClick={() => setAdded(true)}>
            新增伺服器
          </Button>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={isTrying ? "working" : "idle"}
            disabled={server === undefined || (asksKey && key === "")}
            onClick={tryIt}
          >
            連接
          </FeedbackButton>
        )}
      </div>
      {step !== undefined && (
        <AgentStepList
          steps={[
            { id: "reach", state: stateOf(0), text: "連線至伺服器" },
            { id: "sign-in", state: stateOf(1), text: "登入" },
            { id: "tools", state: stateOf(2), text: "讀取工具清單" },
          ]}
        />
      )}
      {problem === "notFound" && server?.url !== undefined && (
        <Notice
          tone="danger"
          title="在此網址找不到 MCP 伺服器"
          actions={
            <Button
              tone="secondary"
              size="compact"
              onClick={() => {
                setText(new URL("/mcp", server.url).href);
                tryIt();
              }}
            >
              加 /mcp 重試
            </Button>
          }
        >
          許多伺服器的網址會以 /mcp 結尾。
        </Notice>
      )}
      {isDone && (
        <DescriptionList
          items={[
            ["可查看", "搜尋頁面、開啟頁面、列出近期變更"],
            ["可變更", "建立、編輯、發布及刪除頁面"],
            ["變更前", "會先向你確認"],
          ]}
        />
      )}
    </Card>
  );
}

export function AddServer() {
  return (
    <div style={{ display: "grid", width: "100%", minHeight: 720 }}>
      <CenteredPage style={{ placeItems: "start center" }}>
        <ServerForm start="https://wiki.example.com" />
      </CenteredPage>
    </div>
  );
}`,"from-configuration":`import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { AgentStepList, type AgentStepState } from "./ui/agent-steps";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CodeCommand } from "./ui/code-block";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { DescriptionList } from "./ui/metadata";
import { Notice } from "./ui/notice";
import { CenteredPage } from "./ui/page";
import { SecretField } from "./ui/secret-field";
import { Textarea } from "./ui/textarea";

interface ServerInput {
  readonly name: string;
  readonly url?: string;
  readonly command?: string;
  // What came as \`env\` or \`headers\` in a configuration.
  readonly secrets: Readonly<Record<string, string>>;
}

interface WrittenServer {
  readonly url?: string;
  readonly command?: string;
  readonly args?: readonly string[];
  readonly env?: Readonly<Record<string, string>>;
  readonly headers?: Readonly<Record<string, string>>;
}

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
        rest.replaceAll(JSON.stringify(secret), () => \`"$\${name}"\`),
      text,
    ),
    secrets: Object.fromEntries(found),
  };
}

const nameFrom = (text: string) =>
  text.replace(/^(?:www|mcp|api)\\./, "").split(/[./]/)[0] ?? text;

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

function readServer(pasted: string): ServerInput | undefined {
  const text = pasted.trim();
  if (text.startsWith("{")) return readConfiguration(text);
  if (/^https?:\\/\\/\\S+$/.test(text) && URL.canParse(text))
    return { name: nameFrom(new URL(text).hostname), url: text, secrets: {} };
  if (/^[\\w./-]+ \\S/.test(text)) {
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
          title={\`已新增「\${name ?? server?.name ?? ""}」\`}
          description="從下一則訊息開始，Agent 就能使用此伺服器。"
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
              繼續新增
            </Button>
          }
        />
      </Card>
    );
  return (
    <Card size="large">
      <CardHeader>
        <CardTitle>新增 MCP 伺服器</CardTitle>
      </CardHeader>
      <Field invalid={text.trim() !== "" && server === undefined}>
        <FieldLabel>網址、指令或 JSON 設定</FieldLabel>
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
                  ? "這段 JSON 沒有伺服器設定，請連同大括號複製完整內容。"
                  : "請貼上以 https:// 開頭的網址或指令。"
            }
          />
        )}
      </Field>
      {server !== undefined && (
        <>
          {server.command !== undefined && (
            <Notice tone="warning" title="在此電腦上執行">
              <div style={{ ...column, gap: "var(--space-4)" }}>
                這項指令擁有與你相同的權限，請確認信任發布者再繼續。
                {text.trim().startsWith("{") && (
                  <CodeCommand command={server.command} />
                )}
              </div>
            </Notice>
          )}
          <Field>
            <FieldLabel>名稱</FieldLabel>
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
              <FieldLabel>API 金鑰</FieldLabel>
              <SecretField value={key} onValueChange={setKey} autoFocus />
              <FieldMessage
                error={
                  problem === "wrongKey"
                    ? "伺服器拒絕了這組金鑰，請確認是否已完整複製。"
                    : undefined
                }
              >
                此伺服器需要 API 金鑰，可在其設定中建立。
              </FieldMessage>
            </Field>
          )}
        </>
      )}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        {isDone ? (
          <Button tone="primary" onClick={() => setAdded(true)}>
            新增伺服器
          </Button>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={isTrying ? "working" : "idle"}
            disabled={server === undefined || (asksKey && key === "")}
            onClick={tryIt}
          >
            連接
          </FeedbackButton>
        )}
      </div>
      {step !== undefined && (
        <AgentStepList
          steps={[
            { id: "reach", state: stateOf(0), text: "連線至伺服器" },
            { id: "sign-in", state: stateOf(1), text: "登入" },
            { id: "tools", state: stateOf(2), text: "讀取工具清單" },
          ]}
        />
      )}
      {problem === "notFound" && server?.url !== undefined && (
        <Notice
          tone="danger"
          title="在此網址找不到 MCP 伺服器"
          actions={
            <Button
              tone="secondary"
              size="compact"
              onClick={() => {
                setText(new URL("/mcp", server.url).href);
                tryIt();
              }}
            >
              加 /mcp 重試
            </Button>
          }
        >
          許多伺服器的網址會以 /mcp 結尾。
        </Notice>
      )}
      {isDone && (
        <DescriptionList
          items={[
            ["可查看", "搜尋頁面、開啟頁面、列出近期變更"],
            ["可變更", "建立、編輯、發布及刪除頁面"],
            ["變更前", "會先向你確認"],
          ]}
        />
      )}
    </Card>
  );
}

const configuration = \`{
  "mcpServers": {
    "warehouse": {
      "command": "npx",
      "args": ["-y", "@example/warehouse-mcp"],
      "env": { "WAREHOUSE_TOKEN": "wh_live_51f8a07c4e2b" }
    }
  }
}\`;

export function FromConfiguration() {
  return (
    <div style={{ display: "grid", width: "100%", minHeight: 860 }}>
      <CenteredPage style={{ placeItems: "start center" }}>
        <ServerForm start={configuration} />
      </CenteredPage>
    </div>
  );
}`,"one-server":`import {
  Ellipsis,
  KeyRound,
  Pencil,
  RotateCw,
  Server,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardTitle } from "./ui/card";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";
import { DescriptionList } from "./ui/metadata";
import { Notice } from "./ui/notice";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Separator } from "./ui/separator";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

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
  return (
    <SegmentedControl
      size="compact"
      label={label}
      widths="own"
      disabled={disabled}
      options={[
        { value: "always", label: "允許" },
        { value: "ask", label: "詢問" },
        { value: "never", label: "禁止" },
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
  const free = tools.map(({ id }) => id).filter((id) => id !== changed);
  const chosen = new Set(free.map((id) => permissions[id]));
  return (
    <Card>
      <div style={choiceRow}>
        <CardTitle render={<h3 />} style={{ flex: "1 1 180px" }}>
          {heading}
        </CardTitle>
        <PermissionChoice
          label={\`\${heading}：套用至全部\`}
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
                {id === changed && <Badge tone="warning">已變更</Badge>}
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
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{\`「\${"發布頁面"}」已變更\`}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DescriptionList
          items={[
            ["先前", "在知識庫中發布頁面"],
            [
              "現在",
              <strong key="now">發布頁面並透過電子郵件寄給公司外部人員</strong>,
            ],
          ]}
        />
        <DialogFooter style={sideBySide}>
          <DialogClose render={<Button tone="ghost" />}>保持關閉</DialogClose>
          <Button tone="primary" onClick={onAllow}>
            允許並每次詢問
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function OneServer() {
  const tools: readonly Tool[] = [
    { id: "search", name: "搜尋頁面", what: "依關鍵字尋找頁面", writes: false },
    {
      id: "open",
      name: "開啟頁面",
      what: "讀取內文、圖片與留言",
      writes: false,
    },
    {
      id: "recent",
      name: "列出近期變更",
      what: "查看誰在何時修改了什麼",
      writes: false,
    },
    {
      id: "create",
      name: "建立頁面",
      what: "儲存為僅自己可見的草稿",
      writes: true,
    },
    { id: "edit", name: "編輯頁面", what: "保留修改前的版本", writes: true },
    {
      id: "publish",
      name: "發布頁面",
      what: "發布至知識庫並以郵件寄送",
      writes: true,
    },
    { id: "delete", name: "刪除頁面", what: "30天內可以還原", writes: true },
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
            title="團隊知識庫"
            status={<Badge tone="success">已連接</Badge>}
          />
          <PageHeaderActions>
            <Menu>
              <MenuTrigger
                render={
                  <IconButton label="更多" tone="ghost" tooltipAlign="end">
                    <Icon icon={Ellipsis} size={20} />
                  </IconButton>
                }
              />
              <MenuContent label="更多" align="end">
                <MenuItem>
                  <Icon icon={RotateCw} />
                  重新連接
                </MenuItem>
                <MenuItem>
                  <Icon icon={KeyRound} />
                  更換金鑰
                </MenuItem>
                <MenuItem>
                  <Icon icon={Pencil} />
                  重新命名
                </MenuItem>
                <MenuSeparator />
                <MenuItem tone="danger">
                  <Icon icon={Trash2} />
                  移除伺服器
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
                  title={\`「\${"發布頁面"}」已變更\`}
                  actions={
                    <Button
                      tone="primary"
                      size="compact"
                      onClick={() => setReviewing(true)}
                    >
                      檢視變更
                    </Button>
                  }
                >
                  在你重新允許之前，此工具會保持關閉。
                </Notice>
              )}
              <Card>
                <DescriptionList
                  items={[
                    ["新增日期", "11月3日"],
                    ["網址", "https://wiki.example.com/mcp"],
                    ["登入帳號", "maya@example.com"],
                    ["上次使用", "5分鐘前，搜尋頁面"],
                  ]}
                />
              </Card>
              <ToolGroup
                heading="讀取"
                tools={tools.filter(({ writes }) => !writes)}
                {...group}
              />
              <ToolGroup
                heading="變更"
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
}`,"server-states":`import { useEffect, useRef, useState } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton } from "./ui/feedback";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function ServerStates() {
  const [state, setState] = useState("signIn");
  const [isTrying, setTrying] = useState(false);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const again = () => {
    setTrying(true);
    timer.current = window.setTimeout(() => setTrying(false), 1600);
  };
  const said = {
    signIn: [
      "請重新登入",
      "登入已於12月21日過期，工具權限設定仍會保留。",
      "登入",
    ],
    away: [
      "伺服器沒有回應",
      "自9:40起便無回應。在此期間，Agent 會先在不使用它的情況下運作。",
      "重試",
    ],
    noTools: [
      "此伺服器未提供任何工具",
      "你的帳號可能沒有存取權限。請向知識庫管理員確認後再重新連接。",
      "重新連接",
    ],
  }[state];
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="狀態"
        widths="own"
        options={[
          { value: "loading", label: "載入中" },
          { value: "signIn", label: "未登入" },
          { value: "away", label: "無回應" },
          { value: "noTools", label: "無工具" },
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
          <CardTitle>團隊知識庫</CardTitle>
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
}`}};export{e as default};