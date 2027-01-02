var e={texts:{justNow:`剛剛`,exampleRequest:`處理並回覆客服案件`,exampleStates:`載入中、未傳送與已解決`,subject:`請款單上的地址還是舊的`,status:`狀態`,waitingUs:`待我方回覆`,waitingCustomer:`待客戶回覆`,solved:`已解決`,assignee:`負責人`,nobody:`未指派`,elena:`許雅筑`,ben:`陳冠宇`,mia:`林佳穎`,ask:`你好，我們12月的請款單上還是舊地址。我們在11月已經搬遷，會計週五前需要更正後的請款單。`,askFile:`請款單-2026-118.pdf`,took:`接手了此案件`,note:`佳穎，客戶在請款單寄出兩天後的12月3日更新了地址，可以幫忙開一份更正單嗎？`,note2:`開好了，金額不變，只有更新地址。`,noteFile:`請款單-2026-118-更正版.pdf`,teamOnly:`僅內部`,replyMode:`回覆`,noteMode:`內部備註`,kind:`訊息類型`,replyHint:e=>`回覆${e}`,noteHint:`僅團隊成員可見`,send:`傳送`,addNote:`新增備註`,attach:`附加檔案`,saved:`常用回覆`,saved1:`寄送更正請款單`,saved1Text:`感謝告知。已附上更新地址後的更正請款單，金額維持不變。`,saved2:`確認中通知`,saved2Text:`感謝來信，我們正在確認中，將於今天內回覆你。`,saved3:`確認是否解決`,saved3Text:`請問這樣是否解決了你的問題？若有任何遺漏，直接回覆這則訊息即可。`,setStatus:e=>`將狀態設為「${e}」`,gaveTo:e=>`將此案件指派給${e}`,tookOff:`取消了此案件的指派`,customer:`客戶`,company:`公司`,companyValue:`許周設計工作室`,plan:`方案`,planValue:`團隊方案，12人`,since:`加入時間`,sinceValue:`2023年3月`,mail:`電子郵件`,mailValue:`yachu@example.com`,earlier:`過往案件`,earlier1:`新增第二位管理員`,earlier1Text:`10月8日已解決。陳冠宇在團隊設定中調整了權限角色。`,earlier2:`匯出2025年請款單`,earlier2Text:`1月14日已解決。林佳穎將所有請款單合併成一個檔案寄出。`,state:`狀態`,stateLoading:`載入中`,stateFailed:`未傳送`,stateSolved:`已解決`,reply:`已附上更新為新地址的更正請款單，金額維持不變。`,notSent:`回覆未能傳送`,notSentText:`內容已暫存於此，恢復連線後即可重新傳送。`,tryAgain:`重試`,solvedBy:`將此案件標記為已解決`,thanks:`太好了，謝謝你們，處理得真快。`,reopen:`重新開啟`,sentNow:`已傳送`},code:{request:`import {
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
} from "./ui/accordion";
import { Attachment, AttachmentList } from "./ui/attachment";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { DescriptionList } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { Surface } from "./ui/surface";
import { Textarea } from "./ui/textarea";
import { Timeline, TimelineItem } from "./ui/timeline";
import { useFollowEnd } from "./ui/use-follow-end";
import { useNarrow } from "./ui/use-narrow";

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
  const { kind, by, face, at = "剛剛", text, files = [] } = entry;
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
      trailing={<Badge leading={<Icon icon={Lock} size={12} />}>僅內部</Badge>}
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
      "寄送更正請款單",
      "感謝告知。已附上更新地址後的更正請款單，金額維持不變。",
    ],
    ["確認中通知", "感謝來信，我們正在確認中，將於今天內回覆你。"],
    [
      "確認是否解決",
      "請問這樣是否解決了你的問題？若有任何遺漏，直接回覆這則訊息即可。",
    ],
  ] as const;
  const hint = kind === "said" ? \`回覆\${"許雅筑"}\` : "僅團隊成員可見";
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
          label="訊息類型"
          size="compact"
          widths="own"
          options={[
            { value: "said", label: "回覆" },
            { value: "note", label: "內部備註", icon: Lock },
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
            常用回覆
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
              label="附加檔案"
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
              {kind === "said" ? "傳送" : "新增備註"}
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
          <CardTitle>客戶</CardTitle>
        </CardHeader>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-5)",
          }}
        >
          <Avatar name="許雅筑" face="yuzu" size="small" aria-hidden />
          <strong>許雅筑</strong>
        </div>
        <DescriptionList
          layout="stacked"
          items={[
            ["公司", "許周設計工作室"],
            ["方案", "團隊方案，12人"],
            ["加入時間", "2023年3月"],
            ["電子郵件", "yachu@example.com"],
          ]}
        />
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>過往案件</CardTitle>
        </CardHeader>
        <Accordion variant="lines">
          <AccordionItem value="admin">
            <AccordionTrigger>新增第二位管理員</AccordionTrigger>
            <AccordionPanel>
              10月8日已解決。陳冠宇在團隊設定中調整了權限角色。
            </AccordionPanel>
          </AccordionItem>
          <AccordionItem value="export">
            <AccordionTrigger>匯出2025年請款單</AccordionTrigger>
            <AccordionPanel>
              1月14日已解決。林佳穎將所有請款單合併成一個檔案寄出。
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
      by: "許雅筑",
      face: "yuzu",
      at: new Date(2026, 11, 17, 8, 52).getTime(),
      text: "你好，我們12月的請款單上還是舊地址。我們在11月已經搬遷，會計週五前需要更正後的請款單。",
      files: ["請款單-2026-118.pdf"],
    },
    {
      id: "took",
      kind: "owner",
      by: "陳冠宇",
      face: "mugwort",
      at: new Date(2026, 11, 17, 9, 4).getTime(),
      text: "接手了此案件",
    },
    {
      id: "note",
      kind: "note",
      by: "陳冠宇",
      face: "mugwort",
      at: new Date(2026, 11, 17, 9, 6).getTime(),
      text: "佳穎，客戶在請款單寄出兩天後的12月3日更新了地址，可以幫忙開一份更正單嗎？",
    },
    {
      id: "note2",
      kind: "note",
      by: "林佳穎",
      face: "strawberry",
      at: new Date(2026, 11, 17, 9, 31).getTime(),
      text: "開好了，金額不變，只有更新地址。",
      files: ["請款單-2026-118-更正版.pdf"],
    },
  ]);

  const add = (...added: readonly Omit<Entry, "id" | "by" | "face" | "at">[]) =>
    setEntries((now) => [
      ...now,
      ...added.map((entry) => ({
        ...entry,
        id: \`new-\${nextId.current++}\`,
        by: "陳冠宇",
        face: "mugwort" as const,
      })),
    ]);
  const statuses = {
    waitingUs: "待我方回覆",
    waitingCustomer: "待客戶回覆",
    solved: "已解決",
  };
  const statusEntry = (next: Status) => ({
    kind: "status" as const,
    text: \`將狀態設為「\${statuses[next]}」\`,
  });
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle title="請款單上的地址還是舊的" />
          <PageHeaderActions style={isPhone ? { flex: "1 1 100%" } : undefined}>
            <Select
              label="狀態"
              value={status}
              options={[
                {
                  value: "waitingUs",
                  icon: CircleDot,
                  label: "待我方回覆",
                },
                {
                  value: "waitingCustomer",
                  icon: Clock,
                  label: "待客戶回覆",
                },
                { value: "solved", icon: CircleCheckBig, label: "已解決" },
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
              label="負責人"
              value={owner}
              options={[
                { value: "ben", label: "陳冠宇" },
                { value: "mia", label: "林佳穎" },
                { value: "nobody", label: "未指派" },
              ]}
              onValueChange={(next) => {
                if (next === owner) return;
                setOwner(next);
                add({
                  kind: "owner",
                  text:
                    next === "ben"
                      ? "接手了此案件"
                      : next === "mia"
                        ? \`將此案件指派給\${"林佳穎"}\`
                        : "取消了此案件的指派",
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
}`,"request-states":`import { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { ErrorBanner } from "./ui/notice";
import { FeedbackButton } from "./ui/feedback";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";
import { Timeline, TimelineItem } from "./ui/timeline";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

type State = "loading" | "failed" | "sending" | "sent" | "solved";

export function RequestStates() {
  const [state, setState] = useState<State>("failed");
  useEffect(() => {
    if (state !== "sending") return undefined;
    const timer = window.setTimeout(() => setState("sent"), 1400);
    return () => window.clearTimeout(timer);
  }, [state]);
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "failed", label: "未傳送" },
          { value: "solved", label: "已解決" },
        ]}
        value={state === "sending" || state === "sent" ? "failed" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 300 }}>
        <ContentTransition
          value={state === "solved" ? "solved" : "reply"}
          loading={state === "loading"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          <Timeline>
            <TimelineItem
              by="許雅筑"
              face="yuzu"
              at={new Date(2026, 11, 17, 8, 52).getTime()}
            >
              你好，我們12月的請款單上還是舊地址。我們在11月已經搬遷，會計週五前需要更正後的請款單。
            </TimelineItem>
            <TimelineItem
              by="陳冠宇"
              face="mugwort"
              at={new Date(2026, 11, 17, 9, 40).getTime()}
              trailing={
                state === "sent" && <Badge tone="success">已傳送</Badge>
              }
            >
              已附上更新為新地址的更正請款單，金額維持不變。
              {(state === "failed" || state === "sending") && (
                <ErrorBanner
                  title="回覆未能傳送"
                  style={{ marginTop: "var(--space-5)" }}
                  actions={
                    <FeedbackButton
                      tone="danger"
                      size="compact"
                      feedback={state === "sending" ? "working" : "idle"}
                      onClick={() => setState("sending")}
                    >
                      重試
                    </FeedbackButton>
                  }
                >
                  內容已暫存於此，恢復連線後即可重新傳送。
                </ErrorBanner>
              )}
            </TimelineItem>
            {state === "solved" && (
              <>
                <TimelineItem
                  by="許雅筑"
                  face="yuzu"
                  at={new Date(2026, 11, 17, 10, 12).getTime()}
                >
                  太好了，謝謝你們，處理得真快。
                </TimelineItem>
                <TimelineItem
                  tone="success"
                  by="許雅筑"
                  face="yuzu"
                  title="將此案件標記為已解決"
                  at={new Date(2026, 11, 17, 10, 13).getTime()}
                  actions={
                    <Button
                      tone="secondary"
                      size="compact"
                      onClick={() => setState("sent")}
                    >
                      重新開啟
                    </Button>
                  }
                />
              </>
            )}
          </Timeline>
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};