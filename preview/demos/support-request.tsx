import {
  CircleCheckBig,
  CircleDot,
  Clock,
  Lock,
  MessageSquareText,
  Paperclip,
  UserRoundCheck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../../registry/ui/accordion";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { Avatar, type AvatarFace } from "../../registry/ui/avatar";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { ContentTransition } from "../../registry/ui/content-transition";
import { ErrorBanner } from "../../registry/ui/notice";
import { FeedbackButton } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { DescriptionList } from "../../registry/ui/metadata";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Select } from "../../registry/ui/select";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Surface } from "../../registry/ui/surface";
import { Textarea } from "../../registry/ui/textarea";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import { useFollowEnd } from "../../registry/ui/use-follow-end";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "サポート問い合わせ", zh: "客服工单", en: "Support request" },
  group: "screens",
  topic: "support",
};

export const texts = defineTexts({
  ja: {
    justNow: "たった今",
    exampleRequest: "問い合わせへの対応",
    exampleStates: "読み込み中、未送信、解決済み",
    subject: "請求書の住所が旧住所のまま",
    status: "ステータス",
    waitingUs: "対応待ち",
    waitingCustomer: "返信待ち",
    solved: "解決済み",
    assignee: "担当者",
    nobody: "未割当",
    elena: "木村 恵理",
    ben: "佐藤 拓海",
    mia: "高橋 美咲",
    ask: "お世話になっております。12月分の請求書に旧住所が記載されていました。11月に移転しており、経理の都合で金曜日までに修正版をいただけますでしょうか。",
    askFile: "請求書_2026-118.pdf",
    took: "が担当になりました",
    note: "高橋さん、請求書が送られた2日後の12月3日に住所が変更されていました。修正版を発行してもらえますか？",
    note2:
      "発行しました。金額はそのままで、住所のみ新しいものに更新しています。",
    noteFile: "請求書_2026-118_修正版.pdf",
    teamOnly: "社内のみ",
    replyMode: "返信",
    noteMode: "社内メモ",
    kind: "投稿の種類",
    replyHint: (name: string) => `${name}様へ返信`,
    noteHint: "社内メンバーにのみ表示されます",
    send: "送信",
    addNote: "メモを追加",
    attach: "ファイルを添付",
    saved: "定型文",
    saved1: "修正済み請求書の送付",
    saved1Text:
      "ご連絡ありがとうございます。新しいご住所を反映した修正版の請求書を添付いたしました。ご請求金額に変更はございません。",
    saved2: "確認中のご案内",
    saved2Text:
      "お問い合わせありがとうございます。ただいま内容を確認しておりますので、本日中に改めてご連絡いたします。",
    saved3: "解決確認",
    saved3Text:
      "こちらで問題は解決しましたでしょうか。不足やご不明な点がありましたら、このままご返信ください。",
    setStatus: (state: string) => `がステータスを「${state}」に変更しました`,
    gaveTo: (name: string) => `が担当を${name}に変更しました`,
    tookOff: "が担当の割り当てを解除しました",
    customer: "顧客",
    company: "会社名",
    companyValue: "木村デザイン事務所",
    plan: "プラン",
    planValue: "チーム、12名",
    since: "契約開始",
    sinceValue: "2023年3月",
    mail: "メール",
    mailValue: "kimura@example.com",
    earlier: "過去の問い合わせ",
    earlier1: "2人目の管理者の追加",
    earlier1Text:
      "10月8日に解決済み。佐藤さんがチーム設定で権限を変更しました。",
    earlier2: "昨年分のエクスポート",
    earlier2Text:
      "1月14日に解決済み。高橋さんが全請求書を1つのファイルで送付しました。",
    state: "状態",
    stateLoading: "読み込み中",
    stateFailed: "未送信",
    stateSolved: "解決済み",
    reply:
      "新しいご住所を反映した修正版の請求書を添付いたしました。ご請求金額に変更はございません。",
    notSent: "返信の送信失敗",
    notSentText: "オンラインに戻るまで内容はここに下書き保存されます。",
    tryAgain: "再試行",
    solvedBy: "が解決済みにしました",
    thanks: "ありがとうございます。迅速にご対応いただき助かりました。",
    reopen: "再開",
    sentNow: "送信済み",
  },
  zh: {
    justNow: "刚刚",
    exampleRequest: "处理并回复工单",
    exampleStates: "加载中、未发送与已解决",
    subject: "账单上的地址还是旧的",
    status: "状态",
    waitingUs: "待我方回复",
    waitingCustomer: "待客户回复",
    solved: "已解决",
    assignee: "负责人",
    nobody: "未指派",
    elena: "沈佳",
    ben: "陈明",
    mia: "赵琳",
    ask: "你好，我们12月的账单上显示的还是旧地址。我们11月就已经搬迁了，财务周五前需要一份更正后的账单入账。",
    askFile: "账单-2026-118.pdf",
    took: "接手了此工单",
    note: "赵琳，客户是在账单发出两天后的12月3日更新的地址，麻烦帮忙重开一份更正账单可以吗？",
    note2: "弄好了，金额不变，只更新了地址。",
    noteFile: "账单-2026-118-更正版.pdf",
    teamOnly: "仅内部",
    replyMode: "回复",
    noteMode: "内部备注",
    kind: "消息类型",
    replyHint: (name: string) => `回复${name}`,
    noteHint: "仅团队成员可见",
    send: "发送",
    addNote: "添加备注",
    attach: "添加附件",
    saved: "常用回复",
    saved1: "发送更正账单",
    saved1Text: "感谢告知。已附上更新地址后的更正账单，账单金额保持不变。",
    saved2: "正在跟进",
    saved2Text: "感谢来信，我们正在核实相关情况，今天内会给你答复。",
    saved3: "确认是否解决",
    saved3Text:
      "请问这是否解决了你的问题？如果还有遗漏之处，直接回复此消息即可。",
    setStatus: (state: string) => `将状态设为“${state}”`,
    gaveTo: (name: string) => `将此工单指派给${name}`,
    tookOff: "取消了此工单的指派",
    customer: "客户",
    company: "公司",
    companyValue: "沈陆设计事务所",
    plan: "套餐",
    planValue: "团队版，12人",
    since: "开通时间",
    sinceValue: "2023年3月",
    mail: "邮箱",
    mailValue: "shenjia@example.com",
    earlier: "历史工单",
    earlier1: "添加第二位管理员",
    earlier1Text: "10月8日已解决。陈明在团队设置中修改了角色权限。",
    earlier2: "导出2025年账单",
    earlier2Text: "1月14日已解决。赵琳将全部账单打包成一个文件发给了客户。",
    state: "状态",
    stateLoading: "加载中",
    stateFailed: "未发送",
    stateSolved: "已解决",
    reply: "已附上更新为新地址的更正账单，账单金额没有变动。",
    notSent: "回复未能发出",
    notSentText: "内容已保存在本地，恢复联网后即可重新发送。",
    tryAgain: "重试",
    solvedBy: "将此工单标记为已解决",
    thanks: "太好了，多谢，处理得真快。",
    reopen: "重新打开",
    sentNow: "已发送",
  },
  en: {
    justNow: "Just now",
    exampleRequest: "Answering a request",
    exampleStates: "Loading, not sent, solved",
    subject: "Old address on invoice",
    status: "Status",
    waitingUs: "Waiting for us",
    waitingCustomer: "Waiting for customer",
    solved: "Solved",
    assignee: "Assigned to",
    nobody: "Unassigned",
    elena: "Elena Park",
    ben: "Ben Carter",
    mia: "Mia Torres",
    ask: "Hi, our December invoice still shows our old address. We moved in November. Our accountant needs a corrected one by Friday.",
    askFile: "Invoice 2026-118.pdf",
    took: "took this request",
    note: "Mia, the address was updated on December 3, two days after the invoice went out. Can you issue a corrected one?",
    note2: "Done. The amount is the same, only the address is new.",
    noteFile: "Invoice 2026-118 corrected.pdf",
    teamOnly: "Team only",
    replyMode: "Reply",
    noteMode: "Internal note",
    kind: "Kind of message",
    replyHint: (name: string) => `Reply to ${name}`,
    noteHint: "Only your team sees this",
    send: "Send",
    addNote: "Add note",
    attach: "Attach a file",
    saved: "Saved replies",
    saved1: "Corrected invoice",
    saved1Text:
      "Thanks for letting us know. The corrected invoice is attached with your new address. The amount hasn’t changed.",
    saved2: "We’re on it",
    saved2Text:
      "Thanks for your message. We’re looking into it and will get back to you today.",
    saved3: "Anything else?",
    saved3Text:
      "Did that solve it for you? If anything is missing, just reply to this message.",
    setStatus: (state: string) => `set the status to ${state}`,
    gaveTo: (name: string) => `assigned this to ${name}`,
    tookOff: "unassigned this",
    customer: "Customer",
    company: "Company",
    companyValue: "Park & Lowe Studio",
    plan: "Plan",
    planValue: "Team, 12 people",
    since: "Customer since",
    sinceValue: "March 2023",
    mail: "Email",
    mailValue: "elena@example.com",
    earlier: "Earlier requests",
    earlier1: "Add a second admin",
    earlier1Text: "Solved on October 8. Ben changed the role in team settings.",
    earlier2: "Export for 2025",
    earlier2Text: "Solved on January 14. Mia sent all invoices in one file.",
    state: "State",
    stateLoading: "Loading",
    stateFailed: "Not sent",
    stateSolved: "Solved",
    reply:
      "The corrected invoice is attached with your new address. The amount hasn’t changed.",
    notSent: "Your reply wasn’t sent",
    notSentText: "It’s saved here until you’re back online.",
    tryAgain: "Try again",
    solvedBy: "marked this as solved",
    thanks: "Perfect, thank you. That was quick.",
    reopen: "Reopen",
    sentNow: "Sent",
  },
});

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

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function EntryItem({ entry }: { readonly entry: Entry }) {
  const t = useTexts(texts);
  const { kind, by, face, at = t.justNow, text, files = [] } = entry;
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
        <Badge leading={<Icon icon={Lock} size={12} />}>{t.teamOnly}</Badge>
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
  const t = useTexts(texts);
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
    [t.saved1, t.saved1Text],
    [t.saved2, t.saved2Text],
    [t.saved3, t.saved3Text],
  ] as const;
  const hint = kind === "said" ? t.replyHint(t.elena) : t.noteHint;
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
          label={t.kind}
          size="compact"
          widths="own"
          options={[
            { value: "said", label: t.replyMode },
            { value: "note", label: t.noteMode, icon: Lock },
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
            {t.saved}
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
              label={t.attach}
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
              {kind === "said" ? t.send : t.addNote}
            </FeedbackButton>
          </>
        }
      />
    </div>
  );
}

function About() {
  const t = useTexts(texts);
  return (
    <PageColumn>
      <Card>
        <CardHeader>
          <CardTitle>{t.customer}</CardTitle>
        </CardHeader>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-5)",
          }}
        >
          <Avatar name={t.elena} face="yuzu" size="small" aria-hidden />
          <strong>{t.elena}</strong>
        </div>
        <DescriptionList
          layout="stacked"
          items={[
            [t.company, t.companyValue],
            [t.plan, t.planValue],
            [t.since, t.sinceValue],
            [t.mail, t.mailValue],
          ]}
        />
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>{t.earlier}</CardTitle>
        </CardHeader>
        <Accordion variant="lines">
          <AccordionItem value="admin">
            <AccordionTrigger>{t.earlier1}</AccordionTrigger>
            <AccordionPanel>{t.earlier1Text}</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="export">
            <AccordionTrigger>{t.earlier2}</AccordionTrigger>
            <AccordionPanel>{t.earlier2Text}</AccordionPanel>
          </AccordionItem>
        </Accordion>
      </Card>
    </PageColumn>
  );
}

function Request() {
  const t = useTexts(texts);
  const [status, setStatus] = useState<Status>("waitingUs");
  const [owner, setOwner] = useState<Owner>("ben");
  const isPhone = useNarrow(700);
  const nextId = useRef(1);
  const view = useFollowEnd();
  const [entries, setEntries] = useState<readonly Entry[]>([
    {
      id: "ask",
      kind: "said",
      by: t.elena,
      face: "yuzu",
      at: new Date(2026, 11, 17, 8, 52).getTime(),
      text: t.ask,
      files: [t.askFile],
    },
    {
      id: "took",
      kind: "owner",
      by: t.ben,
      face: "mugwort",
      at: new Date(2026, 11, 17, 9, 4).getTime(),
      text: t.took,
    },
    {
      id: "note",
      kind: "note",
      by: t.ben,
      face: "mugwort",
      at: new Date(2026, 11, 17, 9, 6).getTime(),
      text: t.note,
    },
    {
      id: "note2",
      kind: "note",
      by: t.mia,
      face: "strawberry",
      at: new Date(2026, 11, 17, 9, 31).getTime(),
      text: t.note2,
      files: [t.noteFile],
    },
  ]);

  const add = (...added: readonly Omit<Entry, "id" | "by" | "face" | "at">[]) =>
    setEntries((now) => [
      ...now,
      ...added.map((entry) => ({
        ...entry,
        id: `new-${nextId.current++}`,
        by: t.ben,
        face: "mugwort" as const,
      })),
    ]);
  const statuses = {
    waitingUs: t.waitingUs,
    waitingCustomer: t.waitingCustomer,
    solved: t.solved,
  };
  const statusEntry = (next: Status) => ({
    kind: "status" as const,
    text: t.setStatus(statuses[next]),
  });
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle title={t.subject} />
          <PageHeaderActions style={isPhone ? { flex: "1 1 100%" } : undefined}>
            <Select
              label={t.status}
              value={status}
              options={[
                {
                  value: "waitingUs",
                  icon: CircleDot,
                  label: t.waitingUs,
                },
                {
                  value: "waitingCustomer",
                  icon: Clock,
                  label: t.waitingCustomer,
                },
                { value: "solved", icon: CircleCheckBig, label: t.solved },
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
              label={t.assignee}
              value={owner}
              options={[
                { value: "ben", label: t.ben },
                { value: "mia", label: t.mia },
                { value: "nobody", label: t.nobody },
              ]}
              onValueChange={(next) => {
                if (next === owner) return;
                setOwner(next);
                add({
                  kind: "owner",
                  text:
                    next === "ben"
                      ? t.took
                      : next === "mia"
                        ? t.gaveTo(t.mia)
                        : t.tookOff,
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

type State = "loading" | "failed" | "sending" | "sent" | "solved";

function RequestStates() {
  const t = useTexts(texts);
  const [state, setState] = useState<State>("failed");
  useEffect(() => {
    if (state !== "sending") return undefined;
    const timer = window.setTimeout(() => setState("sent"), 1400);
    return () => window.clearTimeout(timer);
  }, [state]);
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "failed", label: t.stateFailed },
          { value: "solved", label: t.stateSolved },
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
              by={t.elena}
              face="yuzu"
              at={new Date(2026, 11, 17, 8, 52).getTime()}
            >
              {t.ask}
            </TimelineItem>
            <TimelineItem
              by={t.ben}
              face="mugwort"
              at={new Date(2026, 11, 17, 9, 40).getTime()}
              trailing={
                state === "sent" && <Badge tone="success">{t.sentNow}</Badge>
              }
            >
              {t.reply}
              {(state === "failed" || state === "sending") && (
                <ErrorBanner
                  title={t.notSent}
                  style={{ marginTop: "var(--space-5)" }}
                  actions={
                    <FeedbackButton
                      tone="danger"
                      size="compact"
                      feedback={state === "sending" ? "working" : "idle"}
                      onClick={() => setState("sending")}
                    >
                      {t.tryAgain}
                    </FeedbackButton>
                  }
                >
                  {t.notSentText}
                </ErrorBanner>
              )}
            </TimelineItem>
            {state === "solved" && (
              <>
                <TimelineItem
                  by={t.elena}
                  face="yuzu"
                  at={new Date(2026, 11, 17, 10, 12).getTime()}
                >
                  {t.thanks}
                </TimelineItem>
                <TimelineItem
                  tone="success"
                  by={t.elena}
                  face="yuzu"
                  title={t.solvedBy}
                  at={new Date(2026, 11, 17, 10, 13).getTime()}
                  actions={
                    <Button
                      tone="secondary"
                      size="compact"
                      onClick={() => setState("sent")}
                    >
                      {t.reopen}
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
}

export default function SupportRequestDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleRequest} flush of={Request} />
      <Example title={t.exampleStates} ground="desk" of={RequestStates} />
    </Examples>
  );
}
