import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Aa as t,Fr as n,Ft as r,Gd as i,Hl as a,Lr as o,Mr as s,Mt as c,Nr as l,Nt as u,Or as d,Pr as f,Pt as p,Xi as m,Zi as h,b as g,bn as _,du as v,ed as y,kr as b,qd as x,td as S,tu as C,x as w,xn as T}from"./index-eVpQbN2Q.js";var E={name:`log-out`,size:24,node:[[`path`,{d:`m16 17 5-5-5-5`,key:`1bji2h`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,key:`1uf3rs`}]]};E.node;var D=i(E),O=e(x(),1),k=v(),A={title:{ja:`アラートダイアログ`,zh:`确认对话框`,en:`Alert dialog`},group:`overlays`},j=h({ja:{danger:`取り消せない操作`,warning:`注意が必要な操作`,locked:`処理中のロック`,lockedNote:`locked を指定している間は閉じられず、ボタンも無効になります。`,confirm:`基本`,confirmNote:`通常は ConfirmDialog を使います。初期フォーカスはキャンセルボタンに置かれ、背景をクリックしても閉じません。`,end:`会議を終了`,endTitle:`会議を終了しますか？`,endText:`録音を止めて、議事録の作成を始めます。`,endIt:`終了する`,remove:`会議を削除`,removeTitle:`この会議を削除しますか？`,removeText:`議事録と録音も削除され、元に戻せません。`,removeIt:`削除する`,overwrite:`上書きして保存`,overwriteTitle:`ほかの人の変更を上書きしますか？`,overwriteText:`3分前に別の参加者がこのメモを更新しています。`,overwriteIt:`上書きする`,parts:`カスタム構成`,partsNote:`ConfirmDialog に収まらない構成にしたいときは、サブコンポーネントを組み合わせます。`,discard:`下書きを破棄`,discardTitle:`下書きを破棄しますか？`,discardText:`書きかけのメモは保存されていません。`,backToEdit:`編集に戻る`,discardIt:`破棄する`,strongDanger:`重大で取り消せない操作`,strongNote:`emphasis="strong" は、影響が大きく元に戻せない場合にだけ使います。`,strongWarning:`重大な注意`,erase:`ワークスペースを削除`,eraseTitle:`ワークスペースを削除しますか？`,eraseText:`42人のメンバー全員がアクセスできなくなり、すべてのデータが完全に消えます。`,typeName:`確認のため「北星デザイン」と入力`,workspace:`北星デザイン`,cancel:`キャンセル`,eraseIt:`完全に削除`,transfer:`全額を送金`,transferTitle:`¥4,800,000 を送金しますか？`,transferText:`すぐに着金し、あとから取り消すことはできません。`,transferIt:`送金する`},zh:{danger:`危险操作`,warning:`警示操作`,locked:`任务进行中禁止关闭`,lockedNote:`异步操作完成前不能关闭对话框，按钮也会禁用。`,confirm:`直接使用 ConfirmDialog`,confirmNote:`打开后默认聚焦“取消”按钮，点击背景遮罩不会关闭。`,end:`结束会议`,endTitle:`要结束会议吗？`,endText:`将停止录音，并开始整理会议纪要。`,endIt:`结束`,remove:`删除会议`,removeTitle:`要删除这次会议吗？`,removeText:`会议纪要和录音也会一并删除，无法恢复。`,removeIt:`删除`,overwrite:`覆盖并保存`,overwriteTitle:`要覆盖别人的更改吗？`,overwriteText:`另一位参会人 3 分钟前刚改过这份备忘。`,overwriteIt:`覆盖`,parts:`子组件组合`,partsNote:``,discard:`放弃草稿`,discardTitle:`要放弃草稿吗？`,discardText:`刚才写的备忘还没保存。`,backToEdit:`继续编辑`,discardIt:`放弃`,strongDanger:`后果严重且不可撤销`,strongNote:`仅当后果严重且无法撤销时，才使用 emphasis="strong"。`,strongWarning:`重要警示`,erase:`删除工作区`,eraseTitle:`要删除工作区吗？`,eraseText:`42 名成员将全部失去访问权限，所有数据会被永久删除。`,typeName:`输入“北星设计”以确认`,workspace:`北星设计`,cancel:`取消`,eraseIt:`永久删除`,transfer:`全额转账`,transferTitle:`要转账 ¥480,000 吗？`,transferText:`款项将立即到账，转出后无法撤回。`,transferIt:`确认转账`},en:{danger:`Destructive action`,warning:`Warning`,locked:`Locked while pending`,lockedNote:`Buttons stay disabled and the dialog remains open until the action finishes.`,confirm:`Basic confirmation`,confirmNote:`Focus starts on Cancel and backdrop clicks are ignored so users don’t confirm by accident.`,end:`End meeting`,endTitle:`End the meeting?`,endText:`This stops the recording and generates the meeting notes.`,endIt:`End`,remove:`Delete meeting`,removeTitle:`Delete this meeting?`,removeText:`This permanently deletes the recording and meeting notes.`,removeIt:`Delete`,overwrite:`Overwrite`,overwriteTitle:`Overwrite someone else’s changes?`,overwriteText:`A teammate edited this note three minutes ago.`,overwriteIt:`Overwrite`,parts:`Composition`,partsNote:`Build with the AlertDialog subcomponents directly when ConfirmDialog isn’t flexible enough.`,discard:`Discard draft`,discardTitle:`Discard draft?`,discardText:`The note you started hasn’t been saved.`,backToEdit:`Keep editing`,discardIt:`Discard`,strongDanger:`Severe and permanent`,strongNote:`Use emphasis="strong" only when the consequences are severe and can’t be undone.`,strongWarning:`Severe warning`,erase:`Delete workspace`,eraseTitle:`Delete this workspace?`,eraseText:`All 42 members lose access, and all data is permanently deleted.`,typeName:`Type “Northstar Design” to confirm`,workspace:`Northstar Design`,cancel:`Cancel`,eraseIt:`Delete forever`,transfer:`Transfer everything`,transferTitle:`Transfer $48,000?`,transferText:`The money arrives right away and can’t be recalled.`,transferIt:`Transfer`}},`alert-dialog.texts`);function M(){let e=m(j),[t,n]=(0,O.useState)(!1);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(C,{tone:`secondary`,onClick:()=>n(!0),children:e.end}),(0,k.jsx)(r,{open:t,icon:D,title:e.endTitle,body:e.endText,confirmLabel:e.endIt,onCancel:()=>n(!1),onConfirm:()=>n(!1)})]})}function N(){let e=m(j),[t,n]=(0,O.useState)(!1);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(C,{tone:`danger-soft`,onClick:()=>n(!0),children:e.remove}),(0,k.jsx)(r,{open:t,tone:`danger`,icon:S,title:e.removeTitle,body:e.removeText,confirmLabel:e.removeIt,onCancel:()=>n(!1),onConfirm:()=>n(!1)})]})}function P(){let e=m(j),[t,n]=(0,O.useState)(!1);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(C,{tone:`warning-soft`,onClick:()=>n(!0),children:e.overwrite}),(0,k.jsx)(r,{open:t,tone:`warning`,title:e.overwriteTitle,body:e.overwriteText,confirmLabel:e.overwriteIt,onCancel:()=>n(!1),onConfirm:()=>n(!1)})]})}function F(){let e=m(j),[t,n]=(0,O.useState)(!1),[i,a]=(0,O.useState)(!1);return(0,O.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>{a(!1),n(!1)},2e3);return()=>window.clearTimeout(e)},[i]),(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(C,{tone:`danger-soft`,onClick:()=>n(!0),children:e.remove}),(0,k.jsx)(r,{open:t,tone:`danger`,icon:S,title:e.removeTitle,body:e.removeText,confirmLabel:e.removeIt,locked:i,onCancel:()=>n(!1),onConfirm:()=>a(!0)})]})}function I(){let e=m(j),[r,i]=(0,O.useState)(!1),[h,g]=(0,O.useState)(``);return(0,k.jsxs)(c,{open:r,onOpenChange:e=>{i(e),e&&g(``)},children:[(0,k.jsx)(p,{render:(0,k.jsx)(C,{tone:`danger-soft`}),children:e.erase}),(0,k.jsxs)(u,{emphasis:`strong`,tone:`danger`,children:[(0,k.jsxs)(f,{children:[(0,k.jsx)(n,{tone:`danger`,children:(0,k.jsx)(a,{icon:S,size:20})}),(0,k.jsx)(o,{children:e.eraseTitle}),(0,k.jsx)(s,{children:e.eraseText})]}),(0,k.jsx)(d,{children:(0,k.jsxs)(_,{children:[(0,k.jsx)(T,{children:e.typeName}),(0,k.jsx)(t,{autoComplete:`off`,spellCheck:!1,value:h,onValueChange:g})]})}),(0,k.jsxs)(l,{children:[(0,k.jsx)(b,{render:(0,k.jsx)(C,{tone:`ghost`}),children:e.cancel}),(0,k.jsx)(C,{tone:`danger`,disabled:h.trim()!==e.workspace,onClick:()=>i(!1),children:e.eraseIt})]})]})]})}function L(){let e=m(j),[t,n]=(0,O.useState)(!1);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(C,{tone:`warning-soft`,onClick:()=>n(!0),children:e.transfer}),(0,k.jsx)(r,{open:t,emphasis:`strong`,tone:`warning`,icon:y,title:e.transferTitle,body:e.transferText,confirmLabel:e.transferIt,onCancel:()=>n(!1),onConfirm:()=>n(!1)})]})}function R(){let e=m(j);return(0,k.jsxs)(c,{children:[(0,k.jsx)(p,{render:(0,k.jsx)(C,{tone:`secondary`}),children:e.discard}),(0,k.jsxs)(u,{children:[(0,k.jsxs)(f,{children:[(0,k.jsx)(n,{tone:`danger`,children:(0,k.jsx)(a,{icon:S,size:20})}),(0,k.jsx)(o,{children:e.discardTitle}),(0,k.jsx)(s,{children:e.discardText})]}),(0,k.jsxs)(l,{children:[(0,k.jsx)(b,{render:(0,k.jsx)(C,{tone:`ghost`}),children:e.backToEdit}),(0,k.jsx)(b,{render:(0,k.jsx)(C,{tone:`danger`}),children:e.discardIt})]})]})]})}function z(){let e=m(j);return(0,k.jsxs)(w,{children:[(0,k.jsx)(g,{id:`basic`,code:{ja:`import { LogOut } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        会議を終了
      </Button>
      <ConfirmDialog
        open={open}
        icon={LogOut}
        title="会議を終了しますか？"
        body="録音を止めて、議事録の作成を始めます。"
        confirmLabel="終了する"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,zh:`import { LogOut } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        结束会议
      </Button>
      <ConfirmDialog
        open={open}
        icon={LogOut}
        title="要结束会议吗？"
        body="将停止录音，并开始整理会议纪要。"
        confirmLabel="结束"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,en:`import { LogOut } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        End meeting
      </Button>
      <ConfirmDialog
        open={open}
        icon={LogOut}
        title="End the meeting?"
        body="This stops the recording and generates the meeting notes."
        confirmLabel="End"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,key:`alert-dialog.code.basic`},needs:{parts:[],packages:[]},title:e.confirm,note:e.confirmNote,of:M}),(0,k.jsx)(g,{id:`danger`,code:{ja:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Danger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        会議を削除
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="この会議を削除しますか？"
        body="議事録と録音も削除され、元に戻せません。"
        confirmLabel="削除する"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,zh:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Danger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        删除会议
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="要删除这次会议吗？"
        body="会议纪要和录音也会一并删除，无法恢复。"
        confirmLabel="删除"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,en:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Danger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        Delete meeting
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="Delete this meeting?"
        body="This permanently deletes the recording and meeting notes."
        confirmLabel="Delete"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,key:`alert-dialog.code.danger`},needs:{parts:[],packages:[]},title:e.danger,of:N}),(0,k.jsx)(g,{id:`warning`,code:{ja:`import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Warning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        上書きして保存
      </Button>
      <ConfirmDialog
        open={open}
        tone="warning"
        title="ほかの人の変更を上書きしますか？"
        body="3分前に別の参加者がこのメモを更新しています。"
        confirmLabel="上書きする"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,zh:`import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Warning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        覆盖并保存
      </Button>
      <ConfirmDialog
        open={open}
        tone="warning"
        title="要覆盖别人的更改吗？"
        body="另一位参会人 3 分钟前刚改过这份备忘。"
        confirmLabel="覆盖"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,en:`import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Warning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        Overwrite
      </Button>
      <ConfirmDialog
        open={open}
        tone="warning"
        title="Overwrite someone else’s changes?"
        body="A teammate edited this note three minutes ago."
        confirmLabel="Overwrite"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,key:`alert-dialog.code.warning`},needs:{parts:[],packages:[]},title:e.warning,of:P}),(0,k.jsx)(g,{id:`strong-danger`,code:{ja:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function StrongDanger() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setTyped("");
      }}
    >
      <AlertDialogTrigger render={<Button tone="danger-soft" />}>
        ワークスペースを削除
      </AlertDialogTrigger>
      <AlertDialogContent emphasis="strong" tone="danger">
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>ワークスペースを削除しますか？</AlertDialogTitle>
          <AlertDialogDescription>
            42人のメンバー全員がアクセスできなくなり、すべてのデータが完全に消えます。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>確認のため「北星デザイン」と入力</FieldLabel>
            <Input
              autoComplete="off"
              spellCheck={false}
              value={typed}
              onValueChange={setTyped}
            />
          </Field>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            キャンセル
          </AlertDialogClose>
          <Button
            tone="danger"
            disabled={typed.trim() !== "北星デザイン"}
            onClick={() => setOpen(false)}
          >
            完全に削除
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,zh:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function StrongDanger() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setTyped("");
      }}
    >
      <AlertDialogTrigger render={<Button tone="danger-soft" />}>
        删除工作区
      </AlertDialogTrigger>
      <AlertDialogContent emphasis="strong" tone="danger">
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>要删除工作区吗？</AlertDialogTitle>
          <AlertDialogDescription>
            42 名成员将全部失去访问权限，所有数据会被永久删除。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>输入“北星设计”以确认</FieldLabel>
            <Input
              autoComplete="off"
              spellCheck={false}
              value={typed}
              onValueChange={setTyped}
            />
          </Field>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            取消
          </AlertDialogClose>
          <Button
            tone="danger"
            disabled={typed.trim() !== "北星设计"}
            onClick={() => setOpen(false)}
          >
            永久删除
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,en:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function StrongDanger() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setTyped("");
      }}
    >
      <AlertDialogTrigger render={<Button tone="danger-soft" />}>
        Delete workspace
      </AlertDialogTrigger>
      <AlertDialogContent emphasis="strong" tone="danger">
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>Delete this workspace?</AlertDialogTitle>
          <AlertDialogDescription>
            All 42 members lose access, and all data is permanently deleted.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>Type “Northstar Design” to confirm</FieldLabel>
            <Input
              autoComplete="off"
              spellCheck={false}
              value={typed}
              onValueChange={setTyped}
            />
          </Field>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            Cancel
          </AlertDialogClose>
          <Button
            tone="danger"
            disabled={typed.trim() !== "Northstar Design"}
            onClick={() => setOpen(false)}
          >
            Delete forever
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,key:`alert-dialog.code.strong-danger`},needs:{parts:[`field`,`input`],packages:[]},title:e.strongDanger,note:e.strongNote,of:I}),(0,k.jsx)(g,{id:`strong-warning`,code:{ja:`import { TriangleAlert } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function StrongWarning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        全額を送金
      </Button>
      <ConfirmDialog
        open={open}
        emphasis="strong"
        tone="warning"
        icon={TriangleAlert}
        title="¥4,800,000 を送金しますか？"
        body="すぐに着金し、あとから取り消すことはできません。"
        confirmLabel="送金する"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,zh:`import { TriangleAlert } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function StrongWarning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        全额转账
      </Button>
      <ConfirmDialog
        open={open}
        emphasis="strong"
        tone="warning"
        icon={TriangleAlert}
        title="要转账 ¥480,000 吗？"
        body="款项将立即到账，转出后无法撤回。"
        confirmLabel="确认转账"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,en:`import { TriangleAlert } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function StrongWarning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        Transfer everything
      </Button>
      <ConfirmDialog
        open={open}
        emphasis="strong"
        tone="warning"
        icon={TriangleAlert}
        title="Transfer $48,000?"
        body="The money arrives right away and can’t be recalled."
        confirmLabel="Transfer"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,key:`alert-dialog.code.strong-warning`},needs:{parts:[],packages:[]},title:e.strongWarning,of:L}),(0,k.jsx)(g,{id:`locked`,code:{ja:`import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Locked() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        会議を削除
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="この会議を削除しますか？"
        body="議事録と録音も削除され、元に戻せません。"
        confirmLabel="削除する"
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => setRunning(true)}
      />
    </>
  );
}`,zh:`import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Locked() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        删除会议
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="要删除这次会议吗？"
        body="会议纪要和录音也会一并删除，无法恢复。"
        confirmLabel="删除"
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => setRunning(true)}
      />
    </>
  );
}`,en:`import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Locked() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        Delete meeting
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="Delete this meeting?"
        body="This permanently deletes the recording and meeting notes."
        confirmLabel="Delete"
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => setRunning(true)}
      />
    </>
  );
}`,key:`alert-dialog.code.locked`},needs:{parts:[],packages:[]},title:e.locked,note:e.lockedNote,of:F}),(0,k.jsx)(g,{id:`from-parts`,code:{ja:`import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function FromParts() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button tone="secondary" />}>
        下書きを破棄
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>下書きを破棄しますか？</AlertDialogTitle>
          <AlertDialogDescription>
            書きかけのメモは保存されていません。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            編集に戻る
          </AlertDialogClose>
          <AlertDialogClose render={<Button tone="danger" />}>
            破棄する
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,zh:`import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function FromParts() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button tone="secondary" />}>
        放弃草稿
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>要放弃草稿吗？</AlertDialogTitle>
          <AlertDialogDescription>
            刚才写的备忘还没保存。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            继续编辑
          </AlertDialogClose>
          <AlertDialogClose render={<Button tone="danger" />}>
            放弃
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,en:`import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function FromParts() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button tone="secondary" />}>
        Discard draft
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>Discard draft?</AlertDialogTitle>
          <AlertDialogDescription>
            The note you started hasn’t been saved.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            Keep editing
          </AlertDialogClose>
          <AlertDialogClose render={<Button tone="danger" />}>
            Discard
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,key:`alert-dialog.code.from-parts`},needs:{parts:[],packages:[]},title:e.parts,note:e.partsNote,of:R})]})}export{z as default,A as meta,j as texts};