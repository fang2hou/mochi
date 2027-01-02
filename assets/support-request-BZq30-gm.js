var e={texts:{justNow:`방금`,exampleRequest:`고객 문의 답변하기`,exampleStates:`불러오는 중, 전송 실패, 해결 완료`,subject:`청구서 주소 변경 요청`,status:`상태`,waitingUs:`답변 대기`,waitingCustomer:`고객 확인 대기`,solved:`해결 완료`,assignee:`담당자`,nobody:`미배정`,elena:`박서연`,ben:`김도윤`,mia:`최지우`,ask:`안녕하세요. 12월 청구서에 이전 주소가 그대로 적혀 있습니다. 지난 11월에 사무실을 이전했는데, 세무 처리를 위해 금요일까지 수정된 청구서가 필요합니다.`,askFile:`청구서_2026-118.pdf`,took:`님이 이 문의를 맡았습니다`,note:`지우 님, 청구서가 발송된 지 이틀 뒤인 12월 3일에 주소가 변경되었네요. 수정된 청구서를 발행해 주실 수 있을까요?`,note2:`발행했습니다. 금액은 그대로이고 주소만 새 주소로 반영했습니다.`,noteFile:`청구서_2026-118_수정본.pdf`,teamOnly:`내부 전용`,replyMode:`답변`,noteMode:`내부 메모`,kind:`작성 유형`,replyHint:e=>`${e} 님에게 답변 작성`,noteHint:`팀원에게만 보이는 메모입니다`,send:`보내기`,addNote:`메모 추가`,attach:`파일 첨부`,saved:`자주 쓰는 답변`,saved1:`수정 청구서 전달`,saved1Text:`알려 주셔서 감사합니다. 새 주소가 반영된 수정 청구서를 첨부해 드립니다. 청구 금액은 변동이 없습니다.`,saved2:`확인 중 안내`,saved2Text:`문의해 주셔서 감사합니다. 현재 내용을 확인하고 있으며 오늘 안에 다시 안내해 드리겠습니다.`,saved3:`추가 문의 확인`,saved3Text:`문제가 잘 해결되었나요? 추가로 필요한 내용이 있으면 이 메시지에 바로 답장해 주세요.`,setStatus:e=>`님이 상태를 ‘${e}’로 변경했습니다`,gaveTo:e=>`님이 ${e} 님에게 배정했습니다`,tookOff:`님이 담당자 배정을 해제했습니다`,customer:`고객`,company:`회사`,companyValue:`박앤윤 디자인 스튜디오`,plan:`요금제`,planValue:`팀 요금제, 12명`,since:`가입 시기`,sinceValue:`2023년 3월`,mail:`이메일`,mailValue:`seoyeon@example.com`,earlier:`이전 문의`,earlier1:`두 번째 관리자 추가`,earlier1Text:`10월 8일 해결 완료. 김도윤 님이 팀 설정에서 권한을 변경했습니다.`,earlier2:`2025년 내역 내보내기`,earlier2Text:`1월 14일 해결 완료. 최지우 님이 모든 청구서를 파일 하나로 묶어 전달했습니다.`,state:`상태`,stateLoading:`불러오는 중`,stateFailed:`전송 실패`,stateSolved:`해결 완료`,reply:`새 주소가 반영된 수정 청구서를 첨부해 드립니다. 청구 금액은 변동이 없습니다.`,notSent:`답변이 전송되지 않았습니다`,notSentText:`다시 온라인 상태가 될 때까지 작성한 내용이 여기에 보관됩니다.`,tryAgain:`다시 시도`,solvedBy:`님이 해결 완료로 표시했습니다`,thanks:`완벽하네요, 감사합니다. 빠르게 처리해 주셔서 큰 도움이 되었습니다.`,reopen:`다시 열기`,sentNow:`전송됨`},code:{request:`import {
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
  const { kind, by, face, at = "방금", text, files = [] } = entry;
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
        <Badge leading={<Icon icon={Lock} size={12} />}>내부 전용</Badge>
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
      "수정 청구서 전달",
      "알려 주셔서 감사합니다. 새 주소가 반영된 수정 청구서를 첨부해 드립니다. 청구 금액은 변동이 없습니다.",
    ],
    [
      "확인 중 안내",
      "문의해 주셔서 감사합니다. 현재 내용을 확인하고 있으며 오늘 안에 다시 안내해 드리겠습니다.",
    ],
    [
      "추가 문의 확인",
      "문제가 잘 해결되었나요? 추가로 필요한 내용이 있으면 이 메시지에 바로 답장해 주세요.",
    ],
  ] as const;
  const hint =
    kind === "said"
      ? \`\${"박서연"} 님에게 답변 작성\`
      : "팀원에게만 보이는 메모입니다";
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
          label="작성 유형"
          size="compact"
          widths="own"
          options={[
            { value: "said", label: "답변" },
            { value: "note", label: "내부 메모", icon: Lock },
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
            자주 쓰는 답변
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
              label="파일 첨부"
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
              {kind === "said" ? "보내기" : "메모 추가"}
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
          <CardTitle>고객</CardTitle>
        </CardHeader>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-5)",
          }}
        >
          <Avatar name="박서연" face="yuzu" size="small" aria-hidden />
          <strong>박서연</strong>
        </div>
        <DescriptionList
          layout="stacked"
          items={[
            ["회사", "박앤윤 디자인 스튜디오"],
            ["요금제", "팀 요금제, 12명"],
            ["가입 시기", "2023년 3월"],
            ["이메일", "seoyeon@example.com"],
          ]}
        />
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>이전 문의</CardTitle>
        </CardHeader>
        <Accordion variant="lines">
          <AccordionItem value="admin">
            <AccordionTrigger>두 번째 관리자 추가</AccordionTrigger>
            <AccordionPanel>
              10월 8일 해결 완료. 김도윤 님이 팀 설정에서 권한을 변경했습니다.
            </AccordionPanel>
          </AccordionItem>
          <AccordionItem value="export">
            <AccordionTrigger>2025년 내역 내보내기</AccordionTrigger>
            <AccordionPanel>
              1월 14일 해결 완료. 최지우 님이 모든 청구서를 파일 하나로 묶어
              전달했습니다.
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
      by: "박서연",
      face: "yuzu",
      at: new Date(2026, 11, 17, 8, 52).getTime(),
      text: "안녕하세요. 12월 청구서에 이전 주소가 그대로 적혀 있습니다. 지난 11월에 사무실을 이전했는데, 세무 처리를 위해 금요일까지 수정된 청구서가 필요합니다.",
      files: ["청구서_2026-118.pdf"],
    },
    {
      id: "took",
      kind: "owner",
      by: "김도윤",
      face: "mugwort",
      at: new Date(2026, 11, 17, 9, 4).getTime(),
      text: "님이 이 문의를 맡았습니다",
    },
    {
      id: "note",
      kind: "note",
      by: "김도윤",
      face: "mugwort",
      at: new Date(2026, 11, 17, 9, 6).getTime(),
      text: "지우 님, 청구서가 발송된 지 이틀 뒤인 12월 3일에 주소가 변경되었네요. 수정된 청구서를 발행해 주실 수 있을까요?",
    },
    {
      id: "note2",
      kind: "note",
      by: "최지우",
      face: "strawberry",
      at: new Date(2026, 11, 17, 9, 31).getTime(),
      text: "발행했습니다. 금액은 그대로이고 주소만 새 주소로 반영했습니다.",
      files: ["청구서_2026-118_수정본.pdf"],
    },
  ]);

  const add = (...added: readonly Omit<Entry, "id" | "by" | "face" | "at">[]) =>
    setEntries((now) => [
      ...now,
      ...added.map((entry) => ({
        ...entry,
        id: \`new-\${nextId.current++}\`,
        by: "김도윤",
        face: "mugwort" as const,
      })),
    ]);
  const statuses = {
    waitingUs: "답변 대기",
    waitingCustomer: "고객 확인 대기",
    solved: "해결 완료",
  };
  const statusEntry = (next: Status) => ({
    kind: "status" as const,
    text: \`님이 상태를 ‘\${statuses[next]}’로 변경했습니다\`,
  });
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle title="청구서 주소 변경 요청" />
          <PageHeaderActions style={isPhone ? { flex: "1 1 100%" } : undefined}>
            <Select
              label="상태"
              value={status}
              options={[
                {
                  value: "waitingUs",
                  icon: CircleDot,
                  label: "답변 대기",
                },
                {
                  value: "waitingCustomer",
                  icon: Clock,
                  label: "고객 확인 대기",
                },
                { value: "solved", icon: CircleCheckBig, label: "해결 완료" },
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
              label="담당자"
              value={owner}
              options={[
                { value: "ben", label: "김도윤" },
                { value: "mia", label: "최지우" },
                { value: "nobody", label: "미배정" },
              ]}
              onValueChange={(next) => {
                if (next === owner) return;
                setOwner(next);
                add({
                  kind: "owner",
                  text:
                    next === "ben"
                      ? "님이 이 문의를 맡았습니다"
                      : next === "mia"
                        ? \`님이 \${"최지우"} 님에게 배정했습니다\`
                        : "님이 담당자 배정을 해제했습니다",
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
        label="상태"
        options={[
          { value: "loading", label: "불러오는 중" },
          { value: "failed", label: "전송 실패" },
          { value: "solved", label: "해결 완료" },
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
              by="박서연"
              face="yuzu"
              at={new Date(2026, 11, 17, 8, 52).getTime()}
            >
              안녕하세요. 12월 청구서에 이전 주소가 그대로 적혀 있습니다. 지난
              11월에 사무실을 이전했는데, 세무 처리를 위해 금요일까지 수정된
              청구서가 필요합니다.
            </TimelineItem>
            <TimelineItem
              by="김도윤"
              face="mugwort"
              at={new Date(2026, 11, 17, 9, 40).getTime()}
              trailing={
                state === "sent" && <Badge tone="success">전송됨</Badge>
              }
            >
              새 주소가 반영된 수정 청구서를 첨부해 드립니다. 청구 금액은 변동이
              없습니다.
              {(state === "failed" || state === "sending") && (
                <ErrorBanner
                  title="답변이 전송되지 않았습니다"
                  style={{ marginTop: "var(--space-5)" }}
                  actions={
                    <FeedbackButton
                      tone="danger"
                      size="compact"
                      feedback={state === "sending" ? "working" : "idle"}
                      onClick={() => setState("sending")}
                    >
                      다시 시도
                    </FeedbackButton>
                  }
                >
                  다시 온라인 상태가 될 때까지 작성한 내용이 여기에 보관됩니다.
                </ErrorBanner>
              )}
            </TimelineItem>
            {state === "solved" && (
              <>
                <TimelineItem
                  by="박서연"
                  face="yuzu"
                  at={new Date(2026, 11, 17, 10, 12).getTime()}
                >
                  완벽하네요, 감사합니다. 빠르게 처리해 주셔서 큰 도움이
                  되었습니다.
                </TimelineItem>
                <TimelineItem
                  tone="success"
                  by="박서연"
                  face="yuzu"
                  title="님이 해결 완료로 표시했습니다"
                  at={new Date(2026, 11, 17, 10, 13).getTime()}
                  actions={
                    <Button
                      tone="secondary"
                      size="compact"
                      onClick={() => setState("sent")}
                    >
                      다시 열기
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