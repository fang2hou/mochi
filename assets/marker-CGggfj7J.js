var e={texts:{basic:`基本用法`,busy:`執行中狀態`,action:`附帶操作按鈕`,notes:`附帶圖示`,notesNote:`用來標示對話串中的事件、時間或段落分隔，與雙方的對話訊息區隔。`,busyNote:`進行中的標記會顯示微光動畫，並向螢幕報讀軟體播報狀態更新。`,read:`已讀取 3 個檔案`,joined:`許雅筑已加入對話`,working:`正在查詢行事曆`,condensing:`正在摘要先前的對話內容`,stopped:`已停止產生回覆`,again:`再試一次`,lines:`分隔線與時間標記`,unread:`以下未讀`,saved:`已儲存`,scene:`用於對話串中`,question:`星期五 14:00 有空的會議室嗎？`,checking:`正在查詢會議室`,checked:`已查詢會議室`,answer:`大會議室已經被訂走了，不過 2 樓會議室 14:00 到 16:00 有空。`,tones:`色調`,moved:`會議已改到週四`,limit:`今天還剩 3 次回覆`,lost:`行事曆連線已中斷`,summed:`已摘要目前的對話`,checkpoint:`檢查點`,name:`依部門拆開表格之前`,returned:`已還原至依部門拆開表格之前`,undo:`復原`,ask1:`幫我把 10 到 12 月的業績整理成一張表。`,answer1:`這是各月份的業績總表。12 月表現最好，比 10 月成長了 14%。`,ask2:`再幫我依部門拆開來看。`,answer2:`已依部門拆列如下，其中業務一部貢獻了超過一半的成長。`,goBack:`還原至檢查點`,goBackNote:`點擊還原會立即回退，不跳出確認對話方塊，並提供復原按鈕。`},code:{basic:`import { FileText } from "lucide-react";
import { Marker } from "./ui/marker";

export function Basic() {
  return <Marker icon={FileText}>已讀取 3 個檔案</Marker>;
}`,"with-icon":`import { UserRound } from "lucide-react";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

export function WithIcon() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)" }}>
      <Marker icon={UserRound}>許雅筑已加入對話</Marker>
      <Marker leading={<Spinner />} role="status">
        正在摘要先前的對話內容
      </Marker>
    </div>
  );
}`,tones:`import { Marker } from "./ui/marker";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Marker tone="neutral">已停止產生回覆</Marker>
      <Marker tone="info">會議已改到週四</Marker>
      <Marker tone="success">已查詢會議室</Marker>
      <Marker tone="warning">今天還剩 3 次回覆</Marker>
      <Marker tone="danger">行事曆連線已中斷</Marker>
      <Marker tone="ai">已摘要目前的對話</Marker>
    </div>
  );
}`,working:`import { Marker } from "./ui/marker";

export function Working() {
  return <Marker working>正在查詢行事曆</Marker>;
}`,"with-action":`import { RotateCw } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";

export function WithAction() {
  return (
    <Marker
      tone="neutral"
      action={
        <Button
          tone="quiet"
          size="tiny"
          leading={<Icon icon={RotateCw} size={14} />}
        >
          再試一次
        </Button>
      }
    >
      已停止產生回覆
    </Marker>
  );
}`,lines:`import { Bookmark } from "lucide-react";
import { DateLabel } from "./ui/date-label";
import { Marker } from "./ui/marker";

export function Lines() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Marker line>以下未讀</Marker>
      <Marker line icon={Bookmark}>
        已儲存
      </Marker>
    </div>
  );
}`,"return-point":`import { Checkpoint } from "./ui/marker";

export function ReturnPoint() {
  return (
    <Checkpoint
      name="依部門拆開表格之前"
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
  );
}`,"in-a-conversation":`import { RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DateLabel } from "./ui/date-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

export function InAConversation() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), 4200);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation style={{ width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>星期五 14:00 有空的會議室嗎？</MessageContent>
      </Message>
      <Marker
        working={checking}
        tone={checking ? undefined : "success"}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={() => {
                setChecking(true);
                setRound(round + 1);
              }}
            >
              再試一次
            </Button>
          )
        }
      >
        {checking ? "正在查詢會議室" : "已查詢會議室"}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>
            大會議室已經被訂走了，不過 2 樓會議室 14:00 到 16:00 有空。
          </MessageContent>
        </Message>
      )}
    </Conversation>
  );
}`,"going-back":`import { useState } from "react";
import { Checkpoint } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { ToastProvider, useToast } from "./ui/toast";

export function GoingBack() {
  return (
    <ToastProvider>
      <Turns />
    </ToastProvider>
  );
}

function Turns() {
  const toast = useToast();
  const [returned, setReturned] = useState(false);
  const goBack = () => {
    setReturned(true);
    const id = toast.add({
      description: "已還原至依部門拆開表格之前",
      actionProps: {
        children: "復原",
        onClick: () => {
          toast.close(id);
          setReturned(false);
        },
      },
    });
  };
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <MessageContent>幫我把 10 到 12 月的業績整理成一張表。</MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>
          這是各月份的業績總表。12 月表現最好，比 10 月成長了 14%。
        </MessageContent>
      </Message>
      <Checkpoint
        name="依部門拆開表格之前"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && (
        <>
          <Message from="user">
            <MessageContent>再幫我依部門拆開來看。</MessageContent>
          </Message>
          <Message from="agent">
            <MessageContent>
              已依部門拆列如下，其中業務一部貢獻了超過一半的成長。
            </MessageContent>
          </Message>
        </>
      )}
    </Conversation>
  );
}`}};export{e as default};