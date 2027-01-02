import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$l as t,Bl as n,Ji as r,Wd as i,Yi as a,b as o,fd as s,lu as c,x as l,zr as u}from"./index-CM4ERr-A.js";import{i as d,n as f,r as p,t as m}from"./toast-D4xY67Sq.js";var h=e(i(),1),g=c(),_={title:{ja:`トースト`,zh:`Toast`,en:`Toast`},group:`status`},v=a({ja:{basic:`基本`,promise:`非同期処理の通知`,summarise:`要約を作成`,stack:`Provider なしで使う`,stackNote:`ToastStack は単体でも使え、外側に ToastProvider があるときは同じ通知枠にまとまります。`,imperativeNote:`ホバーしている間は自動で閉じません。右または下へのスワイプで閉じられます。`,declarative:`コンポーネントとして表示`,declarativeNote:`マウントされている間ずっと表示されるため、解消するまで残したいエラー通知に向いています。`,copied:`リンクをコピーしました`,oneLine:`メッセージのみ`,sharedTitle:`議事録を共有しました`,sharedText:`参加者6名にメールで通知しました。共有範囲は会議の設定からいつでも変更できます。`,withTitle:`タイトルと説明文`,several:`複数の通知`,added:e=>`タスクを${e}件追加しました`,success:`成功`,failure:`失敗`,saved:`変更を保存しました`,notSaved:`保存できませんでした`,offline:`通信が切れています。接続を確認してください。`,action:`アクション付き`,removed:`議題「来期の採用計画」を削除しました`,undo:`元に戻す`,restored:`元に戻しました`,withUndo:`議題を削除`,writing:`要約を作成しています…`,written:`要約を作成しました`,notWritten:`要約を作成できませんでした`,clear:`エラーを解消する`,raise:`エラーを表示`,retry:`再試行`,listFailed:`チェックリストを更新できませんでした`,recordingError:`録音のエラー`,micFailed:`録音を開始できませんでした。マイクの権限を確認してください。`},zh:{basic:`基本用法`,promise:`跟踪异步操作`,summarise:`生成摘要`,stack:`单独使用 ToastStack`,stackNote:`ToastStack 可以不包裹 Provider 单独渲染；如果外层有 Provider，会自动合并到同一队列。`,imperativeNote:`鼠标悬停时暂停倒计时，向右或向下滑动可关闭。`,declarative:`声明式用法`,declarativeNote:`组件渲染期间会一直显示，适合需要持续提醒的错误。`,copied:`已复制链接`,oneLine:`单行提示`,sharedTitle:`已分享会议纪要`,sharedText:`已用邮件通知 6 位参会人。分享范围可随时在会议设置里更改。`,withTitle:`带标题和说明`,several:`连续触发多条`,added:e=>`已添加 ${e} 条待办`,success:`成功`,failure:`失败`,saved:`更改已保存`,notSaved:`保存失败`,offline:`网络已断开，请检查连接。`,action:`带操作按钮`,removed:`已删除议题“下一季度招聘计划”`,undo:`撤销`,restored:`已恢复`,withUndo:`带撤销按钮`,writing:`正在生成摘要…`,written:`摘要已生成`,notWritten:`生成摘要失败`,clear:`清除错误`,raise:`触发错误`,retry:`重试`,listFailed:`清单更新失败`,recordingError:`录音出错`,micFailed:`无法开始录音，请检查麦克风权限。`},en:{basic:`Basic`,promise:`Promise`,summarise:`Summarize`,stack:`Without a provider`,stackNote:`ToastStack can run standalone or join an enclosing provider’s stack.`,imperativeNote:`Timers pause on hover, and users can swipe right or down to dismiss.`,declarative:`Controlled`,declarativeNote:`Controlled toasts stay on screen while rendered, which works well for persistent errors.`,copied:`Link copied`,oneLine:`One line`,sharedTitle:`Notes shared`,sharedText:`Six attendees were notified by email. Manage access in meeting settings.`,withTitle:`With title`,several:`Multiple toasts`,added:e=>`${e} follow-ups added`,success:`Success`,failure:`Error`,saved:`Changes saved`,notSaved:`Could not save`,offline:`You are offline. Check your connection.`,action:`With action`,removed:`Deleted “Q2 hiring plan”`,undo:`Undo`,restored:`Restored`,withUndo:`Delete with undo`,writing:`Writing summary…`,written:`Summary ready`,notWritten:`Couldn’t write summary`,clear:`Clear error`,raise:`Trigger error`,retry:`Try again`,listFailed:`Couldn’t update the checklist`,recordingError:`Recording error`,micFailed:`Couldn’t start recording. Check microphone permissions.`}},`toast.texts`);function y(){let e=r(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>n.add({description:e.copied}),children:e.oneLine})}function b(){return(0,g.jsx)(f,{children:(0,g.jsx)(y,{})})}function x(){let e=r(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>n.add({title:e.sharedTitle,description:e.sharedText}),children:e.withTitle})}function S(){return(0,g.jsx)(f,{children:(0,g.jsx)(x,{})})}function C(){let e=r(v),n=d(),[i,a]=(0,h.useState)(1);return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>{n.add({description:e.added(i)}),a(i+1)},children:e.several})}function w(){return(0,g.jsx)(f,{children:(0,g.jsx)(C,{})})}function T(){let e=r(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>n.add({type:`success`,description:e.saved}),children:e.success})}function E(){return(0,g.jsx)(f,{children:(0,g.jsx)(T,{})})}function D(){let e=r(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>n.add({type:`danger`,priority:`high`,timeout:0,title:e.notSaved,description:e.offline}),children:e.failure})}function O(){return(0,g.jsx)(f,{children:(0,g.jsx)(D,{})})}function k(){let e=r(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>{let t=n.add({description:e.removed,actionProps:{children:e.undo,onClick:()=>{n.close(t),n.add({type:`success`,description:e.restored})}}})},children:e.withUndo})}function A(){return(0,g.jsx)(f,{children:(0,g.jsx)(k,{})})}function j(){let e=r(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>{let t=new Promise(e=>window.setTimeout(e,1800));n.promise(t,{loading:e.writing,success:e.written,error:e.notWritten})},children:e.summarise})}function M(){return(0,g.jsx)(f,{children:(0,g.jsx)(j,{})})}function N(){let e=r(v),[i,a]=(0,h.useState)(!1);return(0,g.jsxs)(f,{children:[(0,g.jsx)(t,{tone:`secondary`,onClick:()=>a(!i),children:(0,g.jsx)(u,{text:i?e.clear:e.raise,variants:[e.clear,e.raise],align:`center`})}),i&&(0,g.jsx)(m,{urgent:!0,tone:`danger`,action:(0,g.jsx)(t,{tone:`ghost`,size:`compact`,leading:(0,g.jsx)(n,{icon:s}),onClick:()=>a(!1),children:e.retry}),onClose:()=>a(!1),children:e.listFailed})]})}function P(){let e=r(v),[n,i]=(0,h.useState)(!1);return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(t,{tone:`secondary`,onClick:()=>i(!n),children:e.recordingError}),n&&(0,g.jsx)(p,{children:(0,g.jsx)(m,{urgent:!0,onClose:()=>i(!1),children:e.micFailed})})]})}function F(){let e=r(v);return(0,g.jsxs)(l,{children:[(0,g.jsx)(o,{id:`basic`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function CopyLink() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: "リンクをコピーしました" })}
    >
      メッセージのみ
    </Button>
  );
}

export function Basic() {
  return (
    <ToastProvider>
      <CopyLink />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function CopyLink() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: "已复制链接" })}
    >
      单行提示
    </Button>
  );
}

export function Basic() {
  return (
    <ToastProvider>
      <CopyLink />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function CopyLink() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: "Link copied" })}
    >
      One line
    </Button>
  );
}

export function Basic() {
  return (
    <ToastProvider>
      <CopyLink />
    </ToastProvider>
  );
}`,key:`toast.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.imperativeNote,of:b}),(0,g.jsx)(o,{id:`with-title`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function ShareMinutes() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          title: "議事録を共有しました",
          description:
            "参加者6名にメールで通知しました。共有範囲は会議の設定からいつでも変更できます。",
        })
      }
    >
      タイトルと説明文
    </Button>
  );
}

export function WithTitle() {
  return (
    <ToastProvider>
      <ShareMinutes />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function ShareMinutes() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          title: "已分享会议纪要",
          description:
            "已用邮件通知 6 位参会人。分享范围可随时在会议设置里更改。",
        })
      }
    >
      带标题和说明
    </Button>
  );
}

export function WithTitle() {
  return (
    <ToastProvider>
      <ShareMinutes />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function ShareMinutes() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          title: "Notes shared",
          description:
            "Six attendees were notified by email. Manage access in meeting settings.",
        })
      }
    >
      With title
    </Button>
  );
}

export function WithTitle() {
  return (
    <ToastProvider>
      <ShareMinutes />
    </ToastProvider>
  );
}`,key:`toast.code.with-title`},needs:{parts:[],packages:[]},title:e.withTitle,of:S}),(0,g.jsx)(o,{id:`several`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function AddFollowUp() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({ description: \`タスクを\${count}件追加しました\` });
        setCount(count + 1);
      }}
    >
      複数の通知
    </Button>
  );
}

export function Several() {
  return (
    <ToastProvider>
      <AddFollowUp />
    </ToastProvider>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function AddFollowUp() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({ description: \`已添加 \${count} 条待办\` });
        setCount(count + 1);
      }}
    >
      连续触发多条
    </Button>
  );
}

export function Several() {
  return (
    <ToastProvider>
      <AddFollowUp />
    </ToastProvider>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function AddFollowUp() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({ description: \`\${count} follow-ups added\` });
        setCount(count + 1);
      }}
    >
      Multiple toasts
    </Button>
  );
}

export function Several() {
  return (
    <ToastProvider>
      <AddFollowUp />
    </ToastProvider>
  );
}`,key:`toast.code.several`},needs:{parts:[],packages:[]},title:e.several,of:w}),(0,g.jsx)(o,{id:`success`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function SaveChanges() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({ type: "success", description: "変更を保存しました" })
      }
    >
      成功
    </Button>
  );
}

export function Success() {
  return (
    <ToastProvider>
      <SaveChanges />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function SaveChanges() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ type: "success", description: "更改已保存" })}
    >
      成功
    </Button>
  );
}

export function Success() {
  return (
    <ToastProvider>
      <SaveChanges />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function SaveChanges() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({ type: "success", description: "Changes saved" })
      }
    >
      Success
    </Button>
  );
}

export function Success() {
  return (
    <ToastProvider>
      <SaveChanges />
    </ToastProvider>
  );
}`,key:`toast.code.success`},needs:{parts:[],packages:[]},title:e.success,of:E}),(0,g.jsx)(o,{id:`failure`,code:{ja:`import { Button } from "./ui/button";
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
          title: "保存できませんでした",
          description: "通信が切れています。接続を確認してください。",
        })
      }
    >
      失敗
    </Button>
  );
}

export function Failure() {
  return (
    <ToastProvider>
      <FailToSave />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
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
          title: "保存失败",
          description: "网络已断开，请检查连接。",
        })
      }
    >
      失败
    </Button>
  );
}

export function Failure() {
  return (
    <ToastProvider>
      <FailToSave />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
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
          title: "Could not save",
          description: "You are offline. Check your connection.",
        })
      }
    >
      Error
    </Button>
  );
}

export function Failure() {
  return (
    <ToastProvider>
      <FailToSave />
    </ToastProvider>
  );
}`,key:`toast.code.failure`},needs:{parts:[],packages:[]},title:e.failure,of:O}),(0,g.jsx)(o,{id:`undo`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function DeleteTopic() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const id = toast.add({
          description: "議題「来期の採用計画」を削除しました",
          actionProps: {
            children: "元に戻す",
            onClick: () => {
              toast.close(id);
              toast.add({ type: "success", description: "元に戻しました" });
            },
          },
        });
      }}
    >
      議題を削除
    </Button>
  );
}

export function Undo() {
  return (
    <ToastProvider>
      <DeleteTopic />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function DeleteTopic() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const id = toast.add({
          description: "已删除议题“下一季度招聘计划”",
          actionProps: {
            children: "撤销",
            onClick: () => {
              toast.close(id);
              toast.add({ type: "success", description: "已恢复" });
            },
          },
        });
      }}
    >
      带撤销按钮
    </Button>
  );
}

export function Undo() {
  return (
    <ToastProvider>
      <DeleteTopic />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function DeleteTopic() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const id = toast.add({
          description: "Deleted “Q2 hiring plan”",
          actionProps: {
            children: "Undo",
            onClick: () => {
              toast.close(id);
              toast.add({ type: "success", description: "Restored" });
            },
          },
        });
      }}
    >
      Delete with undo
    </Button>
  );
}

export function Undo() {
  return (
    <ToastProvider>
      <DeleteTopic />
    </ToastProvider>
  );
}`,key:`toast.code.undo`},needs:{parts:[],packages:[]},title:e.action,of:A}),(0,g.jsx)(o,{id:`waiting`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function Summarise() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const work = new Promise((done) => window.setTimeout(done, 1800));
        void toast.promise(work, {
          loading: "要約を作成しています…",
          success: "要約を作成しました",
          error: "要約を作成できませんでした",
        });
      }}
    >
      要約を作成
    </Button>
  );
}

export function Waiting() {
  return (
    <ToastProvider>
      <Summarise />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function Summarise() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const work = new Promise((done) => window.setTimeout(done, 1800));
        void toast.promise(work, {
          loading: "正在生成摘要…",
          success: "摘要已生成",
          error: "生成摘要失败",
        });
      }}
    >
      生成摘要
    </Button>
  );
}

export function Waiting() {
  return (
    <ToastProvider>
      <Summarise />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function Summarise() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const work = new Promise((done) => window.setTimeout(done, 1800));
        void toast.promise(work, {
          loading: "Writing summary…",
          success: "Summary ready",
          error: "Couldn’t write summary",
        });
      }}
    >
      Summarize
    </Button>
  );
}

export function Waiting() {
  return (
    <ToastProvider>
      <Summarise />
    </ToastProvider>
  );
}`,key:`toast.code.waiting`},needs:{parts:[],packages:[]},title:e.promise,of:M}),(0,g.jsx)(o,{id:`while-true`,code:{ja:`import { RotateCw } from "lucide-react";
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
          text={failed ? "エラーを解消する" : "エラーを表示"}
          variants={["エラーを解消する", "エラーを表示"]}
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
              再試行
            </Button>
          }
          onClose={() => setFailed(false)}
        >
          チェックリストを更新できませんでした
        </Toast>
      )}
    </ToastProvider>
  );
}`,zh:`import { RotateCw } from "lucide-react";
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
          text={failed ? "清除错误" : "触发错误"}
          variants={["清除错误", "触发错误"]}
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
              重试
            </Button>
          }
          onClose={() => setFailed(false)}
        >
          清单更新失败
        </Toast>
      )}
    </ToastProvider>
  );
}`,en:`import { RotateCw } from "lucide-react";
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
          text={failed ? "Clear error" : "Trigger error"}
          variants={["Clear error", "Trigger error"]}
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
              Try again
            </Button>
          }
          onClose={() => setFailed(false)}
        >
          Couldn’t update the checklist
        </Toast>
      )}
    </ToastProvider>
  );
}`,key:`toast.code.while-true`},needs:{parts:[`text-morph`],packages:[]},title:e.declarative,note:e.declarativeNote,of:N}),(0,g.jsx)(o,{id:`without-provider`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toast, ToastStack } from "./ui/toast";

export function WithoutProvider() {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        録音のエラー
      </Button>
      {failed && (
        <ToastStack>
          <Toast urgent onClose={() => setFailed(false)}>
            録音を開始できませんでした。マイクの権限を確認してください。
          </Toast>
        </ToastStack>
      )}
    </>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toast, ToastStack } from "./ui/toast";

export function WithoutProvider() {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        录音出错
      </Button>
      {failed && (
        <ToastStack>
          <Toast urgent onClose={() => setFailed(false)}>
            无法开始录音，请检查麦克风权限。
          </Toast>
        </ToastStack>
      )}
    </>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toast, ToastStack } from "./ui/toast";

export function WithoutProvider() {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        Recording error
      </Button>
      {failed && (
        <ToastStack>
          <Toast urgent onClose={() => setFailed(false)}>
            Couldn’t start recording. Check microphone permissions.
          </Toast>
        </ToastStack>
      )}
    </>
  );
}`,key:`toast.code.without-provider`},needs:{parts:[],packages:[]},title:e.stack,note:e.stackNote,of:P})]})}export{F as default,_ as meta,v as texts};