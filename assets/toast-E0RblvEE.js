var e={texts:{basic:`基本用法`,promise:`搭配 Promise`,summarise:`產生摘要`,stack:`不搭配 Provider`,stackNote:`ToastStack 可獨立運作，若外層已有 Provider 則會自動併入同一個佇列。`,imperativeNote:`滑鼠移入時倒數會暫停，向右或向下滑動即可關閉。`,declarative:`受控顯示`,declarativeNote:`受控的 Toast 只要仍在畫面上繪製就會持續顯示，適合用來提示尚未解除的錯誤。`,copied:`已複製連結`,oneLine:`單行通知`,sharedTitle:`已分享會議記錄`,sharedText:`已寄信通知 6 位出席者，可至會議設定調整存取權限。`,withTitle:`含標題與說明`,several:`多則堆疊`,added:e=>`已新增 ${e} 項待辦事項`,success:`成功狀態`,failure:`錯誤狀態`,saved:`已儲存變更`,notSaved:`無法儲存`,offline:`目前處於離線狀態，請檢查網路連線。`,action:`附帶操作按鈕`,removed:`已刪除「Q2 招募計畫」`,undo:`復原`,restored:`已還原`,withUndo:`刪除並提供復原`,writing:`正在整理摘要…`,written:`摘要已完成`,notWritten:`無法產生摘要`,clear:`清除錯誤`,raise:`觸發錯誤`,retry:`再試一次`,listFailed:`無法更新待辦清單`,recordingError:`錄音發生錯誤`,micFailed:`無法開始錄音，請檢查麥克風權限設定。`},code:{basic:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function CopyLink() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: "已複製連結" })}
    >
      單行通知
    </Button>
  );
}

export function Basic() {
  return (
    <ToastProvider>
      <CopyLink />
    </ToastProvider>
  );
}`,"with-title":`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function ShareMinutes() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          title: "已分享會議記錄",
          description: "已寄信通知 6 位出席者，可至會議設定調整存取權限。",
        })
      }
    >
      含標題與說明
    </Button>
  );
}

export function WithTitle() {
  return (
    <ToastProvider>
      <ShareMinutes />
    </ToastProvider>
  );
}`,several:`import { useState } from "react";
import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function AddFollowUp() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({ description: \`已新增 \${count} 項待辦事項\` });
        setCount(count + 1);
      }}
    >
      多則堆疊
    </Button>
  );
}

export function Several() {
  return (
    <ToastProvider>
      <AddFollowUp />
    </ToastProvider>
  );
}`,success:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function SaveChanges() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ type: "success", description: "已儲存變更" })}
    >
      成功狀態
    </Button>
  );
}

export function Success() {
  return (
    <ToastProvider>
      <SaveChanges />
    </ToastProvider>
  );
}`,failure:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function FailToSave() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          type: "danger",
          priority: "high",
          timeout: 0,
          title: "無法儲存",
          description: "目前處於離線狀態，請檢查網路連線。",
        })
      }
    >
      錯誤狀態
    </Button>
  );
}

export function Failure() {
  return (
    <ToastProvider>
      <FailToSave />
    </ToastProvider>
  );
}`,undo:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function DeleteTopic() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const id = toast.add({
          description: "已刪除「Q2 招募計畫」",
          actionProps: {
            children: "復原",
            onClick: () => {
              toast.close(id);
              toast.add({ type: "success", description: "已還原" });
            },
          },
        });
      }}
    >
      刪除並提供復原
    </Button>
  );
}

export function Undo() {
  return (
    <ToastProvider>
      <DeleteTopic />
    </ToastProvider>
  );
}`,waiting:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function Summarise() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const work = new Promise((done) => window.setTimeout(done, 1800));
        void toast.promise(work, {
          loading: "正在整理摘要…",
          success: "摘要已完成",
          error: "無法產生摘要",
        });
      }}
    >
      產生摘要
    </Button>
  );
}

export function Waiting() {
  return (
    <ToastProvider>
      <Summarise />
    </ToastProvider>
  );
}`,"while-true":`import { RotateCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { TextMorph } from "./ui/text-morph";
import { Toast, ToastProvider } from "./ui/toast";

export function WhileTrue() {
  const [failed, setFailed] = useState(false);
  return (
    <ToastProvider>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        <TextMorph
          text={failed ? "清除錯誤" : "觸發錯誤"}
          variants={["清除錯誤", "觸發錯誤"]}
          align="center"
        />
      </Button>
      {failed && (
        <Toast
          urgent
          tone="danger"
          action={
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={RotateCw} />}
              onClick={() => setFailed(false)}
            >
              再試一次
            </Button>
          }
          onClose={() => setFailed(false)}
        >
          無法更新待辦清單
        </Toast>
      )}
    </ToastProvider>
  );
}`,"without-provider":`import { useState } from "react";
import { Button } from "./ui/button";
import { Toast, ToastStack } from "./ui/toast";

export function WithoutProvider() {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        錄音發生錯誤
      </Button>
      {failed && (
        <ToastStack>
          <Toast urgent onClose={() => setFailed(false)}>
            無法開始錄音，請檢查麥克風權限設定。
          </Toast>
        </ToastStack>
      )}
    </>
  );
}`}};export{e as default};