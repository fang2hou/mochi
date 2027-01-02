var e={texts:{exampleServices:`모든 서비스 연결`,exampleOutcomes:`로그인 결과 유형`,exampleStates:`불러오는 중, 비어 있음, 실패`,title:`서비스 연결`,connectService:`서비스 연결`,connect:e=>`${e} 연결`,talk:`메일 및 회의`,documents:`문서`,business:`고객 및 영업`,search:`서비스 검색`,nothingFound:e=>`“${e}”에 해당하는 서비스가 없습니다`,showAll:`모두 표시`,calendar:`캘린더`,calendarReads:`일정, 참석자, 회의실`,calendarChanges:`일정 생성, 이동 및 취소`,mail:`메일`,mailReads:`메일 본문 및 첨부파일`,mailChanges:`초안 작성, 발송 및 보관`,chat:`팀 채팅`,chatReads:`참여 중인 채널`,chatChanges:`메시지 작성 및 수정`,drive:`클라우드 드라이브`,driveReads:`열람 가능한 파일`,driveChanges:`파일 생성 및 수정`,wiki:`위키`,wikiReads:`페이지 및 댓글`,wikiChanges:`페이지 생성 및 수정`,contracts:`법무팀 계약서 통합 보관소(전 지역 본부)`,contractsReads:`체결된 계약서 및 마감일`,contractsChanges:`없음`,tickets:`고객지원 티켓`,ticketsReads:`티켓 및 답변 내역`,ticketsChanges:`티켓 답변 및 종료`,customers:`고객 정보`,customersReads:`연락처 및 영업 기회`,customersChanges:`연락처 수정 및 메모 추가`,invoices:`청구서`,invoicesReads:`청구서 및 결제 내역`,invoicesChanges:`청구서 초안 작성`,reads:`열람 가능`,changes:`변경 가능`,before:`변경 전`,asksFirst:`항상 먼저 확인`,goSignIn:`로그인 진행`,waiting:`로그인 대기 중`,cancel:`취소`,back:`뒤로`,tryAgain:`다시 시도`,done:`완료`,connectAnother:`추가 연결`,continueAt:e=>`${e}에서 계속`,staysOpen:`새 창에서 로그인하고 계정을 선택하세요. 완료되면 자동으로 돌아옵니다.`,cancelled:`연결되지 않음`,cancelledText:`로그인이 취소되어 어떤 정보도 공유되지 않았습니다.`,failed:e=>`${e}에서 응답이 없습니다`,failedText:`공유된 정보는 없습니다. 몇 분 뒤에 다시 시도해 주세요.`,connected:`연결됨`,me:`maya@example.com`,private:`maya@example.net`,team:`legal-archive@example.com`,usedNow:`방금 사용`,usedToday:`오늘 오전 9:40에 사용`,usedYesterday:`어제 사용`,usedLastWeek:`12월 16일에 사용`,usedNever:`사용 기록 없음`,signedOut:`12월 21일에 로그인 만료`,signIn:`다시 로그인`,disconnect:`연결 해제`,disconnectTitle:e=>`${e} 연결을 해제할까요?`,disconnectText:`“월요일 브리핑”과 “회의실 예약”이 중지됩니다. 서비스의 데이터는 삭제되지 않습니다.`,addAccount:`다른 계정 추가`,none:`아직 연결된 서비스가 없습니다`,noneText:`서비스를 연결하면 에이전트가 필요한 정보를 확인하거나 업무를 준비할 수 있습니다.`,comma:`, `,stage:`로그인 결과`,stageWaiting:`대기 중`,stageCancelled:`취소됨`,stageFailed:`실패`,stageDone:`연결됨`,state:`상태`,stateLoading:`불러오는 중`,stateEmpty:`비어 있음`,stateFailed:`실패`,notLoaded:`연결 목록을 불러오지 못했습니다`,notLoadedText:`기존 연결은 백그라운드에서 계속 작동합니다.`,connectShort:`연결`},code:{services:`import {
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
      name: "캘린더",
      icon: CalendarDays,
      group: "talk",
      host: "calendar.example.com",
      reads: "일정, 참석자, 회의실",
      changes: "일정 생성, 이동 및 취소",
    },
    {
      id: "mail",
      name: "메일",
      icon: Mail,
      group: "talk",
      host: "mail.example.com",
      reads: "메일 본문 및 첨부파일",
      changes: "초안 작성, 발송 및 보관",
    },
    {
      id: "chat",
      name: "팀 채팅",
      icon: MessagesSquare,
      group: "talk",
      host: "chat.example.com",
      reads: "참여 중인 채널",
      changes: "메시지 작성 및 수정",
    },
    {
      id: "drive",
      name: "클라우드 드라이브",
      icon: FolderOpen,
      group: "documents",
      host: "drive.example.com",
      reads: "열람 가능한 파일",
      changes: "파일 생성 및 수정",
    },
    {
      id: "wiki",
      name: "위키",
      icon: FileText,
      group: "documents",
      host: "wiki.example.com",
      reads: "페이지 및 댓글",
      changes: "페이지 생성 및 수정",
    },
    {
      id: "contracts",
      name: "법무팀 계약서 통합 보관소(전 지역 본부)",
      icon: Signature,
      group: "documents",
      host: "contracts.example.com",
      reads: "체결된 계약서 및 마감일",
      changes: "없음",
    },
    {
      id: "tickets",
      name: "고객지원 티켓",
      icon: Ticket,
      group: "business",
      host: "tickets.example.com",
      reads: "티켓 및 답변 내역",
      changes: "티켓 답변 및 종료",
    },
    {
      id: "customers",
      name: "고객 정보",
      icon: BadgeDollarSign,
      group: "business",
      host: "customers.example.com",
      reads: "연락처 및 영업 기회",
      changes: "연락처 수정 및 메모 추가",
    },
    {
      id: "invoices",
      name: "청구서",
      icon: ReceiptText,
      group: "business",
      host: "invoices.example.com",
      reads: "청구서 및 결제 내역",
      changes: "청구서 초안 작성",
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
        ["열람 가능", service.reads],
        ["변경 가능", service.changes],
        ["변경 전", "항상 먼저 확인"],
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
        <Notice title={\`\${service.host}에서 계속\`}>
          새 창에서 로그인하고 계정을 선택하세요. 완료되면 자동으로 돌아옵니다.
        </Notice>
      ) : stage === "cancelled" ? (
        <Notice title="연결되지 않음">
          로그인이 취소되어 어떤 정보도 공유되지 않았습니다.
        </Notice>
      ) : stage === "failed" ? (
        <Notice tone="danger" title={\`\${service.name}에서 응답이 없습니다\`}>
          공유된 정보는 없습니다. 몇 분 뒤에 다시 시도해 주세요.
        </Notice>
      ) : stage === "done" ? (
        <Notice tone="success" title="연결됨">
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
        {stage === "waiting" ? "취소" : stage === "done" ? "추가 연결" : "뒤로"}
      </Button>
      {stage === "done" ? (
        <Button tone="primary" onClick={onDone}>
          완료
        </Button>
      ) : (
        <FeedbackButton
          tone="primary"
          feedback={stage === "waiting" ? "working" : "idle"}
          workingLabel="로그인 대기 중"
          leading={again ? undefined : <Icon icon={ExternalLink} />}
          onClick={onGo}
        >
          {again ? "다시 시도" : "로그인 진행"}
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
    ["talk", "메일 및 회의"],
    ["documents", "문서"],
    ["business", "고객 및 영업"],
  ] as const;
  return (
    <>
      <SearchField
        placeholder="서비스 검색"
        value={word}
        onValueChange={setWord}
      />
      <DialogScroll>
        {found.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title={\`“\${word.trim()}”에 해당하는 서비스가 없습니다\`}
            actions={
              <Button tone="secondary" onClick={() => setWord("")}>
                모두 표시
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
            {picked === undefined ? "서비스 연결" : \`\${picked.name} 연결\`}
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
          {account.signedOut ? "12월 21일에 로그인 만료" : account.used}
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
          다시 로그인
        </FeedbackButton>
      )}
      <Button size="compact" tone="ghost" onClick={onDisconnect}>
        연결 해제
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
            다른 계정 추가
          </Button>
        </DrawerFooter>
      </DrawerContent>
      <ConfirmDialog
        open={asked !== undefined}
        tone="danger"
        icon={Unplug}
        title={\`\${last.name} 연결을 해제할까요?\`}
        body="“월요일 브리핑”과 “회의실 예약”이 중지됩니다. 서비스의 데이터는 삭제되지 않습니다."
        confirmLabel="연결 해제"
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
      used: "어제 사용",
      signedOut: true,
    },
    {
      id: "calendar",
      service: "calendar",
      name: "maya@example.com",
      used: "방금 사용",
    },
    {
      id: "drive",
      service: "drive",
      name: "maya@example.com",
      used: "오늘 오전 9:40에 사용",
    },
    {
      id: "drive-private",
      service: "drive",
      name: "maya@example.net",
      used: "12월 16일에 사용",
    },
    {
      id: "contracts",
      service: "contracts",
      name: "legal-archive@example.com",
      used: "어제 사용",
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
          <PageTitle icon={Plug} title="서비스 연결" />
          <PageHeaderActions>
            <Button
              tone="primary"
              leading={<Icon icon={Plus} />}
              onClick={() => add(undefined)}
            >
              연결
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
                    title="아직 연결된 서비스가 없습니다"
                    description="서비스를 연결하면 에이전트가 필요한 정보를 확인하거나 업무를 준비할 수 있습니다."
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
                                .join(", ")}
                              status={
                                needsSignIn(service) && (
                                  <Badge tone="warning">다시 로그인</Badge>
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
                ? { ...each, used: "방금 사용", signedOut: false }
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
              used: "사용 기록 없음",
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
      name: "캘린더",
      icon: CalendarDays,
      group: "talk",
      host: "calendar.example.com",
      reads: "일정, 참석자, 회의실",
      changes: "일정 생성, 이동 및 취소",
    },
    {
      id: "mail",
      name: "메일",
      icon: Mail,
      group: "talk",
      host: "mail.example.com",
      reads: "메일 본문 및 첨부파일",
      changes: "초안 작성, 발송 및 보관",
    },
    {
      id: "chat",
      name: "팀 채팅",
      icon: MessagesSquare,
      group: "talk",
      host: "chat.example.com",
      reads: "참여 중인 채널",
      changes: "메시지 작성 및 수정",
    },
    {
      id: "drive",
      name: "클라우드 드라이브",
      icon: FolderOpen,
      group: "documents",
      host: "drive.example.com",
      reads: "열람 가능한 파일",
      changes: "파일 생성 및 수정",
    },
    {
      id: "wiki",
      name: "위키",
      icon: FileText,
      group: "documents",
      host: "wiki.example.com",
      reads: "페이지 및 댓글",
      changes: "페이지 생성 및 수정",
    },
    {
      id: "contracts",
      name: "법무팀 계약서 통합 보관소(전 지역 본부)",
      icon: Signature,
      group: "documents",
      host: "contracts.example.com",
      reads: "체결된 계약서 및 마감일",
      changes: "없음",
    },
    {
      id: "tickets",
      name: "고객지원 티켓",
      icon: Ticket,
      group: "business",
      host: "tickets.example.com",
      reads: "티켓 및 답변 내역",
      changes: "티켓 답변 및 종료",
    },
    {
      id: "customers",
      name: "고객 정보",
      icon: BadgeDollarSign,
      group: "business",
      host: "customers.example.com",
      reads: "연락처 및 영업 기회",
      changes: "연락처 수정 및 메모 추가",
    },
    {
      id: "invoices",
      name: "청구서",
      icon: ReceiptText,
      group: "business",
      host: "invoices.example.com",
      reads: "청구서 및 결제 내역",
      changes: "청구서 초안 작성",
    },
  ];
}

type Outcome = "cancelled" | "failed" | "done";

type Stage = "ask" | "waiting" | Outcome;

function Access({ service }: { readonly service: Service }) {
  return (
    <DescriptionList
      items={[
        ["열람 가능", service.reads],
        ["변경 가능", service.changes],
        ["변경 전", "항상 먼저 확인"],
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
        <Notice title={\`\${service.host}에서 계속\`}>
          새 창에서 로그인하고 계정을 선택하세요. 완료되면 자동으로 돌아옵니다.
        </Notice>
      ) : stage === "cancelled" ? (
        <Notice title="연결되지 않음">
          로그인이 취소되어 어떤 정보도 공유되지 않았습니다.
        </Notice>
      ) : stage === "failed" ? (
        <Notice tone="danger" title={\`\${service.name}에서 응답이 없습니다\`}>
          공유된 정보는 없습니다. 몇 분 뒤에 다시 시도해 주세요.
        </Notice>
      ) : stage === "done" ? (
        <Notice tone="success" title="연결됨">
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
        {stage === "waiting" ? "취소" : stage === "done" ? "추가 연결" : "뒤로"}
      </Button>
      {stage === "done" ? (
        <Button tone="primary" onClick={onDone}>
          완료
        </Button>
      ) : (
        <FeedbackButton
          tone="primary"
          feedback={stage === "waiting" ? "working" : "idle"}
          workingLabel="로그인 대기 중"
          leading={again ? undefined : <Icon icon={ExternalLink} />}
          onClick={onGo}
        >
          {again ? "다시 시도" : "로그인 진행"}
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
        label="로그인 결과"
        widths="own"
        options={[
          { value: "waiting", label: "대기 중" },
          { value: "cancelled", label: "취소됨" },
          { value: "failed", label: "실패" },
          { value: "done", label: "연결됨" },
        ]}
        value={stage}
        onValueChange={setStage}
      />
      <Card size="large" style={{ width: "100%" }}>
        <strong style={{ fontSize: "var(--text-title)" }}>
          {\`\${calendar.name} 연결\`}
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
        label="상태"
        options={[
          { value: "loading", label: "불러오는 중" },
          { value: "empty", label: "비어 있음" },
          { value: "failed", label: "실패" },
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
              title="연결 목록을 불러오지 못했습니다"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  다시 시도
                </Button>
              }
            >
              기존 연결은 백그라운드에서 계속 작동합니다.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={CircleCheckBig}
              title="아직 연결된 서비스가 없습니다"
              description="서비스를 연결하면 에이전트가 필요한 정보를 확인하거나 업무를 준비할 수 있습니다."
              actions={
                <Button tone="primary" leading={<Icon icon={Plus} />}>
                  서비스 연결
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