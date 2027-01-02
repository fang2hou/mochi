import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Jd as t,Qi as n,Un as r,Zi as i,b as a,fu as o,nu as s,x as c}from"./index-DU5dCm-t.js";import{n as l}from"./code-block-DnTmEq5h.js";var u=e(t(),1),d=o(),f={title:{ja:`実行許可`,zh:`操作授权`,en:`Approval`},group:`agents`},p=n({ja:{allowed:`許可したあと`,allowedAlways:`今後も許可したあと`,refused:`許可しなかったあと`,scene:`実行前の確認`,sceneNote:`条件や補足を書き添えてから、許可または拒否を選べます。`,instead:`例：今月分だけにしてください`,again:`もう一度たずねる`,mail:`未払いの取引先3社へ、お支払い案内のメールを送信します。`,mailFacts:[[`宛先`,`経理ご担当者さま 3名`],[`件名`,`11月分のお支払いについて`],[`送信日時`,`今日 15:00`]],always:`今後も許可する選択肢`,alwaysNote:`allowAlways を指定すると、次回から確認を省く選択肢を出せます。`,command:`売上集計を更新するため、次のコマンドを実行します。`,consent:`補足入力欄なし`,consentNote:`hideReply を指定すると、代わりの指示を入力する欄を非表示にします。`,record:`この会議を録音して、議事録の作成に使います。`,calendar:`来週の定例会議を、火曜の10時から木曜の14時に移します。`,calendarFacts:[[`参加者`,`佐藤さん、中村さんほか4名`]],share:`見積書フォルダを社外にも公開します。`,shareFacts:[[`共有先`,`リンクを知っている全員`]],folder:`議事録を「2026年度 企画会議」のフォルダに保存します。`,said:`社外へはフォルダごと公開せず、見積書の PDF を個別に送ってください。`,by:`佐藤さん`},zh:{allowed:`已允许`,allowedAlways:`已始终允许`,refused:`已拒绝`,scene:`基本用法`,sceneNote:`可以直接点击允许或拒绝，也可以在输入框里填写调整要求。`,instead:`例如：只更新这个月的`,again:`重新询问`,mail:`已拟好给三家逾期客户的付款提醒邮件，现在发送吗？`,mailFacts:[[`收件人`,`三家公司的财务联系人`],[`主题`,`关于 11 月货款的付款提醒`],[`发送时间`,`今天 15:00`]],always:`带“始终允许”`,alwaysNote:`加上 allowAlways 后多一个“始终允许”按钮，方便对同类操作免去重复确认。`,command:`需要运行下面这条命令来更新销售汇总：`,consent:`不带补充输入`,consentNote:`传入 hideReply 隐藏输入框，适合录音授权这类只需同意或拒绝的场景。`,record:`允许录制本次会议以整理会议纪要吗？`,calendar:`把下周例会从周二 10 点改到周四 14 点，可以吗？`,calendarFacts:[[`参会人`,`王建国、李思敏等 6 人`]],share:`要把报价单文件夹设为外部人员可查看吗？`,shareFacts:[[`可以查看的人`,`所有拿到链接的人`]],folder:`把会议纪要保存到“2026 年策划会”文件夹，可以吗？`,said:`别开放整个文件夹，把那份报价单单独发给对方就行。`,by:`王建国`},en:{allowed:`Allowed`,allowedAlways:`Always allowed`,refused:`Denied`,scene:`Basic approval`,sceneNote:`Users can approve or deny in one click, or type alternative instructions first.`,instead:`e.g., only this month`,again:`Ask again`,mail:`I’d like to email three customers to remind them of an unpaid invoice.`,mailFacts:[[`To`,`Accounts teams at all three customers`],[`Subject`,`Your November invoice`],[`Send at`,`Today, 3:00 PM`]],always:`Always allow option`,alwaysNote:`Offer an Always allow option for routine actions users don’t want to confirm every time.`,command:`I need to run this command to update the sales summary.`,consent:`Yes or no only`,consentNote:`Pass hideReply to hide the text field when only a yes or no makes sense, like recording consent.`,record:`I’d like to record this meeting to draft the meeting notes.`,calendar:`I’d like to move next week’s team meeting from Tuesday at 10:00 AM to Thursday at 2:00 PM.`,calendarFacts:[[`Attendees`,`Emma Clark, James Reed, and four others`]],share:`I’d like to share the quotes folder with people outside the company.`,shareFacts:[[`Visibility`,`Anyone with the link`]],folder:`I’d like to save the meeting notes in the “Planning 2026” folder.`,said:`Send each customer their own quote as a PDF instead.`,by:`Emma Clark`}},`approval.texts`);function m(){let e=i(p),[t,n]=(0,u.useState)(),[a,o]=(0,u.useState)(0);return(0,d.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-6)`,width:560},children:[(0,d.jsx)(r,{request:e.mail,facts:e.mailFacts,decision:t,onDecide:n},a),(0,d.jsx)(s,{tone:`quiet`,size:`compact`,disabled:t===void 0,onClick:()=>{n(void 0),o(a+1)},children:e.again})]})}function h(){let e=i(p);return(0,d.jsx)(r,{request:e.command,allowAlways:!0,insteadPlaceholder:e.instead,style:{width:560},children:(0,d.jsx)(l,{command:`make sales-summary PERIOD=2026-12 REGION=all --no-print-directory`})})}function g(){let e=i(p);return(0,d.jsx)(r,{request:e.record,hideReply:!0,style:{width:560}})}function _(){let e=i(p);return(0,d.jsx)(r,{request:e.calendar,facts:e.calendarFacts,decision:`allowed`,decidedBy:[e.by,`14:32`],style:{width:560}})}function v(){let e=i(p);return(0,d.jsx)(r,{request:e.folder,decision:`always`,style:{width:560}})}function y(){let e=i(p);return(0,d.jsx)(r,{request:e.share,facts:e.shareFacts,decision:`refused`,reply:e.said,decidedBy:[e.by,`14:35`],style:{width:560}})}function b(){let e=i(p);return(0,d.jsxs)(c,{children:[(0,d.jsx)(a,{id:`basic`,code:{ja:`import { useState } from "react";
import { Approval, type Decision } from "./ui/approval";
import { Button } from "./ui/button";

export function Basic() {
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-6)",
        width: 560,
      }}
    >
      <Approval
        key={round}
        request="未払いの取引先3社へ、お支払い案内のメールを送信します。"
        facts={[
          ["宛先", "経理ご担当者さま 3名"],
          ["件名", "11月分のお支払いについて"],
          ["送信日時", "今日 15:00"],
        ]}
        decision={decision}
        onDecide={setDecision}
      />
      <Button
        tone="quiet"
        size="compact"
        disabled={decision === undefined}
        onClick={() => {
          setDecision(undefined);
          setRound(round + 1);
        }}
      >
        もう一度たずねる
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Approval, type Decision } from "./ui/approval";
import { Button } from "./ui/button";

export function Basic() {
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-6)",
        width: 560,
      }}
    >
      <Approval
        key={round}
        request="已拟好给三家逾期客户的付款提醒邮件，现在发送吗？"
        facts={[
          ["收件人", "三家公司的财务联系人"],
          ["主题", "关于 11 月货款的付款提醒"],
          ["发送时间", "今天 15:00"],
        ]}
        decision={decision}
        onDecide={setDecision}
      />
      <Button
        tone="quiet"
        size="compact"
        disabled={decision === undefined}
        onClick={() => {
          setDecision(undefined);
          setRound(round + 1);
        }}
      >
        重新询问
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Approval, type Decision } from "./ui/approval";
import { Button } from "./ui/button";

export function Basic() {
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-6)",
        width: 560,
      }}
    >
      <Approval
        key={round}
        request="I’d like to email three customers to remind them of an unpaid invoice."
        facts={[
          ["To", "Accounts teams at all three customers"],
          ["Subject", "Your November invoice"],
          ["Send at", "Today, 3:00 PM"],
        ]}
        decision={decision}
        onDecide={setDecision}
      />
      <Button
        tone="quiet"
        size="compact"
        disabled={decision === undefined}
        onClick={() => {
          setDecision(undefined);
          setRound(round + 1);
        }}
      >
        Ask again
      </Button>
    </div>
  );
}`,key:`approval.code.basic`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:m}),(0,d.jsx)(a,{id:`with-always`,code:{ja:`import { Approval } from "./ui/approval";
import { CodeCommand } from "./ui/code-block";

export function WithAlways() {
  return (
    <Approval
      request="売上集計を更新するため、次のコマンドを実行します。"
      allowAlways
      insteadPlaceholder="例：今月分だけにしてください"
      style={{ width: 560 }}
    >
      <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
    </Approval>
  );
}`,zh:`import { Approval } from "./ui/approval";
import { CodeCommand } from "./ui/code-block";

export function WithAlways() {
  return (
    <Approval
      request="需要运行下面这条命令来更新销售汇总："
      allowAlways
      insteadPlaceholder="例如：只更新这个月的"
      style={{ width: 560 }}
    >
      <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
    </Approval>
  );
}`,en:`import { Approval } from "./ui/approval";
import { CodeCommand } from "./ui/code-block";

export function WithAlways() {
  return (
    <Approval
      request="I need to run this command to update the sales summary."
      allowAlways
      insteadPlaceholder="e.g., only this month"
      style={{ width: 560 }}
    >
      <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
    </Approval>
  );
}`,key:`approval.code.with-always`},needs:{parts:[`code-block`],packages:[]},title:e.always,note:e.alwaysNote,of:h}),(0,d.jsx)(a,{id:`yes-or-no`,code:{ja:`import { Approval } from "./ui/approval";

export function YesOrNo() {
  return (
    <Approval
      request="この会議を録音して、議事録の作成に使います。"
      hideReply
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Approval } from "./ui/approval";

export function YesOrNo() {
  return (
    <Approval
      request="允许录制本次会议以整理会议纪要吗？"
      hideReply
      style={{ width: 560 }}
    />
  );
}`,en:`import { Approval } from "./ui/approval";

export function YesOrNo() {
  return (
    <Approval
      request="I’d like to record this meeting to draft the meeting notes."
      hideReply
      style={{ width: 560 }}
    />
  );
}`,key:`approval.code.yes-or-no`},needs:{parts:[],packages:[]},title:e.consent,note:e.consentNote,of:g}),(0,d.jsx)(a,{id:`allowed`,code:{ja:`import { Approval } from "./ui/approval";

export function Allowed() {
  return (
    <Approval
      request="来週の定例会議を、火曜の10時から木曜の14時に移します。"
      facts={[["参加者", "佐藤さん、中村さんほか4名"]]}
      decision="allowed"
      decidedBy={["佐藤さん", "14:32"]}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Approval } from "./ui/approval";

export function Allowed() {
  return (
    <Approval
      request="把下周例会从周二 10 点改到周四 14 点，可以吗？"
      facts={[["参会人", "王建国、李思敏等 6 人"]]}
      decision="allowed"
      decidedBy={["王建国", "14:32"]}
      style={{ width: 560 }}
    />
  );
}`,en:`import { Approval } from "./ui/approval";

export function Allowed() {
  return (
    <Approval
      request="I’d like to move next week’s team meeting from Tuesday at 10:00 AM to Thursday at 2:00 PM."
      facts={[["Attendees", "Emma Clark, James Reed, and four others"]]}
      decision="allowed"
      decidedBy={["Emma Clark", "14:32"]}
      style={{ width: 560 }}
    />
  );
}`,key:`approval.code.allowed`},needs:{parts:[],packages:[]},title:e.allowed,of:_}),(0,d.jsx)(a,{id:`allowed-always`,code:{ja:`import { Approval } from "./ui/approval";

export function AllowedAlways() {
  return (
    <Approval
      request="議事録を「2026年度 企画会議」のフォルダに保存します。"
      decision="always"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Approval } from "./ui/approval";

export function AllowedAlways() {
  return (
    <Approval
      request="把会议纪要保存到“2026 年策划会”文件夹，可以吗？"
      decision="always"
      style={{ width: 560 }}
    />
  );
}`,en:`import { Approval } from "./ui/approval";

export function AllowedAlways() {
  return (
    <Approval
      request="I’d like to save the meeting notes in the “Planning 2026” folder."
      decision="always"
      style={{ width: 560 }}
    />
  );
}`,key:`approval.code.allowed-always`},needs:{parts:[],packages:[]},title:e.allowedAlways,of:v}),(0,d.jsx)(a,{id:`refused`,code:{ja:`import { Approval } from "./ui/approval";

export function Refused() {
  return (
    <Approval
      request="見積書フォルダを社外にも公開します。"
      facts={[["共有先", "リンクを知っている全員"]]}
      decision="refused"
      reply="社外へはフォルダごと公開せず、見積書の PDF を個別に送ってください。"
      decidedBy={["佐藤さん", "14:35"]}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Approval } from "./ui/approval";

export function Refused() {
  return (
    <Approval
      request="要把报价单文件夹设为外部人员可查看吗？"
      facts={[["可以查看的人", "所有拿到链接的人"]]}
      decision="refused"
      reply="别开放整个文件夹，把那份报价单单独发给对方就行。"
      decidedBy={["王建国", "14:35"]}
      style={{ width: 560 }}
    />
  );
}`,en:`import { Approval } from "./ui/approval";

export function Refused() {
  return (
    <Approval
      request="I’d like to share the quotes folder with people outside the company."
      facts={[["Visibility", "Anyone with the link"]]}
      decision="refused"
      reply="Send each customer their own quote as a PDF instead."
      decidedBy={["Emma Clark", "14:35"]}
      style={{ width: 560 }}
    />
  );
}`,key:`approval.code.refused`},needs:{parts:[],packages:[]},title:e.refused,of:y})]})}export{b as default,f as meta,p as texts};