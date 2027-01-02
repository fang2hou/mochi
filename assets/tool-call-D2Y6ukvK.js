import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Kd as t,Sd as n,Wd as r,Xi as i,Yi as a,b as o,eu as s,uu as c,x as l}from"./index-BuHgqjt0.js";import{t as u}from"./calendar-search-BQMUKR7k.js";import{t as d}from"./tool-call-Bf9gw_ma.js";var f={name:`book-user`,size:24,node:[[`path`,{d:`M15 13a3 3 0 1 0-6 0`,key:`10j68g`}],[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`,key:`k3hazp`}],[`circle`,{cx:`12`,cy:`8`,r:`2`,key:`1822b1`}]]};f.node;var p=r(f),m=e(t(),1),h=c(),g={title:{ja:`ツール呼び出し`,zh:`工具调用`,en:`Tool call`},group:`agents`},_=i({ja:{done:`完了`,doneNote:`クリックすると展開し、入力と結果を確認できます。`,running:`実行中`,failed:`失敗`,failedNote:`失敗時は自動で展開し、エラー内容を表示します。`,simple:`1行表示`,scene:`実行から完了まで`,again:`もう一度再生`,looking:`来週の会議室の空きを調べています`,looked:`来週の会議室の空きを調べました`,daysLabel:`期間`,days:`1月5日（月）から9日（金）`,peopleLabel:`人数`,people:`8人以上`,timeLabel:`時間帯`,time:`13:00から17:00`,free:`水曜の13時から17時まで大会議室が空いています。ほかの部屋は定員が足りません。`,contacts:`取引先の連絡先を顧客台帳で調べました`,companyLabel:`会社名`,company:`みなと工業`,departmentLabel:`部署`,department:`購買部`,found:`購買部の窓口は中井さんです。電話は平日の10時以降がつながりやすいとのことです。`,mail:`中井さんにメールを送れませんでした`,toLabel:`宛先`,to:`みなと工業 購買部 中井様`,subjectLabel:`件名`,subject:`お見積もりの有効期限について`,refused:`添付ファイルが25MBを超えているため、送信先のメールサーバーに拒否されました。`},zh:{done:`已完成`,doneNote:`点击可展开查看传入参数和返回结果。`,running:`进行中`,failed:`失败`,failedNote:`调用失败时自动展开错误信息。`,simple:`单行展示`,scene:`完整调用过程`,again:`重新播放`,looking:`正在查询下周会议室的空闲时间`,looked:`查好了下周会议室的空闲时间`,daysLabel:`日期`,days:`1月5日（周一）至9日（周五）`,peopleLabel:`人数`,people:`8 人以上`,timeLabel:`时段`,time:`13:00 到 17:00`,free:`大会议室周三 13 点到 17 点空闲，其余会议室容量不够。`,contacts:`在客户档案里查到了联系人`,companyLabel:`公司`,company:`海港工业`,departmentLabel:`部门`,department:`采购部`,found:`采购部联系人：周敏（工作日上午 10 点后方便接听电话）。`,mail:`给周敏的邮件没能发出去`,toLabel:`收件人`,to:`海港工业采购部 周敏`,subjectLabel:`主题`,subject:`关于报价的有效期`,refused:`附件超过 25 MB，对方邮件服务器拒收。`},en:{done:`Done`,doneNote:`Click a completed call to inspect its input and result.`,running:`Running`,failed:`Failed`,failedNote:`Failed calls expand automatically so the error is visible right away.`,simple:`Without details`,scene:`Running to completion`,again:`Play again`,looking:`Checking available meeting rooms for next week`,looked:`Checked available meeting rooms for next week`,daysLabel:`Days`,days:`Mon, Jan 5 to Fri, Jan 9`,peopleLabel:`People`,people:`8 or more`,timeLabel:`Time`,time:`1:00 PM to 5:00 PM`,free:`The large room is open Wednesday from 1:00 PM to 5:00 PM. Other rooms are too small.`,contacts:`Looked up contact in customer records`,companyLabel:`Company`,company:`Harbor Works`,departmentLabel:`Department`,department:`Purchasing`,found:`Your purchasing contact is Helen Marsh. She’s easiest to reach by phone after 10:00 AM.`,mail:`Couldn’t send email to Helen Marsh`,toLabel:`To`,to:`Helen Marsh, Harbor Works`,subjectLabel:`Subject`,subject:`Your Harbor Works quote`,refused:`The attachment exceeds 25 MB and was rejected by their mail server.`}},`tool-call.texts`);function v(){let e=a(_);return(0,h.jsx)(d,{icon:p,state:`done`,text:e.contacts,durationMs:1400,input:[[e.companyLabel,e.company],[e.departmentLabel,e.department]],output:e.found,style:{width:560}})}function y(){let e=a(_);return(0,h.jsx)(d,{state:`done`,text:e.looked,durationMs:3200})}function b(){let e=a(_),[t]=(0,m.useState)(()=>Date.now()-2e3);return(0,h.jsx)(d,{defaultOpen:!0,icon:u,state:`running`,text:e.looking,since:t,input:[[e.daysLabel,e.days],[e.peopleLabel,e.people],[e.timeLabel,e.time]],style:{width:560}})}function x(){let e=a(_);return(0,h.jsx)(d,{icon:n,state:`failed`,text:e.mail,durationMs:5200,input:[[e.toLabel,e.to],[e.subjectLabel,e.subject]],error:e.refused,style:{width:560}})}function S(){let e=a(_),[t,n]=(0,m.useState)(!1),[r,i]=(0,m.useState)(Date.now);return(0,m.useEffect)(()=>{if(t)return;let e=window.setTimeout(()=>n(!0),3200);return()=>window.clearTimeout(e)},[t]),(0,h.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,h.jsx)(s,{tone:`quiet`,size:`compact`,onClick:()=>{n(!1),i(Date.now())},children:e.again}),(0,h.jsx)(d,{icon:u,state:t?`done`:`running`,text:t?e.looked:e.looking,since:r,durationMs:t?3200:void 0,input:[[e.daysLabel,e.days],[e.peopleLabel,e.people],[e.timeLabel,e.time]],output:t?e.free:void 0,style:{justifySelf:`stretch`}},r)]})}function C(){let e=a(_);return(0,h.jsxs)(l,{children:[(0,h.jsx)(o,{id:`done`,code:{ja:`import { BookUser } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Done() {
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text="取引先の連絡先を顧客台帳で調べました"
      durationMs={1400}
      input={[
        ["会社名", "みなと工業"],
        ["部署", "購買部"],
      ]}
      output="購買部の窓口は中井さんです。電話は平日の10時以降がつながりやすいとのことです。"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { BookUser } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Done() {
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text="在客户档案里查到了联系人"
      durationMs={1400}
      input={[
        ["公司", "海港工业"],
        ["部门", "采购部"],
      ]}
      output="采购部联系人：周敏（工作日上午 10 点后方便接听电话）。"
      style={{ width: 560 }}
    />
  );
}`,en:`import { BookUser } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Done() {
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text="Looked up contact in customer records"
      durationMs={1400}
      input={[
        ["Company", "Harbor Works"],
        ["Department", "Purchasing"],
      ]}
      output="Your purchasing contact is Helen Marsh. She’s easiest to reach by phone after 10:00 AM."
      style={{ width: 560 }}
    />
  );
}`,key:`tool-call.code.done`},needs:{parts:[],packages:[]},title:e.done,note:e.doneNote,of:v}),(0,h.jsx)(o,{id:`line-alone`,code:{ja:`import { ToolCall } from "./ui/tool-call";

export function LineAlone() {
  return (
    <ToolCall
      state="done"
      text="来週の会議室の空きを調べました"
      durationMs={3200}
    />
  );
}`,zh:`import { ToolCall } from "./ui/tool-call";

export function LineAlone() {
  return (
    <ToolCall
      state="done"
      text="查好了下周会议室的空闲时间"
      durationMs={3200}
    />
  );
}`,en:`import { ToolCall } from "./ui/tool-call";

export function LineAlone() {
  return (
    <ToolCall
      state="done"
      text="Checked available meeting rooms for next week"
      durationMs={3200}
    />
  );
}`,key:`tool-call.code.line-alone`},needs:{parts:[],packages:[]},title:e.simple,of:y}),(0,h.jsx)(o,{id:`running`,code:{ja:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

export function Running() {
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text="来週の会議室の空きを調べています"
      since={since}
      input={[
        ["期間", "1月5日（月）から9日（金）"],
        ["人数", "8人以上"],
        ["時間帯", "13:00から17:00"],
      ]}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

export function Running() {
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text="正在查询下周会议室的空闲时间"
      since={since}
      input={[
        ["日期", "1月5日（周一）至9日（周五）"],
        ["人数", "8 人以上"],
        ["时段", "13:00 到 17:00"],
      ]}
      style={{ width: 560 }}
    />
  );
}`,en:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

export function Running() {
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text="Checking available meeting rooms for next week"
      since={since}
      input={[
        ["Days", "Mon, Jan 5 to Fri, Jan 9"],
        ["People", "8 or more"],
        ["Time", "1:00 PM to 5:00 PM"],
      ]}
      style={{ width: 560 }}
    />
  );
}`,key:`tool-call.code.running`},needs:{parts:[],packages:[]},title:e.running,of:b}),(0,h.jsx)(o,{id:`failed`,code:{ja:`import { Mail } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Failed() {
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text="中井さんにメールを送れませんでした"
      durationMs={5200}
      input={[
        ["宛先", "みなと工業 購買部 中井様"],
        ["件名", "お見積もりの有効期限について"],
      ]}
      error="添付ファイルが25MBを超えているため、送信先のメールサーバーに拒否されました。"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Mail } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Failed() {
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text="给周敏的邮件没能发出去"
      durationMs={5200}
      input={[
        ["收件人", "海港工业采购部 周敏"],
        ["主题", "关于报价的有效期"],
      ]}
      error="附件超过 25 MB，对方邮件服务器拒收。"
      style={{ width: 560 }}
    />
  );
}`,en:`import { Mail } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Failed() {
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text="Couldn’t send email to Helen Marsh"
      durationMs={5200}
      input={[
        ["To", "Helen Marsh, Harbor Works"],
        ["Subject", "Your Harbor Works quote"],
      ]}
      error="The attachment exceeds 25 MB and was rejected by their mail server."
      style={{ width: 560 }}
    />
  );
}`,key:`tool-call.code.failed`},needs:{parts:[],packages:[]},title:e.failed,note:e.failedNote,of:x}),(0,h.jsx)(o,{id:`lookup`,code:{ja:`import { CalendarSearch } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ToolCall } from "./ui/tool-call";

export function Lookup() {
  const [done, setDone] = useState(false);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setDone(true), 3200);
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
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(false);
          setSince(Date.now());
        }}
      >
        もう一度再生
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={
          done
            ? "来週の会議室の空きを調べました"
            : "来週の会議室の空きを調べています"
        }
        since={since}
        durationMs={done ? 3200 : undefined}
        input={[
          ["期間", "1月5日（月）から9日（金）"],
          ["人数", "8人以上"],
          ["時間帯", "13:00から17:00"],
        ]}
        output={
          done
            ? "水曜の13時から17時まで大会議室が空いています。ほかの部屋は定員が足りません。"
            : undefined
        }
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`,zh:`import { CalendarSearch } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ToolCall } from "./ui/tool-call";

export function Lookup() {
  const [done, setDone] = useState(false);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setDone(true), 3200);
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
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(false);
          setSince(Date.now());
        }}
      >
        重新播放
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={
          done ? "查好了下周会议室的空闲时间" : "正在查询下周会议室的空闲时间"
        }
        since={since}
        durationMs={done ? 3200 : undefined}
        input={[
          ["日期", "1月5日（周一）至9日（周五）"],
          ["人数", "8 人以上"],
          ["时段", "13:00 到 17:00"],
        ]}
        output={
          done
            ? "大会议室周三 13 点到 17 点空闲，其余会议室容量不够。"
            : undefined
        }
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`,en:`import { CalendarSearch } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ToolCall } from "./ui/tool-call";

export function Lookup() {
  const [done, setDone] = useState(false);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setDone(true), 3200);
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
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(false);
          setSince(Date.now());
        }}
      >
        Play again
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={
          done
            ? "Checked available meeting rooms for next week"
            : "Checking available meeting rooms for next week"
        }
        since={since}
        durationMs={done ? 3200 : undefined}
        input={[
          ["Days", "Mon, Jan 5 to Fri, Jan 9"],
          ["People", "8 or more"],
          ["Time", "1:00 PM to 5:00 PM"],
        ]}
        output={
          done
            ? "The large room is open Wednesday from 1:00 PM to 5:00 PM. Other rooms are too small."
            : undefined
        }
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`,key:`tool-call.code.lookup`},needs:{parts:[],packages:[]},title:e.scene,of:S})]})}export{C as default,g as meta,_ as texts};