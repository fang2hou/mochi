var e={texts:{exampleServices:`所有服務連接`,exampleOutcomes:`登入的不同結果`,exampleStates:`載入中、空狀態、失敗`,title:`服務連接`,connectService:`連接服務`,connect:e=>`連接${e}`,talk:`郵件與會議`,documents:`文件`,business:`客戶與業務`,search:`搜尋服務`,nothingFound:e=>`找不到符合「${e}」的服務`,showAll:`顯示全部`,calendar:`行事曆`,calendarReads:`行程、與會者與會議室`,calendarChanges:`建立、調整及取消行程`,mail:`郵件`,mailReads:`郵件內容與附件`,mailChanges:`撰寫草稿、寄出及封存郵件`,chat:`團隊聊天`,chatReads:`你加入的頻道`,chatChanges:`發送及編輯訊息`,drive:`雲端硬碟`,driveReads:`你有權限開啟的檔案`,driveChanges:`建立及編輯檔案`,wiki:`知識庫`,wikiReads:`頁面與留言`,wikiChanges:`建立及編輯頁面`,contracts:`法務部合約封存檔案庫（所有地區與分部）`,contractsReads:`已簽署的合約與到期日`,contractsChanges:`無`,tickets:`客服單`,ticketsReads:`客服單與回覆紀錄`,ticketsChanges:`回覆及結案客服單`,customers:`客戶資料`,customersReads:`聯絡人與商機`,customersChanges:`編輯聯絡人並新增備註`,invoices:`請款單`,invoicesReads:`請款單與付款紀錄`,invoicesChanges:`建立請款單草稿`,reads:`可查看`,changes:`可變更`,before:`變更前`,asksFirst:`會先向你確認`,goSignIn:`前往登入`,waiting:`等待登入`,cancel:`取消`,back:`返回`,tryAgain:`重試`,done:`完成`,connectAnother:`連接其他服務`,continueAt:e=>`前往 ${e} 繼續`,staysOpen:`請在該頁面登入並選擇帳號，完成後會自動回到這裡。`,cancelled:`未連接`,cancelledText:`已取消登入，未分享任何資料。`,failed:e=>`${e}沒有回應`,failedText:`未分享任何資料，請幾分鐘後再試一次。`,connected:`已連接`,me:`maya@example.com`,private:`maya@example.net`,team:`legal-archive@example.com`,usedNow:`剛剛使用`,usedToday:`今天9:40使用`,usedYesterday:`昨天使用`,usedLastWeek:`12月16日使用`,usedNever:`尚未使用`,signedOut:`登入已於12月21日過期`,signIn:`重新登入`,disconnect:`中斷連接`,disconnectTitle:e=>`要中斷${e}的連接嗎？`,disconnectText:`「週一簡報」與「會議室預約」將停止執行，服務內的資料不會被刪除。`,addAccount:`新增其他帳號`,none:`尚未連接任何服務`,noneText:`連接服務後，Agent 就能協助查閱資料或處理工作。`,comma:`、`,stage:`登入結果`,stageWaiting:`等待中`,stageCancelled:`已取消`,stageFailed:`失敗`,stageDone:`已連接`,state:`狀態`,stateLoading:`載入中`,stateEmpty:`空狀態`,stateFailed:`失敗`,notLoaded:`無法載入服務連接`,notLoadedText:`已連接的服務仍在背景正常運作。`,connectShort:`連接`},code:{services:`import {
  BadgeDollarSign,
  CalendarDays,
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
import { useRef, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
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
} from "./ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { EmptyState } from "./ui/empty-state";
import { Notice } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { SearchField } from "./ui/search-field";
import { Separator } from "./ui/separator";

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
  return [
    {
      id: "calendar",
      name: "行事曆",
      icon: CalendarDays,
      group: "talk",
      host: "calendar.example.com",
      reads: "行程、與會者與會議室",
      changes: "建立、調整及取消行程",
    },
    {
      id: "mail",
      name: "郵件",
      icon: Mail,
      group: "talk",
      host: "mail.example.com",
      reads: "郵件內容與附件",
      changes: "撰寫草稿、寄出及封存郵件",
    },
    {
      id: "chat",
      name: "團隊聊天",
      icon: MessagesSquare,
      group: "talk",
      host: "chat.example.com",
      reads: "你加入的頻道",
      changes: "發送及編輯訊息",
    },
    {
      id: "drive",
      name: "雲端硬碟",
      icon: FolderOpen,
      group: "documents",
      host: "drive.example.com",
      reads: "你有權限開啟的檔案",
      changes: "建立及編輯檔案",
    },
    {
      id: "wiki",
      name: "知識庫",
      icon: FileText,
      group: "documents",
      host: "wiki.example.com",
      reads: "頁面與留言",
      changes: "建立及編輯頁面",
    },
    {
      id: "contracts",
      name: "法務部合約封存檔案庫（所有地區與分部）",
      icon: Signature,
      group: "documents",
      host: "contracts.example.com",
      reads: "已簽署的合約與到期日",
      changes: "無",
    },
    {
      id: "tickets",
      name: "客服單",
      icon: Ticket,
      group: "business",
      host: "tickets.example.com",
      reads: "客服單與回覆紀錄",
      changes: "回覆及結案客服單",
    },
    {
      id: "customers",
      name: "客戶資料",
      icon: BadgeDollarSign,
      group: "business",
      host: "customers.example.com",
      reads: "聯絡人與商機",
      changes: "編輯聯絡人並新增備註",
    },
    {
      id: "invoices",
      name: "請款單",
      icon: ReceiptText,
      group: "business",
      host: "invoices.example.com",
      reads: "請款單與付款紀錄",
      changes: "建立請款單草稿",
    },
  ];
}

type Outcome = "cancelled" | "failed" | "done";

type Stage = "ask" | "waiting" | Outcome;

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
  return (
    <DescriptionList
      items={[
        ["可查看", service.reads],
        ["可變更", service.changes],
        ["變更前", "會先向你確認"],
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
  return (
    <ContentTransition value={stage}>
      {stage === "waiting" ? (
        <Notice title={\`前往 \${service.host} 繼續\`}>
          請在該頁面登入並選擇帳號，完成後會自動回到這裡。
        </Notice>
      ) : stage === "cancelled" ? (
        <Notice title="未連接">已取消登入，未分享任何資料。</Notice>
      ) : stage === "failed" ? (
        <Notice tone="danger" title={\`\${service.name}沒有回應\`}>
          未分享任何資料，請幾分鐘後再試一次。
        </Notice>
      ) : stage === "done" ? (
        <Notice tone="success" title="已連接">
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
  return (
    <>
      <Button tone="ghost" onClick={onBack}>
        {stage === "waiting"
          ? "取消"
          : stage === "done"
            ? "連接其他服務"
            : "返回"}
      </Button>
      {stage === "done" ? (
        <Button tone="primary" onClick={onDone}>
          完成
        </Button>
      ) : (
        <FeedbackButton
          tone="primary"
          feedback={stage === "waiting" ? "working" : "idle"}
          workingLabel="等待登入"
          leading={again ? undefined : <Icon icon={ExternalLink} />}
          onClick={onGo}
        >
          {again ? "重試" : "前往登入"}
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
  const [word, setWord] = useState("");
  const needle = word.trim().toLowerCase();
  const found = services.filter(({ name, reads, changes }) =>
    \`\${name} \${reads} \${changes}\`.toLowerCase().includes(needle),
  );
  const groups = [
    ["talk", "郵件與會議"],
    ["documents", "文件"],
    ["business", "客戶與業務"],
  ] as const;
  return (
    <>
      <SearchField
        placeholder="搜尋服務"
        value={word}
        onValueChange={setWord}
      />
      <DialogScroll>
        {found.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title={\`找不到符合「\${word.trim()}」的服務\`}
            actions={
              <Button tone="secondary" onClick={() => setWord("")}>
                顯示全部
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
            {picked === undefined ? "連接服務" : \`連接\${picked.name}\`}
          </DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        {picked === undefined ? (
          <Directory services={services} onPick={show} />
        ) : (
          <>
            <DialogBody style={column}>
              <Access service={picked} />
              <OutcomeNote
                service={picked}
                stage={stage}
                account="maya@example.com"
              />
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
  const { state, run } = useFeedback();
  return (
    <li style={{ ...plainRow, flexWrap: "wrap", rowGap: "var(--space-3)" }}>
      <span className="ui-ink-box" style={{ flex: "1 1 160px" }}>
        <strong style={{ display: "block", overflowWrap: "anywhere" }}>
          {account.name}
        </strong>
        <span style={quiet}>
          {account.signedOut ? "登入已於12月21日過期" : account.used}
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
          重新登入
        </FeedbackButton>
      )}
      <Button size="compact" tone="ghost" onClick={onDisconnect}>
        中斷連接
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
            新增其他帳號
          </Button>
        </DrawerFooter>
      </DrawerContent>
      <ConfirmDialog
        open={asked !== undefined}
        tone="danger"
        icon={Unplug}
        title={\`要中斷\${last.name}的連接嗎？\`}
        body="「週一簡報」與「會議室預約」將停止執行，服務內的資料不會被刪除。"
        confirmLabel="中斷連接"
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

export function Services() {
  const services = useServices();
  const [accounts, setAccounts] = useState<readonly Account[]>([
    {
      id: "mail",
      service: "mail",
      name: "maya@example.com",
      used: "昨天使用",
      signedOut: true,
    },
    {
      id: "calendar",
      service: "calendar",
      name: "maya@example.com",
      used: "剛剛使用",
    },
    {
      id: "drive",
      service: "drive",
      name: "maya@example.com",
      used: "今天9:40使用",
    },
    {
      id: "drive-private",
      service: "drive",
      name: "maya@example.net",
      used: "12月16日使用",
    },
    {
      id: "contracts",
      service: "contracts",
      name: "legal-archive@example.com",
      used: "昨天使用",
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
          <PageTitle icon={Plug} title="服務連接" />
          <PageHeaderActions>
            <Button
              tone="primary"
              leading={<Icon icon={Plus} />}
              onClick={() => add(undefined)}
            >
              連接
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
                    title="尚未連接任何服務"
                    description="連接服務後，Agent 就能協助查閱資料或處理工作。"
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
                                .join("、")}
                              status={
                                needsSignIn(service) && (
                                  <Badge tone="warning">重新登入</Badge>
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
                ? { ...each, used: "剛剛使用", signedOut: false }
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
              id: \`new-\${nextId.current++}\`,
              service: service.id,
              name: now.some((each) => each.service === service.id)
                ? "maya@example.net"
                : "maya@example.com",
              used: "尚未使用",
            },
          ])
        }
      />
    </div>
  );
}`,"sign-in-outcomes":`import {
  BadgeDollarSign,
  CalendarDays,
  ExternalLink,
  FileText,
  FolderOpen,
  type LucideIcon,
  Mail,
  MessagesSquare,
  ReceiptText,
  Signature,
  Ticket,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { Notice } from "./ui/notice";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { DescriptionList } from "./ui/metadata";
import { SegmentedControl } from "./ui/segmented-control";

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

function useServices(): readonly Service[] {
  return [
    {
      id: "calendar",
      name: "行事曆",
      icon: CalendarDays,
      group: "talk",
      host: "calendar.example.com",
      reads: "行程、與會者與會議室",
      changes: "建立、調整及取消行程",
    },
    {
      id: "mail",
      name: "郵件",
      icon: Mail,
      group: "talk",
      host: "mail.example.com",
      reads: "郵件內容與附件",
      changes: "撰寫草稿、寄出及封存郵件",
    },
    {
      id: "chat",
      name: "團隊聊天",
      icon: MessagesSquare,
      group: "talk",
      host: "chat.example.com",
      reads: "你加入的頻道",
      changes: "發送及編輯訊息",
    },
    {
      id: "drive",
      name: "雲端硬碟",
      icon: FolderOpen,
      group: "documents",
      host: "drive.example.com",
      reads: "你有權限開啟的檔案",
      changes: "建立及編輯檔案",
    },
    {
      id: "wiki",
      name: "知識庫",
      icon: FileText,
      group: "documents",
      host: "wiki.example.com",
      reads: "頁面與留言",
      changes: "建立及編輯頁面",
    },
    {
      id: "contracts",
      name: "法務部合約封存檔案庫（所有地區與分部）",
      icon: Signature,
      group: "documents",
      host: "contracts.example.com",
      reads: "已簽署的合約與到期日",
      changes: "無",
    },
    {
      id: "tickets",
      name: "客服單",
      icon: Ticket,
      group: "business",
      host: "tickets.example.com",
      reads: "客服單與回覆紀錄",
      changes: "回覆及結案客服單",
    },
    {
      id: "customers",
      name: "客戶資料",
      icon: BadgeDollarSign,
      group: "business",
      host: "customers.example.com",
      reads: "聯絡人與商機",
      changes: "編輯聯絡人並新增備註",
    },
    {
      id: "invoices",
      name: "請款單",
      icon: ReceiptText,
      group: "business",
      host: "invoices.example.com",
      reads: "請款單與付款紀錄",
      changes: "建立請款單草稿",
    },
  ];
}

type Outcome = "cancelled" | "failed" | "done";

type Stage = "ask" | "waiting" | Outcome;

function Access({ service }: { readonly service: Service }) {
  return (
    <DescriptionList
      items={[
        ["可查看", service.reads],
        ["可變更", service.changes],
        ["變更前", "會先向你確認"],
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
  return (
    <ContentTransition value={stage}>
      {stage === "waiting" ? (
        <Notice title={\`前往 \${service.host} 繼續\`}>
          請在該頁面登入並選擇帳號，完成後會自動回到這裡。
        </Notice>
      ) : stage === "cancelled" ? (
        <Notice title="未連接">已取消登入，未分享任何資料。</Notice>
      ) : stage === "failed" ? (
        <Notice tone="danger" title={\`\${service.name}沒有回應\`}>
          未分享任何資料，請幾分鐘後再試一次。
        </Notice>
      ) : stage === "done" ? (
        <Notice tone="success" title="已連接">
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
  return (
    <>
      <Button tone="ghost" onClick={onBack}>
        {stage === "waiting"
          ? "取消"
          : stage === "done"
            ? "連接其他服務"
            : "返回"}
      </Button>
      {stage === "done" ? (
        <Button tone="primary" onClick={onDone}>
          完成
        </Button>
      ) : (
        <FeedbackButton
          tone="primary"
          feedback={stage === "waiting" ? "working" : "idle"}
          workingLabel="等待登入"
          leading={again ? undefined : <Icon icon={ExternalLink} />}
          onClick={onGo}
        >
          {again ? "重試" : "前往登入"}
        </FeedbackButton>
      )}
    </>
  );
}

export function SignInOutcomes() {
  const services = useServices();
  const [stage, setStage] = useState<Stage>("waiting");
  const calendar = services[0]!;
  return (
    <div style={{ ...column, alignItems: "center", width: 540 }}>
      <SegmentedControl
        label="登入結果"
        widths="own"
        options={[
          { value: "waiting", label: "等待中" },
          { value: "cancelled", label: "已取消" },
          { value: "failed", label: "失敗" },
          { value: "done", label: "已連接" },
        ]}
        value={stage}
        onValueChange={setStage}
      />
      <Card size="large" style={{ width: "100%" }}>
        <strong style={{ fontSize: "var(--text-title)" }}>
          {\`連接\${calendar.name}\`}
        </strong>
        <Access service={calendar} />
        <OutcomeNote
          service={calendar}
          stage={stage}
          account="maya@example.com"
        />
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
}`,"before-the-list":`import { CircleCheckBig, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { Icon } from "./ui/icon";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function BeforeTheList() {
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
        label="狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "empty", label: "空狀態" },
          { value: "failed", label: "失敗" },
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
              title="無法載入服務連接"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  重試
                </Button>
              }
            >
              已連接的服務仍在背景正常運作。
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={CircleCheckBig}
              title="尚未連接任何服務"
              description="連接服務後，Agent 就能協助查閱資料或處理工作。"
              actions={
                <Button tone="primary" leading={<Icon icon={Plus} />}>
                  連接服務
                </Button>
              }
              style={{ height: "100%" }}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};