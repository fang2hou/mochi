import {
  BadgeDollarSign,
  CalendarDays,
  CircleCheckBig,
  ExternalLink,
  FileText,
  FolderOpen,
  type LucideIcon,
  Mail,
  MessagesSquare,
  Plug,
  Plus,
  ReceiptText,
  SearchX,
  Signature,
  Ticket,
  Unplug,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ConfirmDialog } from "../../registry/ui/alert-dialog";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogScroll,
  DialogTitle,
} from "../../registry/ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "../../registry/ui/drawer";
import { EmptyState } from "../../registry/ui/empty-state";
import { ErrorBanner, Notice } from "../../registry/ui/notice";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import { DescriptionList } from "../../registry/ui/metadata";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SearchField } from "../../registry/ui/search-field";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Separator } from "../../registry/ui/separator";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "接続サービス", zh: "服务连接", en: "Connections" },
  group: "screens",
  topic: "connecting",
};

export const texts = defineTexts({
  ja: {
    exampleServices: "すべての接続サービス",
    exampleOutcomes: "ログイン結果のパターン",
    exampleStates: "読み込み中、データなし、失敗",
    title: "接続サービス",
    connectService: "サービスを接続",
    connect: (name: string) => `${name}を接続`,
    talk: "メールと会議",
    documents: "ドキュメント",
    business: "顧客と営業",
    search: "サービスを検索",
    nothingFound: (word: string) => `「${word}」に一致するサービスはありません`,
    showAll: "すべて表示",
    calendar: "カレンダー",
    calendarReads: "予定、参加者、会議室",
    calendarChanges: "予定の作成、移動、キャンセル",
    mail: "メール",
    mailReads: "メール本文と添付ファイル",
    mailChanges: "下書きの作成、送信、アーカイブ",
    chat: "チームチャット",
    chatReads: "参加中のチャンネル",
    chatChanges: "メッセージの投稿と編集",
    drive: "クラウドドライブ",
    driveReads: "閲覧権限のあるファイル",
    driveChanges: "ファイルの作成と編集",
    wiki: "社内ウィキ",
    wikiReads: "ページとコメント",
    wikiChanges: "ページの作成と編集",
    contracts: "法務部門グローバル契約書保管アーカイブ（全地域）",
    contractsReads: "締結済みの契約書と期限",
    contractsChanges: "なし",
    tickets: "サポートチケット",
    ticketsReads: "チケットと返信履歴",
    ticketsChanges: "チケットへの返信とクローズ",
    customers: "顧客情報",
    customersReads: "連絡先と商談情報",
    customersChanges: "連絡先の編集とメモの追加",
    invoices: "請求書",
    invoicesReads: "請求書と入金状況",
    invoicesChanges: "請求書の下書き作成",
    reads: "閲覧できる内容",
    changes: "変更できる内容",
    before: "変更前",
    asksFirst: "毎回確認",
    goSignIn: "ログインへ進む",
    waiting: "ログイン待ち",
    cancel: "キャンセル",
    back: "戻る",
    tryAgain: "再試行",
    done: "完了",
    connectAnother: "続けて接続",
    continueAt: (host: string) => `${host}で続行`,
    staysOpen:
      "移動先でログインし、アカウントを選んでください。完了すると自動でここに戻ります。",
    cancelled: "未接続",
    cancelledText: "ログインがキャンセルされました。情報は共有されていません。",
    failed: (name: string) => `${name}が応答していません`,
    failedText: "情報は共有されていません。数分後に再試行してください。",
    connected: "接続済み",
    me: "maya@example.com",
    private: "maya@example.net",
    team: "legal-archive@example.com",
    usedNow: "たった今使用",
    usedToday: "今日9:40に使用",
    usedYesterday: "昨日使用",
    usedLastWeek: "12月16日に使用",
    usedNever: "未使用",
    signedOut: "12月21日にログイン期限切れ",
    signIn: "再ログイン",
    disconnect: "接続を解除",
    disconnectTitle: (name: string) => `${name}の接続を解除しますか？`,
    disconnectText:
      "「月曜ブリーフィング」と「会議室予約」が停止します。サービス内のデータは削除されません。",
    addAccount: "アカウントを追加",
    none: "接続サービスはまだありません",
    noneText:
      "サービスを接続すると、エージェントが情報の確認や作業の下準備を行えます。",
    comma: "、",
    stage: "ログイン結果",
    stageWaiting: "待機中",
    stageCancelled: "キャンセル",
    stageFailed: "失敗",
    stageDone: "接続済み",
    state: "状態",
    stateLoading: "読み込み中",
    stateEmpty: "データなし",
    stateFailed: "失敗",
    notLoaded: "接続サービスを読み込めませんでした",
    notLoadedText:
      "接続済みのサービスはバックグラウンドで引き続き動作しています。",
    connectShort: "接続",
  },
  zh: {
    exampleServices: "全部服务连接",
    exampleOutcomes: "登录的不同结果",
    exampleStates: "加载中、空状态、失败",
    title: "服务连接",
    connectService: "连接服务",
    connect: (name: string) => `连接${name}`,
    talk: "邮件与会议",
    documents: "文档",
    business: "客户与销售",
    search: "搜索服务",
    nothingFound: (word: string) => `未找到与“${word}”匹配的服务`,
    showAll: "显示全部",
    calendar: "日历",
    calendarReads: "日程、参与者和会议室",
    calendarChanges: "创建、调整和取消日程",
    mail: "邮件",
    mailReads: "邮件内容和附件",
    mailChanges: "撰写草稿、发送和归档邮件",
    chat: "团队聊天",
    chatReads: "你所在的频道",
    chatChanges: "发送和编辑消息",
    drive: "云盘",
    driveReads: "你有权打开的文件",
    driveChanges: "创建和编辑文件",
    wiki: "知识库",
    wikiReads: "页面和评论",
    wikiChanges: "创建和编辑页面",
    contracts: "法务部合同归档库（全部地区与分支机构）",
    contractsReads: "已签署的合同与到期日",
    contractsChanges: "无",
    tickets: "客服工单",
    ticketsReads: "工单与回复记录",
    ticketsChanges: "回复和关闭工单",
    customers: "客户档案",
    customersReads: "联系人和商机",
    customersChanges: "编辑联系人并添加备注",
    invoices: "发票",
    invoicesReads: "发票与付款记录",
    invoicesChanges: "创建发票草稿",
    reads: "可查看",
    changes: "可更改",
    before: "更改前",
    asksFirst: "会先向你确认",
    goSignIn: "前往登录",
    waiting: "等待登录",
    cancel: "取消",
    back: "返回",
    tryAgain: "重试",
    done: "完成",
    connectAnother: "连接其他服务",
    continueAt: (host: string) => `前往 ${host} 继续`,
    staysOpen: "请在打开的页面中登录并选择账号，完成后会自动返回这里。",
    cancelled: "未连接",
    cancelledText: "登录已取消，未共享任何数据。",
    failed: (name: string) => `${name}未响应`,
    failedText: "未共享任何数据，请几分钟后重试。",
    connected: "已连接",
    me: "maya@example.com",
    private: "maya@example.net",
    team: "legal-archive@example.com",
    usedNow: "刚刚使用",
    usedToday: "今天9:40使用",
    usedYesterday: "昨天使用",
    usedLastWeek: "12月16日使用",
    usedNever: "尚未使用",
    signedOut: "登录已于12月21日过期",
    signIn: "重新登录",
    disconnect: "断开连接",
    disconnectTitle: (name: string) => `要断开${name}的连接吗？`,
    disconnectText:
      "“周一简报”和“会议室预订”将停止运行，服务中的数据不会被删除。",
    addAccount: "添加其他账号",
    none: "暂未连接任何服务",
    noneText: "连接服务后，Agent 即可协助查阅信息或准备日常工作。",
    comma: "、",
    stage: "登录结果",
    stageWaiting: "等待中",
    stageCancelled: "已取消",
    stageFailed: "失败",
    stageDone: "已连接",
    state: "状态",
    stateLoading: "加载中",
    stateEmpty: "空状态",
    stateFailed: "失败",
    notLoaded: "无法加载服务连接",
    notLoadedText: "已有的连接仍在后台正常运行。",
    connectShort: "连接",
  },
  en: {
    exampleServices: "All connections",
    exampleOutcomes: "How sign-in can end",
    exampleStates: "Loading, empty, failed",
    title: "Connections",
    connectService: "Connect a service",
    connect: (name: string) => `Connect ${name}`,
    talk: "Mail and meetings",
    documents: "Documents",
    business: "Customers and sales",
    search: "Search services",
    nothingFound: (word: string) => `No services match “${word}”`,
    showAll: "Show all",
    calendar: "Calendar",
    calendarReads: "Events, guests, and rooms",
    calendarChanges: "Create, move, and cancel events",
    mail: "Mail",
    mailReads: "Messages and attachments",
    mailChanges: "Draft, send, and archive messages",
    chat: "Team chat",
    chatReads: "Channels you belong to",
    chatChanges: "Post and edit messages",
    drive: "Cloud drive",
    driveReads: "Files you have access to",
    driveChanges: "Create and edit files",
    wiki: "Wiki",
    wikiReads: "Pages and comments",
    wikiChanges: "Create and edit pages",
    contracts: "Legal department contract archive (all regions)",
    contractsReads: "Signed contracts and deadlines",
    contractsChanges: "Nothing",
    tickets: "Support tickets",
    ticketsReads: "Tickets and replies",
    ticketsChanges: "Reply to and close tickets",
    customers: "Customer records",
    customersReads: "Contacts and deals",
    customersChanges: "Edit contacts and add notes",
    invoices: "Invoices",
    invoicesReads: "Invoices and payments",
    invoicesChanges: "Create draft invoices",
    reads: "Can see",
    changes: "Can change",
    before: "Before changes",
    asksFirst: "Asks you first",
    goSignIn: "Go to sign in",
    waiting: "Awaiting sign-in",
    cancel: "Cancel",
    back: "Back",
    tryAgain: "Try again",
    done: "Done",
    connectAnother: "Connect another",
    continueAt: (host: string) => `Continue at ${host}`,
    staysOpen:
      "Sign in there and pick an account. You’ll return here automatically.",
    cancelled: "Not connected",
    cancelledText: "Sign-in was canceled. Nothing was shared.",
    failed: (name: string) => `${name} isn’t responding`,
    failedText: "Nothing was shared. Try again in a few minutes.",
    connected: "Connected",
    me: "maya@example.com",
    private: "maya@example.net",
    team: "legal-archive@example.com",
    usedNow: "Used just now",
    usedToday: "Used today at 9:40 AM",
    usedYesterday: "Used yesterday",
    usedLastWeek: "Used Dec 16",
    usedNever: "Not used yet",
    signedOut: "Sign-in expired Dec 21",
    signIn: "Sign in again",
    disconnect: "Disconnect",
    disconnectTitle: (name: string) => `Disconnect ${name}?`,
    disconnectText:
      "“Monday briefing” and “Room booking” will stop running. Nothing in the service will be deleted.",
    addAccount: "Add an account",
    none: "No connections yet",
    noneText:
      "Connect a service so the agent can check details or prepare work for you.",
    comma: ", ",
    stage: "Sign-in result",
    stageWaiting: "Waiting",
    stageCancelled: "Canceled",
    stageFailed: "Failed",
    stageDone: "Connected",
    state: "State",
    stateLoading: "Loading",
    stateEmpty: "Empty",
    stateFailed: "Failed",
    notLoaded: "Couldn’t load connections",
    notLoadedText: "Existing connections keep working in the background.",
    connectShort: "Connect",
  },
});

type Group = "talk" | "documents" | "business";

interface Service {
  readonly id: string;
  readonly name: string;
  readonly icon: LucideIcon;
  readonly group: Group;
  readonly host: string;
  readonly reads: string;
  readonly changes: string;
}

interface Account {
  readonly id: string;
  readonly service: string;
  readonly name: string;
  readonly used: string;
  readonly signedOut?: boolean;
}

function useServices(): readonly Service[] {
  const t = useTexts(texts);
  return [
    {
      id: "calendar",
      name: t.calendar,
      icon: CalendarDays,
      group: "talk",
      host: "calendar.example.com",
      reads: t.calendarReads,
      changes: t.calendarChanges,
    },
    {
      id: "mail",
      name: t.mail,
      icon: Mail,
      group: "talk",
      host: "mail.example.com",
      reads: t.mailReads,
      changes: t.mailChanges,
    },
    {
      id: "chat",
      name: t.chat,
      icon: MessagesSquare,
      group: "talk",
      host: "chat.example.com",
      reads: t.chatReads,
      changes: t.chatChanges,
    },
    {
      id: "drive",
      name: t.drive,
      icon: FolderOpen,
      group: "documents",
      host: "drive.example.com",
      reads: t.driveReads,
      changes: t.driveChanges,
    },
    {
      id: "wiki",
      name: t.wiki,
      icon: FileText,
      group: "documents",
      host: "wiki.example.com",
      reads: t.wikiReads,
      changes: t.wikiChanges,
    },
    {
      id: "contracts",
      name: t.contracts,
      icon: Signature,
      group: "documents",
      host: "contracts.example.com",
      reads: t.contractsReads,
      changes: t.contractsChanges,
    },
    {
      id: "tickets",
      name: t.tickets,
      icon: Ticket,
      group: "business",
      host: "tickets.example.com",
      reads: t.ticketsReads,
      changes: t.ticketsChanges,
    },
    {
      id: "customers",
      name: t.customers,
      icon: BadgeDollarSign,
      group: "business",
      host: "customers.example.com",
      reads: t.customersReads,
      changes: t.customersChanges,
    },
    {
      id: "invoices",
      name: t.invoices,
      icon: ReceiptText,
      group: "business",
      host: "invoices.example.com",
      reads: t.invoicesReads,
      changes: t.invoicesChanges,
    },
  ];
}

type Outcome = "cancelled" | "failed" | "done";
type Stage = "ask" | "waiting" | Outcome;

// Stands in for the service. Open its sign-in window here and answer once it has come back.
function signInAt(service: Service, attempt: number): Promise<Outcome> {
  const first: Readonly<Record<string, Outcome>> = {
    tickets: "cancelled",
    customers: "failed",
  };
  const outcome = attempt === 0 ? (first[service.id] ?? "done") : "done";
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(outcome), 2600);
  });
}

function Access({ service }: { readonly service: Service }) {
  const t = useTexts(texts);
  return (
    <DescriptionList
      items={[
        [t.reads, service.reads],
        [t.changes, service.changes],
        [t.before, t.asksFirst],
      ]}
    />
  );
}

interface OutcomeNoteProps {
  readonly service: Service;
  readonly stage: Stage;
  readonly account: string;
}

function OutcomeNote({ service, stage, account }: OutcomeNoteProps) {
  const t = useTexts(texts);
  return (
    <ContentTransition value={stage}>
      {stage === "waiting" ? (
        <Notice title={t.continueAt(service.host)}>{t.staysOpen}</Notice>
      ) : stage === "cancelled" ? (
        <Notice title={t.cancelled}>{t.cancelledText}</Notice>
      ) : stage === "failed" ? (
        <Notice tone="danger" title={t.failed(service.name)}>
          {t.failedText}
        </Notice>
      ) : stage === "done" ? (
        <Notice tone="success" title={t.connected}>
          {account}
        </Notice>
      ) : null}
    </ContentTransition>
  );
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

interface ConnectButtonsProps {
  readonly stage: Stage;
  readonly again: boolean;
  readonly onGo: () => void;
  readonly onBack: () => void;
  readonly onDone: () => void;
}

function ConnectButtons({
  stage,
  again,
  onGo,
  onBack,
  onDone,
}: ConnectButtonsProps) {
  const t = useTexts(texts);
  return (
    <>
      <Button tone="ghost" onClick={onBack}>
        {stage === "waiting"
          ? t.cancel
          : stage === "done"
            ? t.connectAnother
            : t.back}
      </Button>
      {stage === "done" ? (
        <Button tone="primary" onClick={onDone}>
          {t.done}
        </Button>
      ) : (
        <FeedbackButton
          tone="primary"
          feedback={stage === "waiting" ? "working" : "idle"}
          workingLabel={t.waiting}
          leading={again ? undefined : <Icon icon={ExternalLink} />}
          onClick={onGo}
        >
          {again ? t.tryAgain : t.goSignIn}
        </FeedbackButton>
      )}
    </>
  );
}

interface DirectoryProps {
  readonly services: readonly Service[];
  readonly onPick: (service: Service) => void;
}

function Directory({ services, onPick }: DirectoryProps) {
  const t = useTexts(texts);
  const [word, setWord] = useState("");
  const needle = word.trim().toLowerCase();
  const found = services.filter(({ name, reads, changes }) =>
    `${name} ${reads} ${changes}`.toLowerCase().includes(needle),
  );
  const groups = [
    ["talk", t.talk],
    ["documents", t.documents],
    ["business", t.business],
  ] as const;
  return (
    <>
      <SearchField
        placeholder={t.search}
        value={word}
        onValueChange={setWord}
      />
      <DialogScroll>
        {found.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title={t.nothingFound(word.trim())}
            actions={
              <Button tone="secondary" onClick={() => setWord("")}>
                {t.showAll}
              </Button>
            }
          />
        ) : (
          <div style={{ display: "grid", gap: "var(--space-8)" }}>
            {groups.map(([group, heading]) => {
              const rows = found.filter((each) => each.group === group);
              return rows.length === 0 ? null : (
                <section key={group}>
                  <ListLabel>{heading}</ListLabel>
                  <List arrow>
                    {rows.map((service) => (
                      <ListItem key={service.id}>
                        <ListRow onClick={() => onPick(service)}>
                          <Icon icon={service.icon} sign />
                          <ListText
                            title={service.name}
                            description={service.reads}
                          />
                        </ListRow>
                      </ListItem>
                    ))}
                  </List>
                </section>
              );
            })}
          </div>
        )}
      </DialogScroll>
    </>
  );
}

interface ConnectDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly services: readonly Service[];
  readonly picked: Service | undefined;
  readonly onPick: (service: Service | undefined) => void;
  readonly onConnect: (service: Service) => void;
}

function ConnectDialog({
  open,
  onOpenChange,
  services,
  picked,
  onPick,
  onConnect,
}: ConnectDialogProps) {
  const t = useTexts(texts);
  const [stage, setStage] = useState<Stage>("ask");
  const [attempts, setAttempts] = useState(0);
  // What comes back from a window that was given up counts for nothing.
  const latest = useRef(0);
  const reset = () => {
    latest.current += 1;
    setStage("ask");
  };
  const show = (service: Service | undefined) => {
    reset();
    setAttempts(0);
    onPick(service);
  };
  const go = async (service: Service) => {
    const own = (latest.current += 1);
    setStage("waiting");
    const outcome = await signInAt(service, attempts);
    if (own !== latest.current) return;
    setAttempts(attempts + 1);
    setStage(outcome);
    if (outcome === "done") onConnect(service);
  };
  const close = (next: boolean) => {
    onOpenChange(next);
    if (!next) reset();
  };
  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent size="large">
        <DialogHeader>
          {picked !== undefined && (
            <DialogIcon>
              <Icon icon={picked.icon} size={20} />
            </DialogIcon>
          )}
          <DialogTitle>
            {picked === undefined ? t.connectService : t.connect(picked.name)}
          </DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        {picked === undefined ? (
          <Directory services={services} onPick={show} />
        ) : (
          <>
            <DialogBody style={column}>
              <Access service={picked} />
              <OutcomeNote service={picked} stage={stage} account={t.me} />
            </DialogBody>
            <DialogFooter>
              <ConnectButtons
                stage={stage}
                again={attempts > 0}
                onGo={() => void go(picked)}
                onBack={() => (stage === "waiting" ? reset() : show(undefined))}
                onDone={() => close(false)}
              />
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

const plainRow = {
  display: "flex",
  alignItems: "center",
  gap: "var(--space-6)",
  minHeight: 40,
} as const;

const quiet = {
  display: "block",
  color: "var(--color-text-2)",
  fontSize: "var(--text-label)",
  lineHeight: "var(--leading-label)",
} as const;

interface AccountRowProps {
  readonly account: Account;
  readonly onSignIn: () => void;
  readonly onDisconnect: () => void;
}

function AccountRow({ account, onSignIn, onDisconnect }: AccountRowProps) {
  const t = useTexts(texts);
  const { state, run } = useFeedback();
  return (
    <li style={{ ...plainRow, flexWrap: "wrap", rowGap: "var(--space-3)" }}>
      <span className="ui-ink-box" style={{ flex: "1 1 160px" }}>
        <strong style={{ display: "block", overflowWrap: "anywhere" }}>
          {account.name}
        </strong>
        <span style={quiet}>
          {account.signedOut ? t.signedOut : account.used}
        </span>
      </span>
      {(account.signedOut || state !== "idle") && (
        <FeedbackButton
          tone="primary"
          size="compact"
          feedback={state}
          onClick={() =>
            void run(async () => {
              await new Promise((resolve) => {
                window.setTimeout(resolve, 1600);
              });
              onSignIn();
            })
          }
        >
          {t.signIn}
        </FeedbackButton>
      )}
      <Button size="compact" tone="ghost" onClick={onDisconnect}>
        {t.disconnect}
      </Button>
    </li>
  );
}

interface ServiceDrawerProps {
  readonly service: Service | undefined;
  readonly accounts: readonly Account[];
  readonly onClose: () => void;
  readonly onAdd: (service: Service) => void;
  readonly onSignIn: (account: Account) => void;
  readonly onDisconnect: (account: Account) => void;
}

function ServiceDrawer({
  service,
  accounts,
  onClose,
  onAdd,
  onSignIn,
  onDisconnect,
}: ServiceDrawerProps) {
  const t = useTexts(texts);
  const [asked, setAsked] = useState<Account>();
  // What was open last stays in the drawer while it closes.
  const [last, setLast] = useState(service);
  if (service !== undefined && service !== last) setLast(service);
  if (last === undefined) return null;
  return (
    <Drawer
      open={service !== undefined}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{last.name}</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={column}>
          <ul style={{ ...column, margin: 0, padding: 0, listStyle: "none" }}>
            {accounts.map((account) => (
              <AccountRow
                key={account.id}
                account={account}
                onSignIn={() => onSignIn(account)}
                onDisconnect={() => setAsked(account)}
              />
            ))}
          </ul>
          <Separator
            style={{
              marginBlock: "calc(var(--section-air) - var(--space-8))",
            }}
          />
          <Access service={last} />
        </DrawerBody>
        <DrawerFooter>
          <Button
            tone="secondary"
            leading={<Icon icon={Plus} />}
            onClick={() => onAdd(last)}
          >
            {t.addAccount}
          </Button>
        </DrawerFooter>
      </DrawerContent>
      <ConfirmDialog
        open={asked !== undefined}
        tone="danger"
        icon={Unplug}
        title={t.disconnectTitle(last.name)}
        body={t.disconnectText}
        confirmLabel={t.disconnect}
        onCancel={() => setAsked(undefined)}
        onConfirm={() => {
          if (asked !== undefined) onDisconnect(asked);
          setAsked(undefined);
        }}
      />
    </Drawer>
  );
}

const screen = { width: "100%", height: "100dvh" } as const;
const narrow = { justifyContent: "center" } as const;

function Services() {
  const t = useTexts(texts);
  const services = useServices();
  const [accounts, setAccounts] = useState<readonly Account[]>([
    {
      id: "mail",
      service: "mail",
      name: t.me,
      used: t.usedYesterday,
      signedOut: true,
    },
    { id: "calendar", service: "calendar", name: t.me, used: t.usedNow },
    { id: "drive", service: "drive", name: t.me, used: t.usedToday },
    {
      id: "drive-private",
      service: "drive",
      name: t.private,
      used: t.usedLastWeek,
    },
    {
      id: "contracts",
      service: "contracts",
      name: t.team,
      used: t.usedYesterday,
    },
  ]);
  const [opened, setOpened] = useState<string>();
  const [connecting, setConnecting] = useState(false);
  const [picked, setPicked] = useState<Service>();
  const nextId = useRef(1);

  const of = (service: Service) =>
    accounts.filter((account) => account.service === service.id);
  const needsSignIn = (service: Service) =>
    of(service).some((account) => account.signedOut);
  const connected = services
    .filter((service) => of(service).length > 0)
    .sort((a, b) => Number(needsSignIn(b)) - Number(needsSignIn(a)));
  const add = (service: Service | undefined) => {
    setOpened(undefined);
    setPicked(service);
    setConnecting(true);
  };
  return (
    <div style={screen}>
      <Page>
        <PageHeader>
          <PageTitle icon={Plug} title={t.title} />
          <PageHeaderActions>
            <Button
              tone="primary"
              leading={<Icon icon={Plus} />}
              onClick={() => add(undefined)}
            >
              {t.connectShort}
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 640px)" style={narrow}>
          <ScrollArea>
            <PageColumn>
              {connected.length === 0 ? (
                <Card>
                  <EmptyState
                    icon={Plug}
                    title={t.none}
                    description={t.noneText}
                  />
                </Card>
              ) : (
                <Card style={{ padding: "var(--space-6)" }}>
                  <List divided arrow>
                    {connected.map((service) => {
                      const own = of(service);
                      return (
                        <ListItem key={service.id}>
                          <ListRow onClick={() => setOpened(service.id)}>
                            <Icon icon={service.icon} sign />
                            <ListText
                              title={service.name}
                              description={own
                                .map(({ name }) => name)
                                .join(t.comma)}
                              status={
                                needsSignIn(service) && (
                                  <Badge tone="warning">{t.signIn}</Badge>
                                )
                              }
                            />
                          </ListRow>
                        </ListItem>
                      );
                    })}
                  </List>
                </Card>
              )}
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
      <ServiceDrawer
        service={connected.find(({ id }) => id === opened)}
        accounts={accounts.filter(({ service }) => service === opened)}
        onClose={() => setOpened(undefined)}
        onAdd={add}
        onSignIn={({ id }) =>
          setAccounts((now) =>
            now.map((each) =>
              each.id === id
                ? { ...each, used: t.usedNow, signedOut: false }
                : each,
            ),
          )
        }
        onDisconnect={({ id }) =>
          setAccounts((now) => now.filter((each) => each.id !== id))
        }
      />
      <ConnectDialog
        open={connecting}
        onOpenChange={setConnecting}
        services={services.filter((service) => of(service).length === 0)}
        picked={picked}
        onPick={setPicked}
        onConnect={(service) =>
          setAccounts((now) => [
            ...now,
            {
              id: `new-${nextId.current++}`,
              service: service.id,
              name: now.some((each) => each.service === service.id)
                ? t.private
                : t.me,
              used: t.usedNever,
            },
          ])
        }
      />
    </div>
  );
}

function SignInOutcomes() {
  const t = useTexts(texts);
  const services = useServices();
  const [stage, setStage] = useState<Stage>("waiting");
  const calendar = services[0]!;
  return (
    <div style={{ ...column, alignItems: "center", width: 540 }}>
      <SegmentedControl
        label={t.stage}
        widths="own"
        options={[
          { value: "waiting", label: t.stageWaiting },
          { value: "cancelled", label: t.stageCancelled },
          { value: "failed", label: t.stageFailed },
          { value: "done", label: t.stageDone },
        ]}
        value={stage}
        onValueChange={setStage}
      />
      <Card size="large" style={{ width: "100%" }}>
        <strong style={{ fontSize: "var(--text-title)" }}>
          {t.connect(calendar.name)}
        </strong>
        <Access service={calendar} />
        <OutcomeNote service={calendar} stage={stage} account={t.me} />
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "var(--space-4)",
          }}
        >
          <ConnectButtons
            stage={stage}
            again={stage !== "waiting"}
            onGo={() => setStage("waiting")}
            onBack={() => setStage("cancelled")}
            onDone={() => setStage("waiting")}
          />
        </div>
      </Card>
    </div>
  );
}

function BeforeTheList() {
  const t = useTexts(texts);
  const [state, setState] = useState("loading");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("empty"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "empty", label: t.stateEmpty },
          { value: "failed", label: t.stateFailed },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 280 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "failed" ? (
            <ErrorBanner
              title={t.notLoaded}
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  {t.tryAgain}
                </Button>
              }
            >
              {t.notLoadedText}
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={CircleCheckBig}
              title={t.none}
              description={t.noneText}
              actions={
                <Button tone="primary" leading={<Icon icon={Plus} />}>
                  {t.connectService}
                </Button>
              }
              style={{ height: "100%" }}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}

export default function ConnectionsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleServices} flush of={Services} />
      <Example title={t.exampleOutcomes} ground="desk" of={SignInOutcomes} />
      <Example title={t.exampleStates} ground="desk" of={BeforeTheList} />
    </Examples>
  );
}
