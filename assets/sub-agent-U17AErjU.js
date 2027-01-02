import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Kd as t,Xi as n,Yi as r,b as i,eu as a,uu as o,x as s}from"./index-BuHgqjt0.js";import{t as c}from"./sub-agent-S7-Dp0a2.js";var l=e(t(),1),u=o(),d={title:{ja:`サブエージェント`,zh:`子 Agent`,en:`Subagent`},group:`agents`},f=n({ja:{basic:`完了`,basicNote:`完了すると報告を残して1行にまとまり、クリックすると展開できます。`,open:`展開したまま表示`,running:`作業中`,failed:`失敗`,scene:`手分けして調べる`,again:`もう一度再生`,venue:`会場担当`,venueText:`40人が入れる会場を駅の近くで探す`,collecting:`駅から歩いて10分以内の会場を集めています`,collected:`駅から歩いて10分以内の会場を12件集めました`,checking:`3月14日の空き状況を確認しています`,checked:`3月14日に空いている会場を4件に絞りました`,venueResult:`条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。`,lunch:`昼食担当`,lunchText:`昼食の弁当を3社で比べる`,looking:`40個から配達できる店を探しています`,looked:`40個から配達できる店を3社見つけました`,asking:`アレルギー対応を確認しています`,asked:`アレルギー対応を確認しました`,comparing:`1個あたりの値段を比べています`,compared:`1個あたりの値段を比べました`,lunchResult:`3社とも前日の正午まで個数を変更できます。卵と小麦を使わない弁当に対応しているのは1社だけでした。`,material:`資料担当`,materialText:`昨年の参加者アンケートをまとめる`,searched:`共有フォルダを検索しました`,locked:`アンケートの集計ファイルを開けませんでした`,materialResult:`ファイルにパスワードが設定されています。作成者の木下さんにパスワードを確認できれば再開できます。`},zh:{basic:`已完成`,basicNote:`任务完成后收起为一行摘要，点击可展开查看步骤和汇报。`,open:`默认展开`,running:`进行中`,failed:`失败`,scene:`并行执行`,again:`重新播放`,venue:`场地`,venueText:`在地铁站附近找一个能坐 40 人的场地`,collecting:`正在收集离地铁站步行 10 分钟以内的场地`,collected:`找到 12 个离地铁站步行 10 分钟以内的场地`,checking:`正在确认 3 月 14 日是否空闲`,checked:`3 月 14 日空闲的还剩 4 个`,venueResult:`符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。`,lunch:`餐食`,lunchText:`比较三家公司的午餐盒饭`,looking:`正在筛选能送 40 份工作餐的商家`,looked:`找到三家可送 40 份工作餐的商家`,asking:`正在确认能否按忌口备餐`,asked:`确认了三家能否按忌口备餐`,comparing:`正在比较每份的价格`,compared:`比较了每份的价格`,lunchResult:`三家都能在前一天中午前调整份数，只有一家能单做不含鸡蛋和小麦的餐盒。`,material:`资料`,materialText:`整理去年的参会反馈`,searched:`在共享文件夹里找到了反馈表`,locked:`反馈的汇总文件打不开`,materialResult:`文件已加密，向孙晓雯拿到密码后即可继续处理。`},en:{basic:`Done`,basicNote:`Finished subagents show their report and collapse the steps into an expandable row.`,open:`Expanded`,running:`Running`,failed:`Failed`,scene:`Multiple subagents`,again:`Play again`,venue:`Venue`,venueText:`Find a room for 40 people close to the station`,collecting:`Collecting venues within ten minutes of the station`,collected:`Collected 12 venues within ten minutes of the station`,checking:`Checking which are free on March 14`,checked:`Four of them are free on March 14`,venueResult:`Four venues fit. The cheapest is Room 1 at the community center, at $95 for half a day.`,lunch:`Lunch`,lunchText:`Compare boxed lunches from three caterers`,looking:`Looking for caterers who deliver 40 lunches`,looked:`Found three caterers who deliver 40 lunches`,asking:`Asking how they handle allergies`,asked:`Asked how they handle allergies`,comparing:`Comparing the price of each lunch`,compared:`Compared the price of each lunch`,lunchResult:`All three allow headcount changes until noon the day before. Only one offers egg- and wheat-free options.`,material:`Materials`,materialText:`Summarize last year’s feedback forms`,searched:`Found the forms in the shared folder`,locked:`Couldn’t open last year’s feedback file`,materialResult:`The file is password-protected. Emma created it last year and should be able to help.`}},`sub-agent.texts`);function p(){let e=r(f);return(0,u.jsx)(c,{name:e.venue,text:e.venueText,state:`done`,durationMs:8700,steps:[{id:`collect`,state:`done`,text:e.collected,durationMs:3400},{id:`check`,state:`done`,text:e.checked,durationMs:5300}],result:e.venueResult,style:{width:560}})}function m(){let e=r(f);return(0,u.jsx)(c,{defaultOpen:!0,name:e.venue,text:e.venueText,state:`done`,durationMs:8700,result:e.venueResult,style:{width:560}})}function h(){let e=r(f),[t]=(0,l.useState)(()=>Date.now()-4e3);return(0,u.jsx)(c,{name:e.venue,text:e.venueText,state:`running`,since:t,steps:[{id:`collect`,state:`done`,text:e.collected,durationMs:3400},{id:`check`,state:`running`,text:e.checking}],style:{width:560}})}function g(){let e=r(f);return(0,u.jsx)(c,{name:e.material,text:e.materialText,state:`failed`,durationMs:6100,steps:[{id:`search`,state:`done`,text:e.searched},{id:`open`,state:`failed`,text:e.locked}],result:e.materialResult,style:{width:560}})}function _(){let e=r(f),[t,n]=(0,l.useState)(0),[i,o]=(0,l.useState)(Date.now);return(0,l.useEffect)(()=>{if(t===3)return;let e=window.setTimeout(()=>n(t+1),2e3);return()=>window.clearTimeout(e)},[t]),(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,u.jsx)(a,{tone:`quiet`,size:`compact`,onClick:()=>{n(0),o(Date.now())},children:e.again}),(0,u.jsx)(c,{style:{justifySelf:`stretch`},name:e.venue,text:e.venueText,state:t<2?`running`:`done`,since:i,durationMs:t<2?void 0:4e3,steps:[{id:`collect`,state:t<1?`running`:`done`,text:t<1?e.collecting:e.collected},{id:`check`,state:t<1?`waiting`:t<2?`running`:`done`,text:t<2?e.checking:e.checked}],result:t<2?void 0:e.venueResult},`venue-${i}`),(0,u.jsx)(c,{style:{justifySelf:`stretch`},name:e.lunch,text:e.lunchText,state:t<3?`running`:`done`,since:i,durationMs:t<3?void 0:6e3,steps:[{id:`look`,state:t<2?`running`:`done`,text:t<2?e.looking:e.looked},{id:`ask`,state:t<1?`waiting`:t<2?`running`:`done`,text:t<2?e.asking:e.asked},{id:`compare`,state:t<2?`waiting`:t<3?`running`:`done`,text:t<3?e.comparing:e.compared}],result:t<3?void 0:e.lunchResult},`lunch-${i}`)]})}function v(){let e=r(f);return(0,u.jsxs)(s,{children:[(0,u.jsx)(i,{id:`basic`,code:{ja:`import { Subagent } from "./ui/sub-agent";

export function Basic() {
  return (
    <Subagent
      name="会場担当"
      text="40人が入れる会場を駅の近くで探す"
      state="done"
      durationMs={8700}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "駅から歩いて10分以内の会場を12件集めました",
          durationMs: 3400,
        },
        {
          id: "check",
          state: "done",
          text: "3月14日に空いている会場を4件に絞りました",
          durationMs: 5300,
        },
      ]}
      result="条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Subagent } from "./ui/sub-agent";

export function Basic() {
  return (
    <Subagent
      name="场地"
      text="在地铁站附近找一个能坐 40 人的场地"
      state="done"
      durationMs={8700}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "找到 12 个离地铁站步行 10 分钟以内的场地",
          durationMs: 3400,
        },
        {
          id: "check",
          state: "done",
          text: "3 月 14 日空闲的还剩 4 个",
          durationMs: 5300,
        },
      ]}
      result="符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。"
      style={{ width: 560 }}
    />
  );
}`,en:`import { Subagent } from "./ui/sub-agent";

export function Basic() {
  return (
    <Subagent
      name="Venue"
      text="Find a room for 40 people close to the station"
      state="done"
      durationMs={8700}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "Collected 12 venues within ten minutes of the station",
          durationMs: 3400,
        },
        {
          id: "check",
          state: "done",
          text: "Four of them are free on March 14",
          durationMs: 5300,
        },
      ]}
      result="Four venues fit. The cheapest is Room 1 at the community center, at $95 for half a day."
      style={{ width: 560 }}
    />
  );
}`,key:`sub-agent.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:p}),(0,u.jsx)(i,{id:`held-open`,code:{ja:`import { Subagent } from "./ui/sub-agent";

export function HeldOpen() {
  return (
    <Subagent
      defaultOpen
      name="会場担当"
      text="40人が入れる会場を駅の近くで探す"
      state="done"
      durationMs={8700}
      result="条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Subagent } from "./ui/sub-agent";

export function HeldOpen() {
  return (
    <Subagent
      defaultOpen
      name="场地"
      text="在地铁站附近找一个能坐 40 人的场地"
      state="done"
      durationMs={8700}
      result="符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。"
      style={{ width: 560 }}
    />
  );
}`,en:`import { Subagent } from "./ui/sub-agent";

export function HeldOpen() {
  return (
    <Subagent
      defaultOpen
      name="Venue"
      text="Find a room for 40 people close to the station"
      state="done"
      durationMs={8700}
      result="Four venues fit. The cheapest is Room 1 at the community center, at $95 for half a day."
      style={{ width: 560 }}
    />
  );
}`,key:`sub-agent.code.held-open`},needs:{parts:[],packages:[]},title:e.open,of:m}),(0,u.jsx)(i,{id:`running`,code:{ja:`import { useState } from "react";
import { Subagent } from "./ui/sub-agent";

export function Running() {
  const [since] = useState(() => Date.now() - 4000);
  return (
    <Subagent
      name="会場担当"
      text="40人が入れる会場を駅の近くで探す"
      state="running"
      since={since}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "駅から歩いて10分以内の会場を12件集めました",
          durationMs: 3400,
        },
        {
          id: "check",
          state: "running",
          text: "3月14日の空き状況を確認しています",
        },
      ]}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { useState } from "react";
import { Subagent } from "./ui/sub-agent";

export function Running() {
  const [since] = useState(() => Date.now() - 4000);
  return (
    <Subagent
      name="场地"
      text="在地铁站附近找一个能坐 40 人的场地"
      state="running"
      since={since}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "找到 12 个离地铁站步行 10 分钟以内的场地",
          durationMs: 3400,
        },
        { id: "check", state: "running", text: "正在确认 3 月 14 日是否空闲" },
      ]}
      style={{ width: 560 }}
    />
  );
}`,en:`import { useState } from "react";
import { Subagent } from "./ui/sub-agent";

export function Running() {
  const [since] = useState(() => Date.now() - 4000);
  return (
    <Subagent
      name="Venue"
      text="Find a room for 40 people close to the station"
      state="running"
      since={since}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "Collected 12 venues within ten minutes of the station",
          durationMs: 3400,
        },
        {
          id: "check",
          state: "running",
          text: "Checking which are free on March 14",
        },
      ]}
      style={{ width: 560 }}
    />
  );
}`,key:`sub-agent.code.running`},needs:{parts:[],packages:[]},title:e.running,of:h}),(0,u.jsx)(i,{id:`failed`,code:{ja:`import { Subagent } from "./ui/sub-agent";

export function Failed() {
  return (
    <Subagent
      name="資料担当"
      text="昨年の参加者アンケートをまとめる"
      state="failed"
      durationMs={6100}
      steps={[
        { id: "search", state: "done", text: "共有フォルダを検索しました" },
        {
          id: "open",
          state: "failed",
          text: "アンケートの集計ファイルを開けませんでした",
        },
      ]}
      result="ファイルにパスワードが設定されています。作成者の木下さんにパスワードを確認できれば再開できます。"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Subagent } from "./ui/sub-agent";

export function Failed() {
  return (
    <Subagent
      name="资料"
      text="整理去年的参会反馈"
      state="failed"
      durationMs={6100}
      steps={[
        { id: "search", state: "done", text: "在共享文件夹里找到了反馈表" },
        { id: "open", state: "failed", text: "反馈的汇总文件打不开" },
      ]}
      result="文件已加密，向孙晓雯拿到密码后即可继续处理。"
      style={{ width: 560 }}
    />
  );
}`,en:`import { Subagent } from "./ui/sub-agent";

export function Failed() {
  return (
    <Subagent
      name="Materials"
      text="Summarize last year’s feedback forms"
      state="failed"
      durationMs={6100}
      steps={[
        {
          id: "search",
          state: "done",
          text: "Found the forms in the shared folder",
        },
        {
          id: "open",
          state: "failed",
          text: "Couldn’t open last year’s feedback file",
        },
      ]}
      result="The file is password-protected. Emma created it last year and should be able to help."
      style={{ width: 560 }}
    />
  );
}`,key:`sub-agent.code.failed`},needs:{parts:[],packages:[]},title:e.failed,of:g}),(0,u.jsx)(i,{id:`team`,code:{ja:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Subagent } from "./ui/sub-agent";

export function Team() {
  const [step, setStep] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (step === 3) return undefined;
    const timer = window.setTimeout(() => setStep(step + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [step]);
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
          setStep(0);
          setSince(Date.now());
        }}
      >
        もう一度再生
      </Button>
      <Subagent
        key={\`venue-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="会場担当"
        text="40人が入れる会場を駅の近くで探す"
        state={step < 2 ? "running" : "done"}
        since={since}
        durationMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text:
              step < 1
                ? "駅から歩いて10分以内の会場を集めています"
                : "駅から歩いて10分以内の会場を12件集めました",
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "3月14日の空き状況を確認しています"
                : "3月14日に空いている会場を4件に絞りました",
          },
        ]}
        result={
          step < 2
            ? undefined
            : "条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。"
        }
      />
      <Subagent
        key={\`lunch-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="昼食担当"
        text="昼食の弁当を3社で比べる"
        state={step < 3 ? "running" : "done"}
        since={since}
        durationMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text:
              step < 2
                ? "40個から配達できる店を探しています"
                : "40個から配達できる店を3社見つけました",
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "アレルギー対応を確認しています"
                : "アレルギー対応を確認しました",
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text:
              step < 3
                ? "1個あたりの値段を比べています"
                : "1個あたりの値段を比べました",
          },
        ]}
        result={
          step < 3
            ? undefined
            : "3社とも前日の正午まで個数を変更できます。卵と小麦を使わない弁当に対応しているのは1社だけでした。"
        }
      />
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Subagent } from "./ui/sub-agent";

export function Team() {
  const [step, setStep] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (step === 3) return undefined;
    const timer = window.setTimeout(() => setStep(step + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [step]);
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
          setStep(0);
          setSince(Date.now());
        }}
      >
        重新播放
      </Button>
      <Subagent
        key={\`venue-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="场地"
        text="在地铁站附近找一个能坐 40 人的场地"
        state={step < 2 ? "running" : "done"}
        since={since}
        durationMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text:
              step < 1
                ? "正在收集离地铁站步行 10 分钟以内的场地"
                : "找到 12 个离地铁站步行 10 分钟以内的场地",
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "正在确认 3 月 14 日是否空闲"
                : "3 月 14 日空闲的还剩 4 个",
          },
        ]}
        result={
          step < 2
            ? undefined
            : "符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。"
        }
      />
      <Subagent
        key={\`lunch-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="餐食"
        text="比较三家公司的午餐盒饭"
        state={step < 3 ? "running" : "done"}
        since={since}
        durationMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text:
              step < 2
                ? "正在筛选能送 40 份工作餐的商家"
                : "找到三家可送 40 份工作餐的商家",
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2 ? "正在确认能否按忌口备餐" : "确认了三家能否按忌口备餐",
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text: step < 3 ? "正在比较每份的价格" : "比较了每份的价格",
          },
        ]}
        result={
          step < 3
            ? undefined
            : "三家都能在前一天中午前调整份数，只有一家能单做不含鸡蛋和小麦的餐盒。"
        }
      />
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Subagent } from "./ui/sub-agent";

export function Team() {
  const [step, setStep] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (step === 3) return undefined;
    const timer = window.setTimeout(() => setStep(step + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [step]);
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
          setStep(0);
          setSince(Date.now());
        }}
      >
        Play again
      </Button>
      <Subagent
        key={\`venue-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="Venue"
        text="Find a room for 40 people close to the station"
        state={step < 2 ? "running" : "done"}
        since={since}
        durationMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text:
              step < 1
                ? "Collecting venues within ten minutes of the station"
                : "Collected 12 venues within ten minutes of the station",
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "Checking which are free on March 14"
                : "Four of them are free on March 14",
          },
        ]}
        result={
          step < 2
            ? undefined
            : "Four venues fit. The cheapest is Room 1 at the community center, at $95 for half a day."
        }
      />
      <Subagent
        key={\`lunch-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="Lunch"
        text="Compare boxed lunches from three caterers"
        state={step < 3 ? "running" : "done"}
        since={since}
        durationMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text:
              step < 2
                ? "Looking for caterers who deliver 40 lunches"
                : "Found three caterers who deliver 40 lunches",
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "Asking how they handle allergies"
                : "Asked how they handle allergies",
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text:
              step < 3
                ? "Comparing the price of each lunch"
                : "Compared the price of each lunch",
          },
        ]}
        result={
          step < 3
            ? undefined
            : "All three allow headcount changes until noon the day before. Only one offers egg- and wheat-free options."
        }
      />
    </div>
  );
}`,key:`sub-agent.code.team`},needs:{parts:[],packages:[]},title:e.scene,of:_})]})}export{v as default,d as meta,f as texts};