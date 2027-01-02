var e={texts:{exampleAdd:`서버 추가하기`,exampleConfiguration:`구성으로 추가하기`,exampleServer:`서버 상세와 도구`,exampleStates:`문제가 발생했을 때`,addServer:`MCP 서버 추가`,source:`주소, 명령어 또는 JSON 구성`,brokenJson:`이 JSON에 서버 정보가 없습니다. 중괄호까지 블록 전체를 복사해 주세요.`,unreadable:`https://로 시작하는 주소나 명령어를 붙여넣어 주세요.`,runsHere:`이 컴퓨터에서 실행됩니다`,runsHereText:`이 명령어는 사용자와 동일한 권한으로 실행됩니다. 배포자를 신뢰할 수 있을 때만 계속하세요.`,name:`이름`,key:`API 키`,needsKey:`이 서버는 API 키가 필요합니다. 서버 설정에서 키를 발급받을 수 있습니다.`,wrongKey:`서버에서 이 키를 거부했습니다. 빠짐없이 복사했는지 확인해 주세요.`,reach:`서버 응답 확인`,signIn:`로그인`,readTools:`도구 불러오기`,notFound:`이 주소에서 MCP 서버를 찾을 수 없습니다`,notFoundText:`많은 서버가 /mcp로 끝나는 주소에서 응답합니다.`,tryPath:`/mcp로 시도`,reads:`열람 가능`,foundReads:`페이지 검색, 페이지 열기, 최근 변경 내역 보기`,changes:`변경 가능`,foundChanges:`페이지 만들기, 편집, 게시 및 삭제`,before:`변경 전`,asksFirst:`항상 먼저 확인`,connect:`연결`,add:`서버 추가`,added:e=>`“${e}” 서버를 추가했습니다`,addedText:`다음 메시지부터 에이전트가 이 서버를 사용할 수 있습니다.`,addAnother:`다른 서버 추가`,always:`허용`,ask:`확인`,never:`차단`,forAll:e=>`${e}: 전체 적용`,changed:`변경됨`,toolChanged:e=>`“${e}” 도구가 변경되었습니다`,until:`이전`,now:`현재`,publishBefore:`위키에 페이지를 게시합니다`,publishNow:`페이지를 게시하고 외부인에게 이메일로 보냅니다`,keepOff:`계속 꺼 두기`,review:`내용 확인`,staysOff:`다시 허용하기 전까지 꺼진 상태로 유지됩니다.`,search:`페이지 검색`,searchWhat:`단어로 페이지를 찾습니다`,open:`페이지 열기`,openWhat:`글, 이미지, 댓글을 읽습니다`,recent:`변경 내역 보기`,recentWhat:`변경한 사람과 시점을 봅니다`,create:`페이지 만들기`,createWhat:`나만 보는 초안으로 만듭니다`,edit:`페이지 편집`,editWhat:`이전 버전은 그대로 유지됩니다`,publish:`페이지 게시`,publishWhat:`위키와 이메일로 게시합니다`,remove:`페이지 삭제`,removeWhat:`30일 동안 복원이 가능합니다`,server:`팀 위키`,connected:`연결됨`,more:`더 보기`,reconnect:`다시 연결`,changeKey:`키 변경`,rename:`이름 변경`,removeServer:`서버 제거`,address:`주소`,account:`로그인 계정`,lastUse:`마지막 사용`,lastUseValue:`5분 전, 페이지 검색`,readGroup:`읽기`,changeGroup:`변경`,state:`상태`,stateLoading:`불러오는 중`,stateSignIn:`로그아웃됨`,stateAway:`응답 없음`,stateNoTools:`도구 없음`,signInAgain:`다시 로그인해 주세요`,signInAgainText:`12월 21일에 로그인이 만료되었습니다. 도구 권한 설정은 그대로 유지됩니다.`,signInButton:`로그인`,away:`서버가 응답하지 않습니다`,awayText:`9:40부터 응답이 없습니다. 그동안 에이전트는 이 서버 없이 작동합니다.`,tryAgain:`다시 시도`,noTools:`이 서버에서 제공하는 도구가 없습니다`,noToolsText:`계정에 접근 권한이 없을 수 있습니다. 위키 관리자에게 확인한 뒤 다시 연결해 주세요.`,since:`추가한 날짜`,sinceValue:`11월 3일`,allowAsking:`매번 확인하고 허용`},code:{"add-server":`import { Check } from "lucide-react";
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
          title={\`“\${name ?? server?.name ?? ""}” 서버를 추가했습니다\`}
          description="다음 메시지부터 에이전트가 이 서버를 사용할 수 있습니다."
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
              다른 서버 추가
            </Button>
          }
        />
      </Card>
    );
  return (
    <Card size="large">
      <CardHeader>
        <CardTitle>MCP 서버 추가</CardTitle>
      </CardHeader>
      <Field invalid={text.trim() !== "" && server === undefined}>
        <FieldLabel>주소, 명령어 또는 JSON 구성</FieldLabel>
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
                  ? "이 JSON에 서버 정보가 없습니다. 중괄호까지 블록 전체를 복사해 주세요."
                  : "https://로 시작하는 주소나 명령어를 붙여넣어 주세요."
            }
          />
        )}
      </Field>
      {server !== undefined && (
        <>
          {server.command !== undefined && (
            <Notice tone="warning" title="이 컴퓨터에서 실행됩니다">
              <div style={{ ...column, gap: "var(--space-4)" }}>
                이 명령어는 사용자와 동일한 권한으로 실행됩니다. 배포자를 신뢰할
                수 있을 때만 계속하세요.
                {text.trim().startsWith("{") && (
                  <CodeCommand command={server.command} />
                )}
              </div>
            </Notice>
          )}
          <Field>
            <FieldLabel>이름</FieldLabel>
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
              <FieldLabel>API 키</FieldLabel>
              <SecretField value={key} onValueChange={setKey} autoFocus />
              <FieldMessage
                error={
                  problem === "wrongKey"
                    ? "서버에서 이 키를 거부했습니다. 빠짐없이 복사했는지 확인해 주세요."
                    : undefined
                }
              >
                이 서버는 API 키가 필요합니다. 서버 설정에서 키를 발급받을 수
                있습니다.
              </FieldMessage>
            </Field>
          )}
        </>
      )}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        {isDone ? (
          <Button tone="primary" onClick={() => setAdded(true)}>
            서버 추가
          </Button>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={isTrying ? "working" : "idle"}
            disabled={server === undefined || (asksKey && key === "")}
            onClick={tryIt}
          >
            연결
          </FeedbackButton>
        )}
      </div>
      {step !== undefined && (
        <AgentStepList
          steps={[
            { id: "reach", state: stateOf(0), text: "서버 응답 확인" },
            { id: "sign-in", state: stateOf(1), text: "로그인" },
            { id: "tools", state: stateOf(2), text: "도구 불러오기" },
          ]}
        />
      )}
      {problem === "notFound" && server?.url !== undefined && (
        <Notice
          tone="danger"
          title="이 주소에서 MCP 서버를 찾을 수 없습니다"
          actions={
            <Button
              tone="secondary"
              size="compact"
              onClick={() => {
                setText(new URL("/mcp", server.url).href);
                tryIt();
              }}
            >
              /mcp로 시도
            </Button>
          }
        >
          많은 서버가 /mcp로 끝나는 주소에서 응답합니다.
        </Notice>
      )}
      {isDone && (
        <DescriptionList
          items={[
            ["열람 가능", "페이지 검색, 페이지 열기, 최근 변경 내역 보기"],
            ["변경 가능", "페이지 만들기, 편집, 게시 및 삭제"],
            ["변경 전", "항상 먼저 확인"],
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
          title={\`“\${name ?? server?.name ?? ""}” 서버를 추가했습니다\`}
          description="다음 메시지부터 에이전트가 이 서버를 사용할 수 있습니다."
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
              다른 서버 추가
            </Button>
          }
        />
      </Card>
    );
  return (
    <Card size="large">
      <CardHeader>
        <CardTitle>MCP 서버 추가</CardTitle>
      </CardHeader>
      <Field invalid={text.trim() !== "" && server === undefined}>
        <FieldLabel>주소, 명령어 또는 JSON 구성</FieldLabel>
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
                  ? "이 JSON에 서버 정보가 없습니다. 중괄호까지 블록 전체를 복사해 주세요."
                  : "https://로 시작하는 주소나 명령어를 붙여넣어 주세요."
            }
          />
        )}
      </Field>
      {server !== undefined && (
        <>
          {server.command !== undefined && (
            <Notice tone="warning" title="이 컴퓨터에서 실행됩니다">
              <div style={{ ...column, gap: "var(--space-4)" }}>
                이 명령어는 사용자와 동일한 권한으로 실행됩니다. 배포자를 신뢰할
                수 있을 때만 계속하세요.
                {text.trim().startsWith("{") && (
                  <CodeCommand command={server.command} />
                )}
              </div>
            </Notice>
          )}
          <Field>
            <FieldLabel>이름</FieldLabel>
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
              <FieldLabel>API 키</FieldLabel>
              <SecretField value={key} onValueChange={setKey} autoFocus />
              <FieldMessage
                error={
                  problem === "wrongKey"
                    ? "서버에서 이 키를 거부했습니다. 빠짐없이 복사했는지 확인해 주세요."
                    : undefined
                }
              >
                이 서버는 API 키가 필요합니다. 서버 설정에서 키를 발급받을 수
                있습니다.
              </FieldMessage>
            </Field>
          )}
        </>
      )}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        {isDone ? (
          <Button tone="primary" onClick={() => setAdded(true)}>
            서버 추가
          </Button>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={isTrying ? "working" : "idle"}
            disabled={server === undefined || (asksKey && key === "")}
            onClick={tryIt}
          >
            연결
          </FeedbackButton>
        )}
      </div>
      {step !== undefined && (
        <AgentStepList
          steps={[
            { id: "reach", state: stateOf(0), text: "서버 응답 확인" },
            { id: "sign-in", state: stateOf(1), text: "로그인" },
            { id: "tools", state: stateOf(2), text: "도구 불러오기" },
          ]}
        />
      )}
      {problem === "notFound" && server?.url !== undefined && (
        <Notice
          tone="danger"
          title="이 주소에서 MCP 서버를 찾을 수 없습니다"
          actions={
            <Button
              tone="secondary"
              size="compact"
              onClick={() => {
                setText(new URL("/mcp", server.url).href);
                tryIt();
              }}
            >
              /mcp로 시도
            </Button>
          }
        >
          많은 서버가 /mcp로 끝나는 주소에서 응답합니다.
        </Notice>
      )}
      {isDone && (
        <DescriptionList
          items={[
            ["열람 가능", "페이지 검색, 페이지 열기, 최근 변경 내역 보기"],
            ["변경 가능", "페이지 만들기, 편집, 게시 및 삭제"],
            ["변경 전", "항상 먼저 확인"],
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
        { value: "always", label: "허용" },
        { value: "ask", label: "확인" },
        { value: "never", label: "차단" },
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
          label={\`\${heading}: 전체 적용\`}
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
                {id === changed && <Badge tone="warning">변경됨</Badge>}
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
          <DialogTitle>{\`“\${"페이지 게시"}” 도구가 변경되었습니다\`}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DescriptionList
          items={[
            ["이전", "위키에 페이지를 게시합니다"],
            [
              "현재",
              <strong key="now">
                페이지를 게시하고 외부인에게 이메일로 보냅니다
              </strong>,
            ],
          ]}
        />
        <DialogFooter style={sideBySide}>
          <DialogClose render={<Button tone="ghost" />}>
            계속 꺼 두기
          </DialogClose>
          <Button tone="primary" onClick={onAllow}>
            매번 확인하고 허용
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function OneServer() {
  const tools: readonly Tool[] = [
    {
      id: "search",
      name: "페이지 검색",
      what: "단어로 페이지를 찾습니다",
      writes: false,
    },
    {
      id: "open",
      name: "페이지 열기",
      what: "글, 이미지, 댓글을 읽습니다",
      writes: false,
    },
    {
      id: "recent",
      name: "변경 내역 보기",
      what: "변경한 사람과 시점을 봅니다",
      writes: false,
    },
    {
      id: "create",
      name: "페이지 만들기",
      what: "나만 보는 초안으로 만듭니다",
      writes: true,
    },
    {
      id: "edit",
      name: "페이지 편집",
      what: "이전 버전은 그대로 유지됩니다",
      writes: true,
    },
    {
      id: "publish",
      name: "페이지 게시",
      what: "위키와 이메일로 게시합니다",
      writes: true,
    },
    {
      id: "delete",
      name: "페이지 삭제",
      what: "30일 동안 복원이 가능합니다",
      writes: true,
    },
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
            title="팀 위키"
            status={<Badge tone="success">연결됨</Badge>}
          />
          <PageHeaderActions>
            <Menu>
              <MenuTrigger
                render={
                  <IconButton label="더 보기" tone="ghost" tooltipAlign="end">
                    <Icon icon={Ellipsis} size={20} />
                  </IconButton>
                }
              />
              <MenuContent label="더 보기" align="end">
                <MenuItem>
                  <Icon icon={RotateCw} />
                  다시 연결
                </MenuItem>
                <MenuItem>
                  <Icon icon={KeyRound} />키 변경
                </MenuItem>
                <MenuItem>
                  <Icon icon={Pencil} />
                  이름 변경
                </MenuItem>
                <MenuSeparator />
                <MenuItem tone="danger">
                  <Icon icon={Trash2} />
                  서버 제거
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
                  title={\`“\${"페이지 게시"}” 도구가 변경되었습니다\`}
                  actions={
                    <Button
                      tone="primary"
                      size="compact"
                      onClick={() => setReviewing(true)}
                    >
                      내용 확인
                    </Button>
                  }
                >
                  다시 허용하기 전까지 꺼진 상태로 유지됩니다.
                </Notice>
              )}
              <Card>
                <DescriptionList
                  items={[
                    ["추가한 날짜", "11월 3일"],
                    ["주소", "https://wiki.example.com/mcp"],
                    ["로그인 계정", "maya@example.com"],
                    ["마지막 사용", "5분 전, 페이지 검색"],
                  ]}
                />
              </Card>
              <ToolGroup
                heading="읽기"
                tools={tools.filter(({ writes }) => !writes)}
                {...group}
              />
              <ToolGroup
                heading="변경"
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
      "다시 로그인해 주세요",
      "12월 21일에 로그인이 만료되었습니다. 도구 권한 설정은 그대로 유지됩니다.",
      "로그인",
    ],
    away: [
      "서버가 응답하지 않습니다",
      "9:40부터 응답이 없습니다. 그동안 에이전트는 이 서버 없이 작동합니다.",
      "다시 시도",
    ],
    noTools: [
      "이 서버에서 제공하는 도구가 없습니다",
      "계정에 접근 권한이 없을 수 있습니다. 위키 관리자에게 확인한 뒤 다시 연결해 주세요.",
      "다시 연결",
    ],
  }[state];
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="상태"
        widths="own"
        options={[
          { value: "loading", label: "불러오는 중" },
          { value: "signIn", label: "로그아웃됨" },
          { value: "away", label: "응답 없음" },
          { value: "noTools", label: "도구 없음" },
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
          <CardTitle>팀 위키</CardTitle>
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