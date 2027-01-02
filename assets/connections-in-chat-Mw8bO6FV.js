var e={texts:{exampleWorking:`在工作途中連接`,exampleChoice:`僅限此次對話`,chatTitle:`與冠宇的會議`,again:`重新開始`,write:`輸入訊息`,question:`幫我找這週和冠宇都有空的一小時，並預約會議室。`,needs:`為了確認你們雙方的空檔，我需要連接你的行事曆。`,reads:`可查看`,readsValue:`行程、與會者與會議室`,changes:`可變更`,changesValue:`經你確認後建立行程`,duration:`有效期間`,durationValue:`直到你中斷連接`,connect:`連接`,notNow:`暫不連接`,agreed:`已同意`,declined:`未連接`,without:`沒問題。請告訴我兩三個你方便的時段，我再傳訊息給冠宇。`,waiting:`正在等待你完成登入`,cancel:`取消`,cancelled:`已取消登入`,tryAgain:`重試`,connectedAs:e=>`已使用 ${e} 連接行事曆`,stepDays:`比對雙方行事曆`,stepRoom:`尋找空閒的會議室`,answer:`週四14:00至15:00你們都有空，松柏會議室也可以使用。要我寄出邀請嗎？`,choose:`服務與技能`,chooseCount:e=>`服務與技能，已啟用${e}項`,services:`服務`,skills:`技能`,calendar:`行事曆`,mail:`郵件`,drive:`雲端硬碟`,report:`每週報告`,minutes:`會議紀錄`,connectMore:`連接新服務`},code:{"connect-while-working":`import { CalendarDays, RotateCw } from "lucide-react";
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
        <PageTitle title="與冠宇的會議" />
        <PageHeaderActions>
          <IconButton
            label="重新開始"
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
        footer={<Composer onSend={() => undefined} placeholder="輸入訊息" />}
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              幫我找這週和冠宇都有空的一小時，並預約會議室。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="request">
          <Approval
            request="為了確認你們雙方的空檔，我需要連接你的行事曆。"
            facts={[
              ["可查看", "行程、與會者與會議室"],
              ["可變更", "經你確認後建立行程"],
              ["有效期間", "直到你中斷連接"],
            ]}
            hideReply
            allowLabel="連接"
            refuseLabel="暫不連接"
            allowedText="已同意"
            refusedText="未連接"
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
                沒問題。請告訴我兩三個你方便的時段，我再傳訊息給冠宇。
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
        {decision === "allowed" && (
          <ChatThreadItem message="sign-in">
            {isConnected ? (
              <Marker tone="success">已使用 maya@example.com 連接行事曆</Marker>
            ) : stage === "cancelled" ? (
              <Marker
                tone="neutral"
                action={
                  <Button
                    tone="secondary"
                    size="compact"
                    onClick={() => setStage("signingIn")}
                  >
                    重試
                  </Button>
                }
              >
                已取消登入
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
                    取消
                  </Button>
                }
              >
                正在等待你完成登入
              </Marker>
            )}
          </ChatThreadItem>
        )}
        {(stage === "looking" || stage === "answered") && (
          <ChatThreadItem message="work">
            <AgentStepList
              steps={[
                { id: "days", state: looks, text: "比對雙方行事曆" },
                {
                  id: "room",
                  state: stage === "answered" ? "done" : "waiting",
                  text: "尋找空閒的會議室",
                },
              ]}
            />
          </ChatThreadItem>
        )}
        {stage === "answered" && (
          <ChatThreadItem message="answer">
            <Message from="agent">
              <MessageContent>
                週四14:00至15:00你們都有空，松柏會議室也可以使用。要我寄出邀請嗎？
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
        placeholder="輸入訊息"
        tools={
          <Menu>
            <MenuTrigger
              render={
                <Button
                  tone="quiet"
                  size="small"
                  leading={<Icon icon={Blocks} />}
                  aria-label={\`服務與技能，已啟用\${String(count)}項\`}
                />
              }
            >
              <span className="ui-tabular">{count}</span>
            </MenuTrigger>
            <MenuContent align="start" side="top" label="服務與技能">
              <MenuGroup>
                <MenuGroupLabel>服務</MenuGroupLabel>
                <MenuCheckboxItem
                  checked={calendar}
                  onCheckedChange={setCalendar}
                >
                  <Icon icon={CalendarDays} />
                  行事曆
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={mail} onCheckedChange={setMail}>
                  <Icon icon={Mail} />
                  郵件
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={drive} onCheckedChange={setDrive}>
                  <Icon icon={FolderOpen} />
                  雲端硬碟
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>技能</MenuGroupLabel>
                <MenuCheckboxItem checked={report} onCheckedChange={setReport}>
                  <Icon icon={FileChartColumn} />
                  每週報告
                </MenuCheckboxItem>
                <MenuCheckboxItem
                  checked={minutes}
                  onCheckedChange={setMinutes}
                >
                  <Icon icon={NotebookPen} />
                  會議紀錄
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuItem>
                <Icon icon={Plus} />
                連接新服務
              </MenuItem>
            </MenuContent>
          </Menu>
        }
      />
    </div>
  );
}`}};export{e as default};