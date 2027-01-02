"use client";

import {
  CircleCheckBig,
  CircleDot,
  Clock,
  Lock,
  MessageSquareText,
  Paperclip,
  UserRoundCheck,
} from "lucide-react";
import { useRef, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/registry/mochi/ui/accordion";
import { Attachment, AttachmentList } from "@/registry/mochi/ui/attachment";
import { Avatar, type AvatarFace } from "@/registry/mochi/ui/avatar";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import { Card, CardHeader, CardTitle } from "@/registry/mochi/ui/card";
import { FeedbackButton } from "@/registry/mochi/ui/feedback";
import { Icon } from "@/registry/mochi/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@/registry/mochi/ui/menu";
import { DescriptionList } from "@/registry/mochi/ui/metadata";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "@/registry/mochi/ui/page-header";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { SegmentedControl } from "@/registry/mochi/ui/segmented-control";
import { Select } from "@/registry/mochi/ui/select";
import { Surface } from "@/registry/mochi/ui/surface";
import { Textarea } from "@/registry/mochi/ui/textarea";
import { Timeline, TimelineItem } from "@/registry/mochi/ui/timeline";
import { useFollowEnd } from "@/registry/mochi/ui/use-follow-end";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";

type Status = "waitingUs" | "waitingCustomer" | "solved";

type Owner = "ben" | "mia" | "nobody";

interface Entry {
  readonly id: string;
  readonly kind: "said" | "note" | "status" | "owner";
  readonly by: string;
  readonly face: AvatarFace;
  // Without it, it has just been written.
  readonly at?: number;
  readonly text: string;
  readonly files?: readonly string[];
}

function EntryItem({ entry }: { readonly entry: Entry }) {
  const { kind, by, face, at = "Just now", text, files = [] } = entry;
  if (kind === "status" || kind === "owner")
    return (
      <TimelineItem
        icon={kind === "status" ? CircleDot : UserRoundCheck}
        by={by}
        title={text}
        at={at}
      />
    );
  const attached = files.length > 0 && (
    <AttachmentList style={{ marginTop: "var(--space-5)" }}>
      {files.map((name) => (
        <Attachment key={name} name={name} size="compact" />
      ))}
    </AttachmentList>
  );
  return kind === "said" ? (
    <TimelineItem by={by} face={face} at={at}>
      {text}
      {attached}
    </TimelineItem>
  ) : (
    <TimelineItem
      by={by}
      face={face}
      at={at}
      trailing={
        <Badge leading={<Icon icon={Lock} size={12} />}>Team only</Badge>
      }
    >
      <Surface
        tone="sunken"
        style={{ padding: "var(--space-5) var(--space-6)" }}
      >
        {text}
        {attached}
      </Surface>
    </TimelineItem>
  );
}

interface WriteProps {
  readonly onSend: (
    kind: "said" | "note",
    text: string,
    files: readonly string[],
  ) => void;
}

function Write({ onSend }: WriteProps) {
  const [kind, setKind] = useState<"said" | "note">("said");
  const [text, setText] = useState("");
  const [files, setFiles] = useState<readonly string[]>([]);
  const [isSending, setIsSending] = useState(false);
  const chooser = useRef<HTMLInputElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const isEmpty = text.trim() === "";
  const send = async () => {
    if (isEmpty || isSending) return;
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 700);
    });
    setIsSending(false);
    onSend(kind, text.trim(), files);
    setText("");
    setFiles([]);
    setKind("said");
  };
  const savedReplies = [
    [
      "Corrected invoice",
      "Thanks for letting us know. The corrected invoice is attached with your new address. The amount hasn’t changed.",
    ],
    [
      "We’re on it",
      "Thanks for your message. We’re looking into it and will get back to you today.",
    ],
    [
      "Anything else?",
      "Did that solve it for you? If anything is missing, just reply to this message.",
    ],
  ] as const;
  const hint =
    kind === "said" ? `Reply to ${"Elena Park"}` : "Only your team sees this";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-4)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-4)",
        }}
      >
        <SegmentedControl
          label="Kind of message"
          size="compact"
          widths="own"
          options={[
            { value: "said", label: "Reply" },
            { value: "note", label: "Internal note", icon: Lock },
          ]}
          value={kind}
          onValueChange={setKind}
        />
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="ghost"
                size="small"
                leading={<Icon icon={MessageSquareText} />}
              />
            }
          >
            Saved replies
          </MenuTrigger>
          <MenuContent>
            {savedReplies.map(([name, reply]) => (
              <MenuItem
                key={name}
                onClick={() => {
                  setKind("said");
                  setText(reply);
                }}
              >
                {name}
              </MenuItem>
            ))}
          </MenuContent>
        </Menu>
      </div>
      <Textarea
        ref={field}
        aria-label={hint}
        placeholder={hint}
        minRows={2}
        maxRows={6}
        value={text}
        onValueChange={setText}
        onSubmit={() => void send()}
        header={
          <AttachmentList>
            {files.map((name) => (
              <Attachment
                key={name}
                name={name}
                size="compact"
                onRemove={() =>
                  setFiles((now) => now.filter((each) => each !== name))
                }
              />
            ))}
          </AttachmentList>
        }
        footer={
          <>
            <input
              ref={chooser}
              type="file"
              multiple
              hidden
              onChange={({ currentTarget }) => {
                const names = [...(currentTarget.files ?? [])].map(
                  ({ name }) => name,
                );
                setFiles((now) => [...new Set([...now, ...names])]);
                currentTarget.value = "";
              }}
            />
            <IconButton
              label="Attach a file"
              tone="plain"
              size="small"
              onClick={() => chooser.current?.click()}
            >
              <Icon icon={Paperclip} />
            </IconButton>
            <FeedbackButton
              tone="primary"
              size="small"
              disabled={isEmpty}
              feedback={isSending ? "working" : "idle"}
              onClick={() => void send()}
              style={{ marginInlineStart: "auto" }}
            >
              {kind === "said" ? "Send" : "Add note"}
            </FeedbackButton>
          </>
        }
      />
    </div>
  );
}

function About() {
  return (
    <PageColumn>
      <Card>
        <CardHeader>
          <CardTitle>Customer</CardTitle>
        </CardHeader>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-5)",
          }}
        >
          <Avatar name="Elena Park" face="yuzu" size="small" aria-hidden />
          <strong>Elena Park</strong>
        </div>
        <DescriptionList
          layout="stacked"
          items={[
            ["Company", "Park & Lowe Studio"],
            ["Plan", "Team, 12 people"],
            ["Customer since", "March 2023"],
            ["Email", "elena@example.com"],
          ]}
        />
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Earlier requests</CardTitle>
        </CardHeader>
        <Accordion variant="lines">
          <AccordionItem value="admin">
            <AccordionTrigger>Add a second admin</AccordionTrigger>
            <AccordionPanel>
              Solved on October 8. Ben changed the role in team settings.
            </AccordionPanel>
          </AccordionItem>
          <AccordionItem value="export">
            <AccordionTrigger>Export for 2025</AccordionTrigger>
            <AccordionPanel>
              Solved on January 14. Mia sent all invoices in one file.
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </Card>
    </PageColumn>
  );
}

export function Request() {
  const [status, setStatus] = useState<Status>("waitingUs");
  const [owner, setOwner] = useState<Owner>("ben");
  const isPhone = useNarrow(700);
  const nextId = useRef(1);
  const view = useFollowEnd();
  const [entries, setEntries] = useState<readonly Entry[]>([
    {
      id: "ask",
      kind: "said",
      by: "Elena Park",
      face: "yuzu",
      at: new Date(2026, 11, 17, 8, 52).getTime(),
      text: "Hi, our December invoice still shows our old address. We moved in November. Our accountant needs a corrected one by Friday.",
      files: ["Invoice 2026-118.pdf"],
    },
    {
      id: "took",
      kind: "owner",
      by: "Ben Carter",
      face: "mugwort",
      at: new Date(2026, 11, 17, 9, 4).getTime(),
      text: "took this request",
    },
    {
      id: "note",
      kind: "note",
      by: "Ben Carter",
      face: "mugwort",
      at: new Date(2026, 11, 17, 9, 6).getTime(),
      text: "Mia, the address was updated on December 3, two days after the invoice went out. Can you issue a corrected one?",
    },
    {
      id: "note2",
      kind: "note",
      by: "Mia Torres",
      face: "strawberry",
      at: new Date(2026, 11, 17, 9, 31).getTime(),
      text: "Done. The amount is the same, only the address is new.",
      files: ["Invoice 2026-118 corrected.pdf"],
    },
  ]);

  const add = (...added: readonly Omit<Entry, "id" | "by" | "face" | "at">[]) =>
    setEntries((now) => [
      ...now,
      ...added.map((entry) => ({
        ...entry,
        id: `new-${nextId.current++}`,
        by: "Ben Carter",
        face: "mugwort" as const,
      })),
    ]);
  const statuses = {
    waitingUs: "Waiting for us",
    waitingCustomer: "Waiting for customer",
    solved: "Solved",
  };
  const statusEntry = (next: Status) => ({
    kind: "status" as const,
    text: `set the status to ${statuses[next]}`,
  });
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle title="Old address on invoice" />
          <PageHeaderActions style={isPhone ? { flex: "1 1 100%" } : undefined}>
            <Select
              label="Status"
              value={status}
              options={[
                {
                  value: "waitingUs",
                  icon: CircleDot,
                  label: "Waiting for us",
                },
                {
                  value: "waitingCustomer",
                  icon: Clock,
                  label: "Waiting for customer",
                },
                { value: "solved", icon: CircleCheckBig, label: "Solved" },
              ]}
              onValueChange={(next) => {
                if (next === status) return;
                setStatus(next);
                add(statusEntry(next));
              }}
              align="end"
              style={
                isPhone ? { flex: "1 1 auto", width: "auto" } : { width: 208 }
              }
            />
            <Select
              label="Assigned to"
              value={owner}
              options={[
                { value: "ben", label: "Ben Carter" },
                { value: "mia", label: "Mia Torres" },
                { value: "nobody", label: "Unassigned" },
              ]}
              onValueChange={(next) => {
                if (next === owner) return;
                setOwner(next);
                add({
                  kind: "owner",
                  text:
                    next === "ben"
                      ? "took this request"
                      : next === "mia"
                        ? `assigned this to ${"Mia Torres"}`
                        : "unassigned this",
                });
              }}
              align="end"
              style={
                isPhone ? { flex: "1 1 auto", width: "auto" } : { width: 148 }
              }
            />
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 1fr) 248px">
          <Card>
            <ScrollArea viewportRef={view} style={{ flex: 1 }}>
              <Timeline>
                {entries.map((entry) => (
                  <EntryItem key={entry.id} entry={entry} />
                ))}
              </Timeline>
            </ScrollArea>
            <Write
              onSend={(kind, text, files) => {
                if (kind === "note" || status === "waitingCustomer") {
                  add({ kind, text, files });
                  return;
                }
                add({ kind, text, files }, statusEntry("waitingCustomer"));
                setStatus("waitingCustomer");
              }}
            />
          </Card>
          <ScrollArea>
            <About />
          </ScrollArea>
        </PageBody>
      </Page>
    </div>
  );
}
