var e={texts:{exampleWorking:`업무 도중에 연결하기`,exampleChoice:`이 대화에만 적용`,chatTitle:`지훈 님과의 회의`,again:`다시 시작`,write:`메시지 입력`,question:`이번 주에 지훈 님과 1시간 만날 수 있는 시간을 찾아 회의실을 예약해 주세요.`,needs:`두 분이 모두 비어 있는 시간을 확인하려면 캘린더 연결이 필요합니다.`,reads:`열람 가능`,readsValue:`일정, 참석자, 회의실`,changes:`변경 가능`,changesValue:`확인 후 일정 생성`,duration:`적용 기간`,durationValue:`연결을 해제할 때까지`,connect:`연결`,notNow:`지금 안 함`,agreed:`동의함`,declined:`연결되지 않음`,without:`알겠습니다. 편하신 시간대를 두세 개 알려주시면 지훈 님께 메시지를 보내겠습니다.`,waiting:`로그인을 기다리는 중`,cancel:`취소`,cancelled:`로그인이 취소됨`,tryAgain:`다시 시도`,connectedAs:e=>`${e} 계정으로 캘린더 연결됨`,stepDays:`두 사람의 일정 비교`,stepRoom:`비어 있는 회의실 찾기`,answer:`목요일 오후 2:00부터 3:00까지 두 분 모두 비어 있고, 소나무 회의실도 사용할 수 있어요. 초대장을 보낼까요?`,choose:`서비스 및 스킬`,chooseCount:e=>`서비스 및 스킬, ${e}개 켜짐`,services:`서비스`,skills:`스킬`,calendar:`캘린더`,mail:`메일`,drive:`클라우드 드라이브`,report:`주간 보고서`,minutes:`회의록`,connectMore:`서비스 연결`},code:{"connect-while-working":`import { CalendarDays, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { AgentStepList, type AgentStepState } from "./ui/agent-steps";
import { Approval, type Decision } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

type Stage =
  | "asks"
  | "refused"
  | "signingIn"
  | "cancelled"
  | "connected"
  | "looking"
  | "answered";

const next: Readonly<Partial<Record<Stage, readonly [Stage, number]>>> = {
  signingIn: ["connected", 2600],
  connected: ["looking", 900],
  looking: ["answered", 2000],
};

const chatFrame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100dvh",
} as const;

export function ConnectWhileWorking() {
  const [stage, setStage] = useState<Stage>("asks");
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  useEffect(() => {
    const following = next[stage];
    if (following === undefined) return undefined;
    const [then, after] = following;
    const timer = window.setTimeout(() => setStage(then), after);
    return () => window.clearTimeout(timer);
  }, [stage]);
  const isConnected = ["connected", "looking", "answered"].includes(stage);
  const looks: AgentStepState =
    stage === "looking" ? "running" : stage === "answered" ? "done" : "waiting";
  return (
    <div style={chatFrame}>
      <PageHeader>
        <PageTitle title="지훈 님과의 회의" />
        <PageHeaderActions>
          <IconButton
            label="다시 시작"
            tooltipAlign="end"
            onClick={() => {
              setStage("asks");
              setDecision(undefined);
              setRound(round + 1);
            }}
          >
            <Icon icon={RotateCw} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
      <ChatThread
        key={round}
        streaming={stage === "looking"}
        footer={<Composer onSend={() => undefined} placeholder="메시지 입력" />}
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              이번 주에 지훈 님과 1시간 만날 수 있는 시간을 찾아 회의실을 예약해
              주세요.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="request">
          <Approval
            request="두 분이 모두 비어 있는 시간을 확인하려면 캘린더 연결이 필요합니다."
            facts={[
              ["열람 가능", "일정, 참석자, 회의실"],
              ["변경 가능", "확인 후 일정 생성"],
              ["적용 기간", "연결을 해제할 때까지"],
            ]}
            hideReply
            allowLabel="연결"
            refuseLabel="지금 안 함"
            allowedText="동의함"
            refusedText="연결되지 않음"
            decision={decision}
            onDecide={(answer) => {
              setDecision(answer);
              setStage(answer === "refused" ? "refused" : "signingIn");
            }}
          />
        </ChatThreadItem>
        {stage === "refused" && (
          <ChatThreadItem message="without">
            <Message from="agent">
              <MessageContent>
                알겠습니다. 편하신 시간대를 두세 개 알려주시면 지훈 님께
                메시지를 보내겠습니다.
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
        {decision === "allowed" && (
          <ChatThreadItem message="sign-in">
            {isConnected ? (
              <Marker tone="success">
                maya@example.com 계정으로 캘린더 연결됨
              </Marker>
            ) : stage === "cancelled" ? (
              <Marker
                tone="neutral"
                action={
                  <Button
                    tone="secondary"
                    size="compact"
                    onClick={() => setStage("signingIn")}
                  >
                    다시 시도
                  </Button>
                }
              >
                로그인이 취소됨
              </Marker>
            ) : (
              <Marker
                working
                icon={CalendarDays}
                action={
                  <Button
                    tone="quiet"
                    size="compact"
                    onClick={() => setStage("cancelled")}
                  >
                    취소
                  </Button>
                }
              >
                로그인을 기다리는 중
              </Marker>
            )}
          </ChatThreadItem>
        )}
        {(stage === "looking" || stage === "answered") && (
          <ChatThreadItem message="work">
            <AgentStepList
              steps={[
                { id: "days", state: looks, text: "두 사람의 일정 비교" },
                {
                  id: "room",
                  state: stage === "answered" ? "done" : "waiting",
                  text: "비어 있는 회의실 찾기",
                },
              ]}
            />
          </ChatThreadItem>
        )}
        {stage === "answered" && (
          <ChatThreadItem message="answer">
            <Message from="agent">
              <MessageContent>
                목요일 오후 2:00부터 3:00까지 두 분 모두 비어 있고, 소나무
                회의실도 사용할 수 있어요. 초대장을 보낼까요?
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
      </ChatThread>
    </div>
  );
}`,"for-this-conversation":`import {
  Blocks,
  CalendarDays,
  FileChartColumn,
  FolderOpen,
  Mail,
  NotebookPen,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuGroupLabel,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";

export function ForThisConversation() {
  const [calendar, setCalendar] = useState(true);
  const [mail, setMail] = useState(false);
  const [drive, setDrive] = useState(true);
  const [report, setReport] = useState(true);
  const [minutes, setMinutes] = useState(false);
  const count = [calendar, mail, drive, report, minutes].filter(Boolean).length;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        height: 440,
      }}
    >
      <Composer
        onSend={() => undefined}
        placeholder="메시지 입력"
        tools={
          <Menu>
            <MenuTrigger
              render={
                <Button
                  tone="quiet"
                  size="small"
                  leading={<Icon icon={Blocks} />}
                  aria-label={\`서비스 및 스킬, \${String(count)}개 켜짐\`}
                />
              }
            >
              <span className="ui-tabular">{count}</span>
            </MenuTrigger>
            <MenuContent align="start" side="top" label="서비스 및 스킬">
              <MenuGroup>
                <MenuGroupLabel>서비스</MenuGroupLabel>
                <MenuCheckboxItem
                  checked={calendar}
                  onCheckedChange={setCalendar}
                >
                  <Icon icon={CalendarDays} />
                  캘린더
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={mail} onCheckedChange={setMail}>
                  <Icon icon={Mail} />
                  메일
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={drive} onCheckedChange={setDrive}>
                  <Icon icon={FolderOpen} />
                  클라우드 드라이브
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>스킬</MenuGroupLabel>
                <MenuCheckboxItem checked={report} onCheckedChange={setReport}>
                  <Icon icon={FileChartColumn} />
                  주간 보고서
                </MenuCheckboxItem>
                <MenuCheckboxItem
                  checked={minutes}
                  onCheckedChange={setMinutes}
                >
                  <Icon icon={NotebookPen} />
                  회의록
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuItem>
                <Icon icon={Plus} />
                서비스 연결
              </MenuItem>
            </MenuContent>
          </Menu>
        }
      />
    </div>
  );
}`}};export{e as default};