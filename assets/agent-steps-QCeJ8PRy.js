import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,Kt as i,Ul as a,b as o,qi as s,qt as c,y as l}from"./index-CTq0M_w3.js";import{n as u}from"./code-block-Mg_5MzU5.js";var d=e(n(),1),f=t(),p={title:{ja:`エージェントの実行ログ`,zh:`Agent 执行记录`,en:`Agent activity log`},group:`agents`},m=r({ja:{basic:`完了したステップ`,basicNote:`1行にまとまり、クリックすると各ステップを展開できます。`,running:`作業中`,failed:`失敗`,list:`ステップの一覧`,listNote:`カードなど、すでに見出しがある枠の中に並べるときに使います。`,scene:`実行から完了まで`,again:`もう一度再生`,export:`11月分の請求書を出力しました`,compare:`入金記録と1件ずつ照合しました`,comparing:`入金記録と1件ずつ照合しています`,find:`支払期日を過ぎた請求書を3件見つけました`,finding:`支払期日を過ぎた請求書を探しています`,looked:`顧客台帳で取引先の担当者を確認しました`,drafted:`支払いをお願いするメールの下書きを作成しました`,lookup:`取引先ごとの担当者を調べます`,lost:`取引先ごとの担当者を調べられませんでした`,draft:`支払いをお願いするメールの下書きを作成します`,found:`請求書は全部で128件あり、そのうち125件は入金を確認できました。残りの3件は、期日を30日以上過ぎています。`,noAccess:`顧客台帳の閲覧権限がありません。管理者に権限を申請すると、ここから再開できます。`},zh:{basic:`已完成`,basicNote:`完成后自动收起为一行，点击可展开查看步骤。`,running:`进行中`,failed:`失败`,list:`只显示步骤列表`,listNote:`适合外层容器已经有标题的场景。`,scene:`完整运行过程`,again:`重新播放`,export:`导出了 11 月的发票`,compare:`逐笔核对了到账记录`,comparing:`正在逐笔核对到账记录`,find:`发现有 3 张发票已经逾期`,finding:`正在找出逾期的发票`,looked:`在客户档案里查到了对应联系人`,drafted:`写好了提醒付款的邮件草稿`,lookup:`查询这几家客户的联系人`,lost:`未能查到客户联系人`,draft:`起草提醒付款的邮件`,found:`一共 128 张发票，其中 125 张已经确认到账，剩下 3 张逾期都超过了 30 天。`,noAccess:`没有客户档案的查看权限，联系管理员开通后即可从这一步继续。`},en:{basic:`Completed`,basicNote:`Finished runs collapse to a summary row that expands when clicked.`,running:`Running`,failed:`Failed`,list:`Step list only`,listNote:`Render the step list on its own when the surrounding container already has a header.`,scene:`Live run`,again:`Play again`,export:`Exported November invoices`,compare:`Compared each invoice with received payments`,comparing:`Comparing each invoice with received payments`,find:`Found three overdue invoices`,finding:`Checking for overdue invoices`,looked:`Looked up customer contacts`,drafted:`Drafted a payment reminder email`,lookup:`Look up customer contacts`,lost:`Couldn’t look up customer contacts`,draft:`Draft a payment reminder email`,found:`125 of 128 invoices are paid. The remaining three are over 30 days overdue.`,noAccess:`I don’t have permission to view customer records. Once an admin grants access, I can pick up right from here.`}},`agent-steps.texts`);function h(){let e=s(m);return(0,f.jsx)(c,{style:{width:560},durationMs:38e3,steps:[{id:`export`,state:`done`,text:e.export,durationMs:6200,detail:(0,f.jsx)(u,{command:`ledger export invoices --month 2026-11`})},{id:`compare`,state:`done`,text:e.compare,durationMs:14300},{id:`find`,state:`done`,text:e.find,durationMs:4100,detail:e.found},{id:`lookup`,state:`done`,text:e.looked,durationMs:7600},{id:`draft`,state:`done`,text:e.drafted,durationMs:5800}]})}function g(){let e=s(m),[t]=(0,d.useState)(()=>Date.now()-24e3);return(0,f.jsx)(c,{style:{width:560},since:t,steps:[{id:`export`,state:`done`,text:e.export,durationMs:6200},{id:`compare`,state:`running`,text:e.comparing},{id:`lookup`,state:`waiting`,text:e.lookup}]})}function _(){let e=s(m);return(0,f.jsx)(c,{style:{width:560},durationMs:24600,steps:[{id:`export`,state:`done`,text:e.export,durationMs:6200},{id:`lookup`,state:`failed`,text:e.lost,detail:e.noAccess},{id:`draft`,state:`waiting`,text:e.draft}]})}function v(){let e=s(m);return(0,f.jsx)(i,{style:{width:560},steps:[{id:`export`,state:`done`,text:e.export,durationMs:6200},{id:`compare`,state:`running`,text:e.comparing},{id:`draft`,state:`waiting`,text:e.draft}]})}function y(){let e=s(m),[t,n]=(0,d.useState)(0),[r,i]=(0,d.useState)(Date.now);(0,d.useEffect)(()=>{if(t===5)return;let e=window.setTimeout(()=>n(t+1),1700);return()=>window.clearTimeout(e)},[t]);let o=e=>e<t?`done`:e===t?`running`:`waiting`;return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,f.jsx)(a,{tone:`quiet`,size:`compact`,onClick:()=>{n(0),i(Date.now())},children:e.again}),(0,f.jsx)(c,{style:{justifySelf:`stretch`},since:r,durationMs:t===5?8500:void 0,steps:[{id:`export`,state:o(0),text:e.export},{id:`compare`,state:o(1),text:t>1?e.compare:e.comparing},{id:`find`,state:o(2),text:t>2?e.find:e.finding},{id:`lookup`,state:o(3),text:t>3?e.looked:e.lookup},{id:`draft`,state:o(4),text:t>4?e.drafted:e.draft}]},r)]})}function b(){let e=s(m);return(0,f.jsxs)(o,{children:[(0,f.jsx)(l,{id:`basic`,code:{ja:`import { CodeCommand } from "./ui/code-block";
import { AgentSteps } from "./ui/agent-steps";

export function Basic() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11月分の請求書を出力しました",
          durationMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        {
          id: "compare",
          state: "done",
          text: "入金記録と1件ずつ照合しました",
          durationMs: 14_300,
        },
        {
          id: "find",
          state: "done",
          text: "支払期日を過ぎた請求書を3件見つけました",
          durationMs: 4100,
          detail:
            "請求書は全部で128件あり、そのうち125件は入金を確認できました。残りの3件は、期日を30日以上過ぎています。",
        },
        {
          id: "lookup",
          state: "done",
          text: "顧客台帳で取引先の担当者を確認しました",
          durationMs: 7600,
        },
        {
          id: "draft",
          state: "done",
          text: "支払いをお願いするメールの下書きを作成しました",
          durationMs: 5800,
        },
      ]}
    />
  );
}`,zh:`import { CodeCommand } from "./ui/code-block";
import { AgentSteps } from "./ui/agent-steps";

export function Basic() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: "导出了 11 月的发票",
          durationMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        {
          id: "compare",
          state: "done",
          text: "逐笔核对了到账记录",
          durationMs: 14_300,
        },
        {
          id: "find",
          state: "done",
          text: "发现有 3 张发票已经逾期",
          durationMs: 4100,
          detail:
            "一共 128 张发票，其中 125 张已经确认到账，剩下 3 张逾期都超过了 30 天。",
        },
        {
          id: "lookup",
          state: "done",
          text: "在客户档案里查到了对应联系人",
          durationMs: 7600,
        },
        {
          id: "draft",
          state: "done",
          text: "写好了提醒付款的邮件草稿",
          durationMs: 5800,
        },
      ]}
    />
  );
}`,en:`import { CodeCommand } from "./ui/code-block";
import { AgentSteps } from "./ui/agent-steps";

export function Basic() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Exported November invoices",
          durationMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        {
          id: "compare",
          state: "done",
          text: "Compared each invoice with received payments",
          durationMs: 14_300,
        },
        {
          id: "find",
          state: "done",
          text: "Found three overdue invoices",
          durationMs: 4100,
          detail:
            "125 of 128 invoices are paid. The remaining three are over 30 days overdue.",
        },
        {
          id: "lookup",
          state: "done",
          text: "Looked up customer contacts",
          durationMs: 7600,
        },
        {
          id: "draft",
          state: "done",
          text: "Drafted a payment reminder email",
          durationMs: 5800,
        },
      ]}
    />
  );
}`,key:`agent-steps.code.basic`},needs:{parts:[`code-block`],packages:[]},title:e.basic,note:e.basicNote,of:h}),(0,f.jsx)(l,{id:`running`,code:{ja:`import { useState } from "react";
import { AgentSteps } from "./ui/agent-steps";

export function Running() {
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <AgentSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11月分の請求書を出力しました",
          durationMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "入金記録と1件ずつ照合しています",
        },
        {
          id: "lookup",
          state: "waiting",
          text: "取引先ごとの担当者を調べます",
        },
      ]}
    />
  );
}`,zh:`import { useState } from "react";
import { AgentSteps } from "./ui/agent-steps";

export function Running() {
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <AgentSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        {
          id: "export",
          state: "done",
          text: "导出了 11 月的发票",
          durationMs: 6200,
        },
        { id: "compare", state: "running", text: "正在逐笔核对到账记录" },
        { id: "lookup", state: "waiting", text: "查询这几家客户的联系人" },
      ]}
    />
  );
}`,en:`import { useState } from "react";
import { AgentSteps } from "./ui/agent-steps";

export function Running() {
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <AgentSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Exported November invoices",
          durationMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "Comparing each invoice with received payments",
        },
        { id: "lookup", state: "waiting", text: "Look up customer contacts" },
      ]}
    />
  );
}`,key:`agent-steps.code.running`},needs:{parts:[],packages:[]},title:e.running,of:g}),(0,f.jsx)(l,{id:`failed`,code:{ja:`import { AgentSteps } from "./ui/agent-steps";

export function Failed() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={24_600}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11月分の請求書を出力しました",
          durationMs: 6200,
        },
        {
          id: "lookup",
          state: "failed",
          text: "取引先ごとの担当者を調べられませんでした",
          detail:
            "顧客台帳の閲覧権限がありません。管理者に権限を申請すると、ここから再開できます。",
        },
        {
          id: "draft",
          state: "waiting",
          text: "支払いをお願いするメールの下書きを作成します",
        },
      ]}
    />
  );
}`,zh:`import { AgentSteps } from "./ui/agent-steps";

export function Failed() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={24_600}
      steps={[
        {
          id: "export",
          state: "done",
          text: "导出了 11 月的发票",
          durationMs: 6200,
        },
        {
          id: "lookup",
          state: "failed",
          text: "未能查到客户联系人",
          detail: "没有客户档案的查看权限，联系管理员开通后即可从这一步继续。",
        },
        { id: "draft", state: "waiting", text: "起草提醒付款的邮件" },
      ]}
    />
  );
}`,en:`import { AgentSteps } from "./ui/agent-steps";

export function Failed() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={24_600}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Exported November invoices",
          durationMs: 6200,
        },
        {
          id: "lookup",
          state: "failed",
          text: "Couldn’t look up customer contacts",
          detail:
            "I don’t have permission to view customer records. Once an admin grants access, I can pick up right from here.",
        },
        {
          id: "draft",
          state: "waiting",
          text: "Draft a payment reminder email",
        },
      ]}
    />
  );
}`,key:`agent-steps.code.failed`},needs:{parts:[],packages:[]},title:e.failed,of:_}),(0,f.jsx)(l,{id:`list-only`,code:{ja:`import { AgentStepList } from "./ui/agent-steps";

export function ListOnly() {
  return (
    <AgentStepList
      style={{ width: 560 }}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11月分の請求書を出力しました",
          durationMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "入金記録と1件ずつ照合しています",
        },
        {
          id: "draft",
          state: "waiting",
          text: "支払いをお願いするメールの下書きを作成します",
        },
      ]}
    />
  );
}`,zh:`import { AgentStepList } from "./ui/agent-steps";

export function ListOnly() {
  return (
    <AgentStepList
      style={{ width: 560 }}
      steps={[
        {
          id: "export",
          state: "done",
          text: "导出了 11 月的发票",
          durationMs: 6200,
        },
        { id: "compare", state: "running", text: "正在逐笔核对到账记录" },
        { id: "draft", state: "waiting", text: "起草提醒付款的邮件" },
      ]}
    />
  );
}`,en:`import { AgentStepList } from "./ui/agent-steps";

export function ListOnly() {
  return (
    <AgentStepList
      style={{ width: 560 }}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Exported November invoices",
          durationMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "Comparing each invoice with received payments",
        },
        {
          id: "draft",
          state: "waiting",
          text: "Draft a payment reminder email",
        },
      ]}
    />
  );
}`,key:`agent-steps.code.list-only`},needs:{parts:[],packages:[]},title:e.list,note:e.listNote,of:v}),(0,f.jsx)(l,{id:`at-work`,code:{ja:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { AgentSteps } from "./ui/agent-steps";

export function AtWork() {
  const [done, setDone] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1700);
    return () => window.clearTimeout(timer);
  }, [done]);
  const stateOf = (index: number) =>
    index < done ? "done" : index === done ? "running" : "waiting";
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(0);
          setSince(Date.now());
        }}
      >
        もう一度再生
      </Button>
      <AgentSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        durationMs={done === 5 ? 8500 : undefined}
        steps={[
          {
            id: "export",
            state: stateOf(0),
            text: "11月分の請求書を出力しました",
          },
          {
            id: "compare",
            state: stateOf(1),
            text:
              done > 1
                ? "入金記録と1件ずつ照合しました"
                : "入金記録と1件ずつ照合しています",
          },
          {
            id: "find",
            state: stateOf(2),
            text:
              done > 2
                ? "支払期日を過ぎた請求書を3件見つけました"
                : "支払期日を過ぎた請求書を探しています",
          },
          {
            id: "lookup",
            state: stateOf(3),
            text:
              done > 3
                ? "顧客台帳で取引先の担当者を確認しました"
                : "取引先ごとの担当者を調べます",
          },
          {
            id: "draft",
            state: stateOf(4),
            text:
              done > 4
                ? "支払いをお願いするメールの下書きを作成しました"
                : "支払いをお願いするメールの下書きを作成します",
          },
        ]}
      />
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { AgentSteps } from "./ui/agent-steps";

export function AtWork() {
  const [done, setDone] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1700);
    return () => window.clearTimeout(timer);
  }, [done]);
  const stateOf = (index: number) =>
    index < done ? "done" : index === done ? "running" : "waiting";
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(0);
          setSince(Date.now());
        }}
      >
        重新播放
      </Button>
      <AgentSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        durationMs={done === 5 ? 8500 : undefined}
        steps={[
          { id: "export", state: stateOf(0), text: "导出了 11 月的发票" },
          {
            id: "compare",
            state: stateOf(1),
            text: done > 1 ? "逐笔核对了到账记录" : "正在逐笔核对到账记录",
          },
          {
            id: "find",
            state: stateOf(2),
            text: done > 2 ? "发现有 3 张发票已经逾期" : "正在找出逾期的发票",
          },
          {
            id: "lookup",
            state: stateOf(3),
            text:
              done > 3
                ? "在客户档案里查到了对应联系人"
                : "查询这几家客户的联系人",
          },
          {
            id: "draft",
            state: stateOf(4),
            text: done > 4 ? "写好了提醒付款的邮件草稿" : "起草提醒付款的邮件",
          },
        ]}
      />
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { AgentSteps } from "./ui/agent-steps";

export function AtWork() {
  const [done, setDone] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1700);
    return () => window.clearTimeout(timer);
  }, [done]);
  const stateOf = (index: number) =>
    index < done ? "done" : index === done ? "running" : "waiting";
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(0);
          setSince(Date.now());
        }}
      >
        Play again
      </Button>
      <AgentSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        durationMs={done === 5 ? 8500 : undefined}
        steps={[
          {
            id: "export",
            state: stateOf(0),
            text: "Exported November invoices",
          },
          {
            id: "compare",
            state: stateOf(1),
            text:
              done > 1
                ? "Compared each invoice with received payments"
                : "Comparing each invoice with received payments",
          },
          {
            id: "find",
            state: stateOf(2),
            text:
              done > 2
                ? "Found three overdue invoices"
                : "Checking for overdue invoices",
          },
          {
            id: "lookup",
            state: stateOf(3),
            text:
              done > 3
                ? "Looked up customer contacts"
                : "Look up customer contacts",
          },
          {
            id: "draft",
            state: stateOf(4),
            text:
              done > 4
                ? "Drafted a payment reminder email"
                : "Draft a payment reminder email",
          },
        ]}
      />
    </div>
  );
}`,key:`agent-steps.code.at-work`},needs:{parts:[],packages:[]},title:e.scene,of:y})]})}export{b as default,p as meta,m as texts};