import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,Ul as i,b as a,qi as o,y as s}from"./index-CvS4EB5i.js";import{t as c}from"./plan-DEdZ0DbK.js";var l=e(n(),1),u=t(),d={title:{ja:`実行計画`,zh:`执行计划`,en:`Plan`},group:`agents`},f=r({ja:{basic:`開始前`,basicNote:`見出しをクリックすると手順を折りたためます。`,stuck:`中断`,finished:`完了後`,finishedNote:`折りたたむと完了数だけが表示されます。`,named:`見出しの変更`,scene:`開始から完了まで`,again:`もう一度再生`,title:`新入社員を迎える準備`,check:`新入社員3名の配属先と初日の予定を確認する`,order:`パソコンと入館証を総務部に申し込む`,account:`社内システムのアカウントを用意する`,mail:`初日の案内メールを書く`,tell:`配属先の上司に当日の流れを伝える`,missing:`1名分の社員番号がまだ発番されていません。人事部で決まり次第、作業を再開します。`},zh:{basic:`待执行`,basicNote:`开始前先列出全部计划步骤，点击标题可收起列表。`,stuck:`遇到阻碍`,finished:`已完成`,finishedNote:`设为 defaultOpen={false} 时初始收起，只显示完成进度，点击后再展开。`,named:`自定义标题`,scene:`逐步执行`,again:`重新播放`,title:`新同事入职准备`,check:`确认三位新同事的部门和第一天的安排`,order:`向行政部申请电脑和门禁卡`,account:`开通公司内部系统的账号`,mail:`写第一天的说明邮件`,tell:`把报到当天的安排发给相关主管`,missing:`还有一位新同事没分配工号，等人事部确认后就能继续开通。`},en:{basic:`Before starting`,basicNote:`The plan lists upcoming tasks up front, and clicking the header collapses it.`,stuck:`Blocked`,finished:`Completed`,finishedNote:`Pass defaultOpen={false} to show only the progress line until the user expands it.`,named:`Custom title`,scene:`Step-by-step execution`,again:`Play again`,title:`New hire onboarding`,check:`Confirm team assignments for all three new hires`,order:`Request laptops and badges from workplace ops`,account:`Set up accounts in internal tools`,mail:`Draft day-one welcome email`,tell:`Send day-one schedule to managers`,missing:`Waiting on HR to issue an employee ID for one of the new hires. I’ll finish their account setup as soon as it’s ready.`}},`plan.texts`);function p(){let e=o(f);return(0,u.jsx)(c,{style:{width:560},steps:[{id:`check`,state:`waiting`,text:e.check},{id:`order`,state:`waiting`,text:e.order},{id:`account`,state:`waiting`,text:e.account}]})}function m(){let e=o(f);return(0,u.jsx)(c,{title:e.title,style:{width:560},steps:[{id:`check`,state:`done`,text:e.check},{id:`order`,state:`done`,text:e.order},{id:`account`,state:`failed`,text:e.account,detail:e.missing},{id:`mail`,state:`waiting`,text:e.mail},{id:`tell`,state:`waiting`,text:e.tell}]})}function h(){let e=o(f);return(0,u.jsx)(c,{title:e.title,defaultOpen:!1,style:{width:560},steps:[{id:`check`,state:`done`,text:e.check},{id:`order`,state:`done`,text:e.order},{id:`account`,state:`done`,text:e.account},{id:`mail`,state:`done`,text:e.mail},{id:`tell`,state:`done`,text:e.tell}]})}function g(){let e=o(f);return(0,u.jsx)(c,{title:e.title,style:{width:560},steps:[{id:`check`,state:`done`,text:e.check},{id:`order`,state:`running`,text:e.order},{id:`account`,state:`waiting`,text:e.account}]})}function _(){let e=o(f),t=[e.check,e.order,e.account,e.mail,e.tell],[n,r]=(0,l.useState)(0);return(0,l.useEffect)(()=>{if(n===5)return;let e=window.setTimeout(()=>r(n+1),1800);return()=>window.clearTimeout(e)},[n]),(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,u.jsx)(i,{tone:`quiet`,size:`compact`,onClick:()=>r(0),children:e.again}),(0,u.jsx)(c,{title:e.title,style:{justifySelf:`stretch`},steps:t.map((e,t)=>({id:e,text:e,state:t<n?`done`:t===n?`running`:`waiting`}))})]})}function v(){let e=o(f);return(0,u.jsxs)(a,{children:[(0,u.jsx)(s,{id:`basic`,code:{ja:`import { Plan } from "./ui/plan";

export function Basic() {
  return (
    <Plan
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "waiting",
          text: "新入社員3名の配属先と初日の予定を確認する",
        },
        {
          id: "order",
          state: "waiting",
          text: "パソコンと入館証を総務部に申し込む",
        },
        {
          id: "account",
          state: "waiting",
          text: "社内システムのアカウントを用意する",
        },
      ]}
    />
  );
}`,zh:`import { Plan } from "./ui/plan";

export function Basic() {
  return (
    <Plan
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "waiting",
          text: "确认三位新同事的部门和第一天的安排",
        },
        { id: "order", state: "waiting", text: "向行政部申请电脑和门禁卡" },
        { id: "account", state: "waiting", text: "开通公司内部系统的账号" },
      ]}
    />
  );
}`,en:`import { Plan } from "./ui/plan";

export function Basic() {
  return (
    <Plan
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "waiting",
          text: "Confirm team assignments for all three new hires",
        },
        {
          id: "order",
          state: "waiting",
          text: "Request laptops and badges from workplace ops",
        },
        {
          id: "account",
          state: "waiting",
          text: "Set up accounts in internal tools",
        },
      ]}
    />
  );
}`,key:`plan.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:p}),(0,u.jsx)(s,{id:`with-title`,code:{ja:`import { Plan } from "./ui/plan";

export function WithTitle() {
  return (
    <Plan
      title="新入社員を迎える準備"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "新入社員3名の配属先と初日の予定を確認する",
        },
        {
          id: "order",
          state: "running",
          text: "パソコンと入館証を総務部に申し込む",
        },
        {
          id: "account",
          state: "waiting",
          text: "社内システムのアカウントを用意する",
        },
      ]}
    />
  );
}`,zh:`import { Plan } from "./ui/plan";

export function WithTitle() {
  return (
    <Plan
      title="新同事入职准备"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "确认三位新同事的部门和第一天的安排",
        },
        { id: "order", state: "running", text: "向行政部申请电脑和门禁卡" },
        { id: "account", state: "waiting", text: "开通公司内部系统的账号" },
      ]}
    />
  );
}`,en:`import { Plan } from "./ui/plan";

export function WithTitle() {
  return (
    <Plan
      title="New hire onboarding"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "Confirm team assignments for all three new hires",
        },
        {
          id: "order",
          state: "running",
          text: "Request laptops and badges from workplace ops",
        },
        {
          id: "account",
          state: "waiting",
          text: "Set up accounts in internal tools",
        },
      ]}
    />
  );
}`,key:`plan.code.with-title`},needs:{parts:[],packages:[]},title:e.named,of:g}),(0,u.jsx)(s,{id:`stuck`,code:{ja:`import { Plan } from "./ui/plan";

export function Stuck() {
  return (
    <Plan
      title="新入社員を迎える準備"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "新入社員3名の配属先と初日の予定を確認する",
        },
        {
          id: "order",
          state: "done",
          text: "パソコンと入館証を総務部に申し込む",
        },
        {
          id: "account",
          state: "failed",
          text: "社内システムのアカウントを用意する",
          detail:
            "1名分の社員番号がまだ発番されていません。人事部で決まり次第、作業を再開します。",
        },
        { id: "mail", state: "waiting", text: "初日の案内メールを書く" },
        {
          id: "tell",
          state: "waiting",
          text: "配属先の上司に当日の流れを伝える",
        },
      ]}
    />
  );
}`,zh:`import { Plan } from "./ui/plan";

export function Stuck() {
  return (
    <Plan
      title="新同事入职准备"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "确认三位新同事的部门和第一天的安排",
        },
        { id: "order", state: "done", text: "向行政部申请电脑和门禁卡" },
        {
          id: "account",
          state: "failed",
          text: "开通公司内部系统的账号",
          detail: "还有一位新同事没分配工号，等人事部确认后就能继续开通。",
        },
        { id: "mail", state: "waiting", text: "写第一天的说明邮件" },
        { id: "tell", state: "waiting", text: "把报到当天的安排发给相关主管" },
      ]}
    />
  );
}`,en:`import { Plan } from "./ui/plan";

export function Stuck() {
  return (
    <Plan
      title="New hire onboarding"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "Confirm team assignments for all three new hires",
        },
        {
          id: "order",
          state: "done",
          text: "Request laptops and badges from workplace ops",
        },
        {
          id: "account",
          state: "failed",
          text: "Set up accounts in internal tools",
          detail:
            "Waiting on HR to issue an employee ID for one of the new hires. I’ll finish their account setup as soon as it’s ready.",
        },
        { id: "mail", state: "waiting", text: "Draft day-one welcome email" },
        {
          id: "tell",
          state: "waiting",
          text: "Send day-one schedule to managers",
        },
      ]}
    />
  );
}`,key:`plan.code.stuck`},needs:{parts:[],packages:[]},title:e.stuck,of:m}),(0,u.jsx)(s,{id:`finished`,code:{ja:`import { Plan } from "./ui/plan";

export function Finished() {
  return (
    <Plan
      title="新入社員を迎える準備"
      defaultOpen={false}
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "新入社員3名の配属先と初日の予定を確認する",
        },
        {
          id: "order",
          state: "done",
          text: "パソコンと入館証を総務部に申し込む",
        },
        {
          id: "account",
          state: "done",
          text: "社内システムのアカウントを用意する",
        },
        { id: "mail", state: "done", text: "初日の案内メールを書く" },
        { id: "tell", state: "done", text: "配属先の上司に当日の流れを伝える" },
      ]}
    />
  );
}`,zh:`import { Plan } from "./ui/plan";

export function Finished() {
  return (
    <Plan
      title="新同事入职准备"
      defaultOpen={false}
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "确认三位新同事的部门和第一天的安排",
        },
        { id: "order", state: "done", text: "向行政部申请电脑和门禁卡" },
        { id: "account", state: "done", text: "开通公司内部系统的账号" },
        { id: "mail", state: "done", text: "写第一天的说明邮件" },
        { id: "tell", state: "done", text: "把报到当天的安排发给相关主管" },
      ]}
    />
  );
}`,en:`import { Plan } from "./ui/plan";

export function Finished() {
  return (
    <Plan
      title="New hire onboarding"
      defaultOpen={false}
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "Confirm team assignments for all three new hires",
        },
        {
          id: "order",
          state: "done",
          text: "Request laptops and badges from workplace ops",
        },
        {
          id: "account",
          state: "done",
          text: "Set up accounts in internal tools",
        },
        { id: "mail", state: "done", text: "Draft day-one welcome email" },
        {
          id: "tell",
          state: "done",
          text: "Send day-one schedule to managers",
        },
      ]}
    />
  );
}`,key:`plan.code.finished`},needs:{parts:[],packages:[]},title:e.finished,note:e.finishedNote,of:h}),(0,u.jsx)(s,{id:`at-work`,code:{ja:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Plan } from "./ui/plan";

export function AtWork() {
  const items = [
    "新入社員3名の配属先と初日の予定を確認する",
    "パソコンと入館証を総務部に申し込む",
    "社内システムのアカウントを用意する",
    "初日の案内メールを書く",
    "配属先の上司に当日の流れを伝える",
  ];
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1800);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setDone(0)}>
        もう一度再生
      </Button>
      <Plan
        title="新入社員を迎える準備"
        style={{ justifySelf: "stretch" }}
        steps={items.map((text, index) => ({
          id: text,
          text,
          state: index < done ? "done" : index === done ? "running" : "waiting",
        }))}
      />
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Plan } from "./ui/plan";

export function AtWork() {
  const items = [
    "确认三位新同事的部门和第一天的安排",
    "向行政部申请电脑和门禁卡",
    "开通公司内部系统的账号",
    "写第一天的说明邮件",
    "把报到当天的安排发给相关主管",
  ];
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1800);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setDone(0)}>
        重新播放
      </Button>
      <Plan
        title="新同事入职准备"
        style={{ justifySelf: "stretch" }}
        steps={items.map((text, index) => ({
          id: text,
          text,
          state: index < done ? "done" : index === done ? "running" : "waiting",
        }))}
      />
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Plan } from "./ui/plan";

export function AtWork() {
  const items = [
    "Confirm team assignments for all three new hires",
    "Request laptops and badges from workplace ops",
    "Set up accounts in internal tools",
    "Draft day-one welcome email",
    "Send day-one schedule to managers",
  ];
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1800);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setDone(0)}>
        Play again
      </Button>
      <Plan
        title="New hire onboarding"
        style={{ justifySelf: "stretch" }}
        steps={items.map((text, index) => ({
          id: text,
          text,
          state: index < done ? "done" : index === done ? "running" : "waiting",
        }))}
      />
    </div>
  );
}`,key:`plan.code.at-work`},needs:{parts:[],packages:[]},title:e.scene,of:_})]})}export{v as default,d as meta,f as texts};