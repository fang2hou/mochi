"use client";

import { ArrowLeft, ArrowRight, BookOpen, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import { ButtonPair } from "@/registry/mochi/ui/button-pair";
import { CodeCommand } from "@/registry/mochi/ui/code-block";
import {
  CodeVersions,
  CommandVersions,
} from "@/registry/mochi/ui/code-versions";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/mochi/ui/command";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { CopyButton } from "@/registry/mochi/ui/copy-button";
import { Notice } from "@/registry/mochi/ui/notice";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Icon } from "@/registry/mochi/ui/icon";
import { Shortcut } from "@/registry/mochi/ui/kbd";
import { MessageRating, type Rating } from "@/registry/mochi/ui/message";
import { InlineMeta } from "@/registry/mochi/ui/metadata";
import { Page } from "@/registry/mochi/ui/page";
import { PageContents } from "@/registry/mochi/ui/page-contents";
import { Prose, ProseTable } from "@/registry/mochi/ui/prose";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { Separator } from "@/registry/mochi/ui/separator";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/mochi/ui/sidebar";
import { Select } from "@/registry/mochi/ui/select";
import { Surface } from "@/registry/mochi/ui/surface";
import { Textarea } from "@/registry/mochi/ui/textarea";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";

const installs = [
  { value: "npm", label: "npm", code: "npm install @example/invoices" },
  { value: "pnpm", label: "pnpm", code: "pnpm add @example/invoices" },
  { value: "yarn", label: "yarn", code: "yarn add @example/invoices" },
  { value: "bun", label: "bun", code: "bun add @example/invoices" },
];

const checks = [
  {
    value: "typescript",
    label: "TypeScript",
    code: `import { readEvent } from "@example/invoices";

app.post("/webhooks", (request, response) => {
  const event = readEvent(
    request.rawBody,
    request.headers["x-signature"],
    process.env.WEBHOOK_SECRET,
  );
  response.sendStatus(204);
  queue.add(event);
});`,
  },
  {
    value: "python",
    label: "Python",
    code: `from example_invoices import read_event

@app.post("/webhooks")
def webhooks():
    event = read_event(
        request.get_data(),
        request.headers["X-Signature"],
        os.environ["WEBHOOK_SECRET"],
    )
    queue.add(event)
    return "", 204`,
  },
  {
    value: "go",
    label: "Go",
    code: `func webhooks(w http.ResponseWriter, r *http.Request) {
	body, _ := io.ReadAll(r.Body)
	event, err := invoices.ReadEvent(
		body,
		r.Header.Get("X-Signature"),
		os.Getenv("WEBHOOK_SECRET"),
	)
	if err != nil {
		w.WriteHeader(http.StatusBadRequest)
		return
	}
	w.WriteHeader(http.StatusNoContent)
	queue.Add(event)
}`,
  },
];

type Version = "4" | "3";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function useGuidePages() {
  return [
    {
      id: "intro",
      title: "Introduction",
      lead: "Create invoices, send them, and see when they are paid from your own code.",
    },
    {
      id: "quickstart",
      title: "Quickstart",
      lead: "Send yourself a first invoice in five minutes. Nothing is charged in test mode.",
    },
    {
      id: "keys",
      title: "API keys",
      lead: "Every request carries a key. Keep one for testing and one for live invoices.",
    },
    {
      id: "create",
      title: "Create and send",
      lead: "Save an invoice as a draft, check it, then send it by email or as a link.",
    },
    {
      id: "correct",
      title: "Correct an invoice",
      lead: "A sent invoice never changes. Issue a correction that refers to it instead.",
    },
    {
      id: "languages",
      title: "Languages",
      lead: "Each invoice uses the customer’s language, date format, and number format.",
    },
    {
      id: "logo",
      title: "Your logo",
      lead: "Upload a logo once and it appears on every new invoice.",
    },
    {
      id: "receive",
      title: "Receive webhooks",
      lead: "We call your server the moment an invoice is paid, so you never have to poll.",
    },
    {
      id: "events",
      title: "Event types",
      lead: "Every event we send, from invoice.created to invoice.paid.",
    },
    {
      id: "limits",
      title: "Errors and limits",
      lead: "What each error code means, and how many requests you can send per minute.",
    },
  ];
}

function useSections() {
  return [
    { id: "install", label: "Install the library" },
    { id: "endpoint", label: "Add an endpoint" },
    { id: "verify", label: "Verify the signature" },
    { id: "answer", label: "Reply within 10 seconds" },
    { id: "retries", label: "When your server is down" },
    { id: "test", label: "Test on your computer" },
  ];
}

function ReceiveWebhooks({ version }: { readonly version: Version }) {
  const attempts = ["Right away", "After 5 minutes", "After 2 hours"];
  return (
    <>
      <h2 id="install">Install the library</h2>
      <p>The library verifies signatures for you and has no dependencies.</p>
      <CommandVersions
        label="Package manager"
        storageKey="package-manager"
        versions={installs}
      />
      <h2 id="endpoint">Add an endpoint</h2>
      <ol>
        <li>
          Open Webhooks in your dashboard and enter an address that starts with
          https.
        </li>
        <li>Choose the events you need. Most teams start with invoice.paid.</li>
        <li>Copy the signing secret into your environment variables.</li>
      </ol>
      <h2 id="verify">Verify the signature</h2>
      <p>
        Every request is signed. If the signature does not match, the request
        did not come from us.
      </p>
      <CodeVersions
        label="Programming language"
        storageKey="code-language"
        versions={checks}
      />
      <Notice tone="warning" title="Pass the raw body">
        Once a framework parses the body, the signature no longer matches.
      </Notice>
      <h2 id="answer">Reply within 10 seconds</h2>
      <p>
        Return any 2xx status first and do the work afterward. Slow replies
        count as failed.
      </p>
      <h2 id="retries">When your server is down</h2>
      <p>
        We keep trying until your server replies. After the last attempt, the
        event stays in your dashboard for 30 days.
      </p>
      <ProseTable label="When your server is down">
        <thead>
          <tr>
            <th>Attempt</th>
            <th>Sent</th>
          </tr>
        </thead>
        <tbody>
          {(version === "4"
            ? [...attempts, "After 8 hours", "After 24 hours"]
            : attempts
          ).map((after, index) => (
            <tr key={after}>
              <th scope="row">{index + 1}</th>
              <td>{after}</td>
            </tr>
          ))}
        </tbody>
      </ProseTable>
      <h2 id="test">Test on your computer</h2>
      <p>
        This command forwards test events to a local server on your computer.
      </p>
      <CodeCommand command="invoices listen --forward-to localhost:3000/webhooks" />
    </>
  );
}

const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-4)",
} as const;

function Helpful() {
  const [rating, setRating] = useState<Rating>();
  const [isSent, setIsSent] = useState(false);
  const { state, run } = useFeedback();
  const isDone = isSent || rating === "good";
  return (
    <ContentTransition value={isDone ? "thanks" : (rating ?? "ask")}>
      {isDone ? (
        <p style={{ margin: 0, lineHeight: "28px" }}>
          Thank you for your feedback
        </p>
      ) : (
        <>
          <div style={row}>
            <strong style={{ marginInlineEnd: "auto" }}>
              Was this page helpful?
            </strong>
            <MessageRating
              value={rating}
              onValueChange={setRating}
              goodLabel="Helpful"
              badLabel="Not helpful"
            />
          </div>
          {rating === "bad" && (
            <Textarea
              aria-label="What was missing?"
              placeholder="I was looking for…"
              minRows={2}
              style={{ marginTop: "var(--space-6)" }}
              footer={
                <FeedbackButton
                  tone="secondary"
                  size="small"
                  feedback={state}
                  style={{ marginInlineStart: "auto" }}
                  onClick={() =>
                    void run(async () => {
                      await new Promise((resolve) => {
                        window.setTimeout(resolve, 900);
                      });
                      window.setTimeout(() => setIsSent(true), 1200);
                    })
                  }
                >
                  Send
                </FeedbackButton>
              }
            />
          )}
        </>
      )}
    </ContentTransition>
  );
}

export function Guide() {
  const pages = useGuidePages();
  const sections = useSections();
  const [pageId, setPageId] = useState("receive");
  const [version, setVersion] = useState<Version>("4");
  const [isSearching, setIsSearching] = useState(false);
  const [asked, setAsked] = useState<{ readonly section?: string }>({});
  const article = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const isNarrow = useNarrow(1400);
  const isPhone = useNarrow(600);

  const at = Math.max(
    0,
    pages.findIndex(({ id }) => id === pageId),
  );
  const page = pages[at]!;
  const before = pages[at - 1] ?? pages.at(-1)!;
  const after = pages[at + 1] ?? pages[0]!;
  const hasSections = page.id === "receive";
  const go = (id: string, section?: string) => {
    setPageId(id);
    setAsked({ section });
  };
  useEffect(() => {
    if (asked.section === undefined) view.current?.scrollTo({ top: 0 });
    else
      document
        .getElementById(asked.section)
        ?.scrollIntoView({ block: "start" });
  }, [asked, pageId]);
  const link = (id: string) => ({
    current: id === pageId,
    onClick: () => go(id),
    children: pages.find((each) => each.id === id)?.title,
  });
  const contents = hasSections && (
    <PageContents
      breakpoint={1400}
      items={sections}
      style={
        isNarrow
          ? undefined
          : {
              flex: "none",
              width: 176,
              margin: "var(--space-12) var(--space-6) 0 0",
            }
      }
    />
  );
  return (
    <SidebarProvider>
      <div style={{ height: "100dvh" }}>
        <Page>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              padding: "var(--space-6) var(--space-8)",
            }}
          >
            <SidebarTrigger />
            {!isPhone && <Icon icon={BookOpen} size={20} />}
            <strong style={{ marginInlineEnd: "auto" }}>Invoicing docs</strong>
            {isPhone ? (
              <IconButton
                label="Search"
                tone="plain"
                onClick={() => setIsSearching(true)}
              >
                <Icon icon={Search} size={20} />
              </IconButton>
            ) : (
              <Button
                tone="secondary"
                leading={<Icon icon={Search} />}
                trailing={<Shortcut keys={["mod", "K"]} />}
                onClick={() => setIsSearching(true)}
              >
                Search
              </Button>
            )}
            <Select
              label="Version"
              value={version}
              onValueChange={setVersion}
              options={[
                { value: "4", label: "4.2" },
                { value: "3", label: "3.9" },
              ]}
              style={{ width: 80 }}
            />
          </header>
          <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <Sidebar label="Documentation" style={{ width: 216 }}>
              <SidebarContent>
                <SidebarGroup heading="Get started">
                  <SidebarItem {...link("intro")} />
                  <SidebarItem {...link("quickstart")} />
                  <SidebarItem {...link("keys")} />
                </SidebarGroup>
                <SidebarGroup>
                  <SidebarBranch label="Invoices">
                    <SidebarItem {...link("create")} />
                    <SidebarItem {...link("correct")} />
                    <SidebarBranch label="PDF files">
                      <SidebarItem {...link("languages")} />
                      <SidebarItem {...link("logo")} />
                    </SidebarBranch>
                  </SidebarBranch>
                  <SidebarBranch label="Webhooks">
                    <SidebarItem {...link("receive")} />
                    <SidebarItem {...link("events")} />
                  </SidebarBranch>
                  <SidebarItem {...link("limits")} />
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <Surface
              radius="section"
              render={<main />}
              style={{
                display: "flex",
                flex: 1,
                flexDirection: isNarrow ? "column" : "row-reverse",
                minWidth: 0,
                overflow: "clip",
                margin: "0 var(--space-4) var(--space-4)",
              }}
            >
              {!isNarrow && contents}
              <ScrollArea
                key={page.id}
                viewportRef={view}
                style={{ flex: 1 }}
                viewportProps={
                  isPhone ? { style: { marginInlineEnd: 0 } } : undefined
                }
              >
                <div
                  style={{
                    maxWidth: 640,
                    padding: isPhone
                      ? "var(--space-5) var(--space-8) var(--space-8)"
                      : `${isNarrow ? "var(--space-5)" : "var(--space-12)"} var(--space-16) var(--space-12)`,
                  }}
                >
                  {isNarrow && contents}
                  <article
                    ref={article}
                    style={{
                      ...column,
                      gap: "var(--space-12)",
                    }}
                  >
                    {version === "3" && (
                      <Notice
                        title="You are reading version 3"
                        actions={
                          <Button
                            tone="secondary"
                            size="compact"
                            onClick={() => setVersion("4")}
                          >
                            See version 4
                          </Button>
                        }
                      >
                        Version 4 keeps retrying for a full day.
                      </Notice>
                    )}
                    <Prose>
                      <h1>{page.title}</h1>
                      <p>{page.lead}</p>
                      <div style={row}>
                        <InlineMeta
                          uniform
                          items={["Updated December 14", "4 min read"]}
                          style={{
                            marginInlineEnd: "auto",
                            color: "var(--color-text-2)",
                            fontSize: "var(--text-note)",
                          }}
                        />
                        <CopyButton
                          labelled
                          tone="quiet"
                          label="Copy for AI"
                          text={() => article.current?.innerText ?? ""}
                        />
                      </div>
                      {hasSections && <ReceiveWebhooks version={version} />}
                    </Prose>
                    <Separator />
                    <Helpful key={page.id} />
                    <ButtonPair
                      first={{
                        label: before.title,
                        icon: ArrowLeft,
                        tone: "secondary",
                        onClick: () => go(before.id),
                      }}
                      second={{
                        label: after.title,
                        icon: ArrowRight,
                        tone: "primary",
                        onClick: () => go(after.id),
                      }}
                    />
                  </article>
                </div>
              </ScrollArea>
            </Surface>
          </div>
        </Page>
      </div>
      <CommandDialog
        open={isSearching}
        onOpenChange={setIsSearching}
        hotkey="k"
        label="Search the docs"
      >
        <Command>
          <CommandInput placeholder="Search the docs" />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="Pages">
              {pages.map(({ id, title, lead }) => (
                <CommandItem
                  key={id}
                  keywords={[lead]}
                  description={lead}
                  value={title}
                  onSelect={() => go(id)}
                >
                  {title}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Receive webhooks">
              {sections.map(({ id, label }) => (
                <CommandItem key={id} onSelect={() => go("receive", id)}>
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </SidebarProvider>
  );
}
