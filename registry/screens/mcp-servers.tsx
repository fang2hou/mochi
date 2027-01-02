"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import {
  AgentStepList,
  type AgentStepState,
} from "@/registry/mochi/ui/agent-steps";
import { Button } from "@/registry/mochi/ui/button";
import { Card, CardHeader, CardTitle } from "@/registry/mochi/ui/card";
import { CodeCommand } from "@/registry/mochi/ui/code-block";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { FeedbackButton } from "@/registry/mochi/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "@/registry/mochi/ui/field";
import { Input } from "@/registry/mochi/ui/input";
import { DescriptionList } from "@/registry/mochi/ui/metadata";
import { Notice } from "@/registry/mochi/ui/notice";
import { CenteredPage } from "@/registry/mochi/ui/page";
import { SecretField } from "@/registry/mochi/ui/secret-field";
import { Textarea } from "@/registry/mochi/ui/textarea";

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
          title={`Added “${name ?? server?.name ?? ""}”`}
          description="The agent can use it starting with your next message."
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
              Add another
            </Button>
          }
        />
      </Card>
    );
  return (
    <Card size="large">
      <CardHeader>
        <CardTitle>Add MCP server</CardTitle>
      </CardHeader>
      <Field invalid={text.trim() !== "" && server === undefined}>
        <FieldLabel>Address, command, or JSON configuration</FieldLabel>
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
                  ? "This JSON has no server in it"
                  : "Paste a full URL or a command"
            }
          />
        )}
      </Field>
      {server !== undefined && (
        <>
          {server.command !== undefined && (
            <Notice tone="warning" title="Runs on this computer">
              <div style={{ ...column, gap: "var(--space-4)" }}>
                This command can access anything you can. Continue only if you
                trust its publisher.
                {text.trim().startsWith("{") && (
                  <CodeCommand command={server.command} />
                )}
              </div>
            </Notice>
          )}
          <Field>
            <FieldLabel>Name</FieldLabel>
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
              <FieldLabel>API key</FieldLabel>
              <SecretField value={key} onValueChange={setKey} autoFocus />
              <FieldMessage
                error={
                  problem === "wrongKey"
                    ? "The server rejected this key"
                    : undefined
                }
              >
                Create one in the server’s settings
              </FieldMessage>
            </Field>
          )}
        </>
      )}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        {isDone ? (
          <Button tone="primary" onClick={() => setAdded(true)}>
            Add server
          </Button>
        ) : (
          <FeedbackButton
            tone="primary"
            feedback={isTrying ? "working" : "idle"}
            disabled={server === undefined || (asksKey && key === "")}
            onClick={tryIt}
          >
            Connect
          </FeedbackButton>
        )}
      </div>
      {step !== undefined && (
        <AgentStepList
          steps={[
            { id: "reach", state: stateOf(0), text: "Reach the server" },
            { id: "sign-in", state: stateOf(1), text: "Sign in" },
            { id: "tools", state: stateOf(2), text: "Read its tools" },
          ]}
        />
      )}
      {problem === "notFound" && server?.url !== undefined && (
        <Notice
          tone="danger"
          title="No MCP server at this address"
          actions={
            <Button
              tone="secondary"
              size="compact"
              onClick={() => {
                setText(new URL("/mcp", server.url).href);
                tryIt();
              }}
            >
              Try with /mcp
            </Button>
          }
        >
          Many servers respond at an address ending in /mcp.
        </Notice>
      )}
      {isDone && (
        <DescriptionList
          items={[
            ["Can see", "Search pages, open pages, list recent changes"],
            ["Can change", "Create, edit, publish, and delete pages"],
            ["Before changes", "Asks you first"],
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
}
