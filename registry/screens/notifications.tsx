"use client";

import {
  ArrowLeft,
  Bell,
  CheckCheck,
  CircleCheckBig,
  ReceiptText,
  Undo2,
} from "lucide-react";
import { type CSSProperties, type KeyboardEvent, useId, useState } from "react";
import { Avatar, type AvatarFace } from "@/registry/mochi/ui/avatar";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button, IconButton } from "@/registry/mochi/ui/button";
import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/mochi/ui/card";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { Notice } from "@/registry/mochi/ui/notice";
import { Icon } from "@/registry/mochi/ui/icon";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListText,
} from "@/registry/mochi/ui/list";
import { DescriptionList } from "@/registry/mochi/ui/metadata";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "@/registry/mochi/ui/page-header";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { SegmentedControl } from "@/registry/mochi/ui/segmented-control";
import { Textarea } from "@/registry/mochi/ui/textarea";
import { Timeline, TimelineItem } from "@/registry/mochi/ui/timeline";
import { formatClock } from "@/registry/mochi/ui/time-format";
import { useUiLocale } from "@/registry/mochi/ui/ui-text";
import { useNarrow } from "@/registry/mochi/ui/use-narrow";

interface Answer {
  readonly label: string;
  readonly outcome: string;
}

interface News {
  readonly id: string;
  // Nobody where the app itself has something to say.
  readonly by?: string;
  readonly face?: AvatarFace;
  readonly matter: string;
  readonly line: string;
  readonly verb?: string;
  readonly text: string;
  readonly day: "today" | "yesterday" | "earlier";
  // Instead of the time, where the heading does not name the day.
  readonly weekday?: string;
  readonly at: number;
  readonly facts?: readonly (readonly [name: string, value: string])[];
  // Yes and no; without them one writes.
  readonly answers?: readonly [yes: Answer, no: Answer];
}

function useNews(): readonly News[] {
  return [
    {
      id: "budget",
      by: "Maya Reed",
      face: "strawberry",
      matter: "2027 budget",
      line: "Commented on 2027 budget",
      verb: "commented",
      text: "Can we move the travel costs to March? The trade show is two weeks later this year.",
      day: "today",
      at: new Date(2026, 11, 17, 10, 24).getTime(),
    },
    {
      id: "leave",
      by: "Theo Lang",
      face: "mugwort",
      matter: "Time-off request",
      line: "Requested time off in February",
      verb: "requested five days off",
      text: "Taking the kids skiing over school break. Priya is covering for me.",
      day: "today",
      at: new Date(2026, 11, 17, 9, 5).getTime(),
      facts: [
        ["When", "Mon, Feb 15 to Fri, Feb 19"],
        ["Days left", "9 of 20"],
      ],
      answers: [
        { label: "Approve", outcome: "Approved. Theo has been notified." },
        { label: "Decline", outcome: "Declined. Theo has been notified." },
      ],
    },
    {
      id: "move",
      by: "Priya Nair",
      face: "mandarin",
      matter: "Office move",
      line: "Mentioned you in Office move",
      verb: "mentioned you",
      text: "Dana, you know the new landlord. Could you ask when we get the keys?",
      day: "yesterday",
      at: new Date(2026, 11, 16, 16, 40).getTime(),
    },
    {
      id: "review",
      by: "Samuel Okafor",
      face: "sesame",
      matter: "Year in review",
      line: "Invited you to Year in review",
      verb: "invited you",
      text: "Half an hour, no slides. Bring one thing you’re proud of.",
      day: "yesterday",
      at: new Date(2026, 11, 16, 11, 15).getTime(),
      facts: [
        ["When", "Thu, Dec 18, 16:00 to 16:30"],
        ["Where", "Garden Room"],
      ],
      answers: [
        { label: "Accept", outcome: "You’re going. It’s on your calendar." },
        { label: "Decline", outcome: "Declined. Samuel has been notified." },
      ],
    },
    {
      id: "plan",
      by: "Nora Lindgren",
      face: "sakura",
      matter: "Seating plan for the third floor, including guests and interns",
      line: "Shared Seating plan for the third floor, including guests and interns",
      verb: "shared this file",
      text: "First draft. The desks by the window are still open.",
      day: "earlier",
      weekday: "Mon",
      at: new Date(2026, 11, 14, 14, 2).getTime(),
    },
    {
      id: "claim",
      matter: "Travel expenses",
      line: "Your reimbursement was sent",
      text: "The money will arrive in your account within two business days.",
      day: "earlier",
      weekday: "Mon",
      at: new Date(2026, 11, 14, 8, 30).getTime(),
      facts: [
        ["Amount", "$248.60"],
        ["Trip", "Chicago, November"],
      ],
    },
  ];
}

const aroundRows = {
  "--enclosed-inset": "var(--space-6)",
  padding: "var(--enclosed-inset)",
  borderRadius: "var(--enclosing-radius)",
} as CSSProperties;

interface NewsListProps {
  readonly news: readonly News[];
  readonly unread: readonly string[];
  readonly opened?: string | undefined;
  readonly onOpen: (id: string) => void;
}

function throughRows(event: KeyboardEvent<HTMLElement>) {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step === undefined) return;
  const rows = [...event.currentTarget.querySelectorAll("button")];
  const row = rows[rows.indexOf(event.target as HTMLButtonElement) + step];
  event.preventDefault();
  row?.focus();
}

function NewsList({ news, unread, opened, onOpen }: NewsListProps) {
  const locale = useUiLocale();
  const headings = useId();
  const days = [
    ["today", "Today"],
    ["yesterday", "Yesterday"],
    ["earlier", "Earlier"],
  ] as const;
  return (
    <div
      onKeyDown={throughRows}
      style={{ display: "grid", gap: "var(--space-6)" }}
    >
      {days.map(([day, heading]) => {
        const rows = news.filter((each) => each.day === day);
        return rows.length === 0 ? null : (
          <section key={day} style={{ minWidth: 0 }}>
            <ListLabel id={`${headings}-${day}`}>{heading}</ListLabel>
            <List
              aria-labelledby={`${headings}-${day}`}
              style={{ gap: "var(--space-2)" }}
            >
              {rows.map(({ id, by, face, matter, line, weekday, at }) => (
                <ListItem key={id}>
                  <ListRow
                    unread={unread.includes(id)}
                    selected={opened === id}
                    onClick={() => onOpen(id)}
                  >
                    {by === undefined ? (
                      <Icon icon={ReceiptText} sign />
                    ) : (
                      <Avatar name={by} face={face} aria-hidden />
                    )}
                    <ListText
                      lines={1}
                      title={by ?? matter}
                      description={line}
                      meta={weekday ?? formatClock(at, locale)}
                    />
                  </ListRow>
                </ListItem>
              ))}
            </List>
          </section>
        );
      })}
    </div>
  );
}

function Matter({ news }: { readonly news: News }) {
  const { by, face, matter, verb, text, at, facts, answers } = news;
  const [outcome, setOutcome] = useState<string>();
  const [draft, setDraft] = useState("");
  const [replies, setReplies] = useState<readonly string[]>([]);
  const send = () => {
    const said = draft.trim();
    if (said === "") return;
    setReplies((now) => [...now, said]);
    setDraft("");
  };
  return (
    <Card style={{ gap: "var(--section-air)" }}>
      <CardHeader>
        <CardTitle>{matter}</CardTitle>
      </CardHeader>
      <Timeline line={false}>
        <TimelineItem
          {...(by === undefined ? { icon: ReceiptText } : { by, face })}
          title={verb}
          at={at}
        >
          {text}
        </TimelineItem>
        {replies.map((reply, index) => (
          <TimelineItem key={index} by="Dana Reyes" face="plain" at="Just now">
            {reply}
          </TimelineItem>
        ))}
      </Timeline>
      {facts !== undefined && (
        <DescriptionList items={facts} style={{ wordBreak: "keep-all" }} />
      )}
      {answers !== undefined ? (
        <ContentTransition value={outcome ?? ""}>
          {outcome === undefined ? (
            <CardFooter style={{ maxWidth: 320, paddingTop: 0 }}>
              <Button
                tone="primary"
                onClick={() => setOutcome(answers[0].outcome)}
              >
                {answers[0].label}
              </Button>
              <Button
                tone="secondary"
                onClick={() => setOutcome(answers[1].outcome)}
              >
                {answers[1].label}
              </Button>
            </CardFooter>
          ) : (
            <Notice
              tone={outcome === answers[0].outcome ? "success" : "neutral"}
              actions={
                <Button
                  tone="secondary"
                  size="compact"
                  leading={<Icon icon={Undo2} />}
                  onClick={() => setOutcome(undefined)}
                >
                  Undo
                </Button>
              }
            >
              {outcome}
            </Notice>
          )}
        </ContentTransition>
      ) : (
        by !== undefined && (
          <Textarea
            aria-label="Write a reply"
            placeholder="Write a reply"
            minRows={2}
            value={draft}
            onValueChange={setDraft}
            onSubmit={send}
            footer={
              <Button
                tone="primary"
                size="small"
                disabled={draft.trim() === ""}
                onClick={send}
                style={{ marginInlineStart: "auto" }}
              >
                Send
              </Button>
            }
          />
        )
      )}
    </Card>
  );
}

export function Inbox() {
  const news = useNews();
  const isPhone = useNarrow(700);
  const [unread, setUnread] = useState<readonly string[]>([
    "leave",
    "move",
    "review",
  ]);
  const [shown, setShown] = useState<"all" | "unread">("all");
  // On a phone nothing is open until one chooses it.
  const [chosen, setChosen] = useState<string>();
  const opened = chosen ?? (isPhone ? undefined : "budget");
  const open = (id: string) => {
    setChosen(id);
    setUnread((now) => now.filter((each) => each !== id));
  };
  const listed =
    shown === "all"
      ? news
      : news.filter(({ id }) => unread.includes(id) || id === chosen);
  const matter = news.find(({ id }) => id === opened);
  const list = (
    <Card className="ui-encloses" style={aroundRows}>
      <SegmentedControl
        label="Show"
        size="compact"
        fill
        options={[
          { value: "all", label: "All" },
          { value: "unread", label: "Unread" },
        ]}
        value={shown}
        onValueChange={setShown}
      />
      {listed.length === 0 ? (
        <EmptyState icon={CircleCheckBig} title="You’re all caught up" />
      ) : (
        <NewsList
          news={listed}
          unread={unread}
          opened={isPhone ? undefined : opened}
          onOpen={open}
        />
      )}
    </Card>
  );
  const detail = matter !== undefined && (
    <PageColumn>
      {isPhone && (
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setChosen(undefined)}
          style={{ alignSelf: "flex-start" }}
        >
          Notifications
        </Button>
      )}
      {news.map(
        (each) => each.id === opened && <Matter key={each.id} news={each} />,
      )}
    </PageColumn>
  );
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={Bell}
            title="Notifications"
            status={
              unread.length > 0 && (
                <Badge leading={null}>{`${unread.length} new`}</Badge>
              )
            }
          />
          <PageHeaderActions>
            {isPhone ? (
              <IconButton
                label="Mark all as read"
                tone="secondary"
                tooltipAlign="end"
                disabled={unread.length === 0}
                onClick={() => setUnread([])}
              >
                <Icon icon={CheckCheck} />
              </IconButton>
            ) : (
              <Button
                tone="secondary"
                leading={<Icon icon={CheckCheck} />}
                disabled={unread.length === 0}
                onClick={() => setUnread([])}
              >
                Mark all as read
              </Button>
            )}
          </PageHeaderActions>
        </PageHeader>
        {isPhone ? (
          <PageBody>
            <ScrollArea key={opened ?? "list"}>{detail || list}</ScrollArea>
          </PageBody>
        ) : (
          <PageBody columns="minmax(0, 360px) minmax(0, 640px)">
            <ScrollArea>{list}</ScrollArea>
            <ScrollArea key={opened}>{detail}</ScrollArea>
          </PageBody>
        )}
      </Page>
    </div>
  );
}
