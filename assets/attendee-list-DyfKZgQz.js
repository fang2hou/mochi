import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$l as t,Ji as n,Wd as r,Yi as i,b as a,lu as o,x as s}from"./index-CdAl2mnB.js";import{t as c}from"./attendee-list-CkDLq2gL.js";var l=e(r(),1),u=o(),d={title:{ja:`参加者リスト`,zh:`参会人列表`,en:`Attendee list`},group:`time`},f=i({ja:{before:`招待を送る前の確認`,beforeNote:`空いている人は控えめに表示し、busy、off、nightの状態だけを目立たせます。`,answers:`出欠の回答状況`,answersNote:`状態が変わるとその場で切り替わり、スクリーンリーダーにも読み上げられます。`,note:`一言添えられた回答`,noteNote:`noteを渡すと、都市名と現地時刻の代わりにメッセージを表示します。`,again:`再確認`,priya:`佐藤 美咲`,grace:`鈴木 健太`,daniel:`高橋 直樹`,mateo:`渡辺 遥`,here:`東京`,london:`サンフランシスコ`,tokyo:`ベルリン`,hereTime:`火 15:00`,londonTime:`月 22:00`,tokyoTime:`火 07:00`,leaves:`前半30分しか出られません`},zh:{before:`发出邀请前`,beforeNote:`有空的成员保持弱化，busy、off 和 night 会醒目提示。`,answers:`实时更新回复`,answersNote:`新状态在原位置渐显切换，并向屏幕阅读器播报。`,note:`附带留言的回复`,noteNote:`传入 note 后会取代城市与当地时间。`,again:`再发一次`,priya:`林知夏`,grace:`周雯`,daniel:`陈宇航`,mateo:`顾言`,here:`上海`,london:`旧金山`,tokyo:`柏林`,hereTime:`周二 14:00`,londonTime:`周一 22:00`,tokyoTime:`周二 07:00`,leaves:`半小时后我得先走`},en:{before:`Before sending invites`,beforeNote:`Available attendees stay quiet so busy, off, and night stand out.`,answers:`Incoming responses`,answersNote:`Status changes fade in and are announced to screen readers.`,note:`Response with a note`,noteNote:`When set, note replaces the attendee’s city and local time.`,again:`Ask again`,priya:`Priya Shah`,grace:`Grace Miller`,daniel:`Daniel Brooks`,mateo:`Mateo Reyes`,here:`New York`,london:`London`,tokyo:`Tokyo`,hereTime:`Tue 17:00`,londonTime:`Tue 22:00`,tokyoTime:`Wed 07:00`,leaves:`I need to leave after 30 minutes`}},`attendee-list.texts`);function p(){let e=n(f);return(0,u.jsx)(c,{style:{width:360},people:[{id:`priya`,name:e.priya,place:e.here,time:e.hereTime,state:`free`},{id:`grace`,name:e.grace,place:e.here,time:e.hereTime,state:`busy`},{id:`daniel`,name:e.daniel,place:e.tokyo,time:e.tokyoTime,state:`off`},{id:`mateo`,name:e.mateo,face:`yuzu`,place:e.london,time:e.londonTime,state:`night`}]})}function m(){let e=n(f),[r,i]=(0,l.useState)(0);return(0,l.useEffect)(()=>{if(r===3)return;let e=window.setTimeout(()=>i(r+1),1200);return()=>window.clearTimeout(e)},[r]),(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:360},children:[(0,u.jsx)(c,{people:[{id:`priya`,name:e.priya,state:r>0?`accepted`:`waiting`},{id:`grace`,name:e.grace,state:r>1?`accepted`:`waiting`},{id:`mateo`,name:e.mateo,face:`yuzu`,state:r>2?`accepted`:`waiting`}]}),(0,u.jsx)(t,{tone:`quiet`,onClick:()=>i(0),style:{justifySelf:`start`},children:e.again})]})}function h(){let e=n(f);return(0,u.jsx)(c,{style:{width:360},people:[{id:`grace`,name:e.grace,state:`accepted`},{id:`daniel`,name:e.daniel,state:`declined`,note:e.leaves}]})}function g(){let e=n(f);return(0,u.jsxs)(s,{children:[(0,u.jsx)(a,{id:`before-sending`,code:{ja:`import { AttendeeList } from "./ui/attendee-list";

export function BeforeSending() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        {
          id: "priya",
          name: "佐藤 美咲",
          place: "東京",
          time: "火 15:00",
          state: "free",
        },
        {
          id: "grace",
          name: "鈴木 健太",
          place: "東京",
          time: "火 15:00",
          state: "busy",
        },
        {
          id: "daniel",
          name: "高橋 直樹",
          place: "ベルリン",
          time: "火 07:00",
          state: "off",
        },
        {
          id: "mateo",
          name: "渡辺 遥",
          face: "yuzu",
          place: "サンフランシスコ",
          time: "月 22:00",
          state: "night",
        },
      ]}
    />
  );
}`,zh:`import { AttendeeList } from "./ui/attendee-list";

export function BeforeSending() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        {
          id: "priya",
          name: "林知夏",
          place: "上海",
          time: "周二 14:00",
          state: "free",
        },
        {
          id: "grace",
          name: "周雯",
          place: "上海",
          time: "周二 14:00",
          state: "busy",
        },
        {
          id: "daniel",
          name: "陈宇航",
          place: "柏林",
          time: "周二 07:00",
          state: "off",
        },
        {
          id: "mateo",
          name: "顾言",
          face: "yuzu",
          place: "旧金山",
          time: "周一 22:00",
          state: "night",
        },
      ]}
    />
  );
}`,en:`import { AttendeeList } from "./ui/attendee-list";

export function BeforeSending() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        {
          id: "priya",
          name: "Priya Shah",
          place: "New York",
          time: "Tue 17:00",
          state: "free",
        },
        {
          id: "grace",
          name: "Grace Miller",
          place: "New York",
          time: "Tue 17:00",
          state: "busy",
        },
        {
          id: "daniel",
          name: "Daniel Brooks",
          place: "Tokyo",
          time: "Wed 07:00",
          state: "off",
        },
        {
          id: "mateo",
          name: "Mateo Reyes",
          face: "yuzu",
          place: "London",
          time: "Tue 22:00",
          state: "night",
        },
      ]}
    />
  );
}`,key:`attendee-list.code.before-sending`},needs:{parts:[],packages:[]},title:e.before,note:e.beforeNote,of:p}),(0,u.jsx)(a,{id:`answers`,code:{ja:`import { useEffect, useState } from "react";
import { AttendeeList } from "./ui/attendee-list";
import { Button } from "./ui/button";

export function Answers() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count === 3) return undefined;
    const timer = window.setTimeout(() => setCount(count + 1), 1200);
    return () => window.clearTimeout(timer);
  }, [count]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <AttendeeList
        people={[
          {
            id: "priya",
            name: "佐藤 美咲",
            state: count > 0 ? "accepted" : "waiting",
          },
          {
            id: "grace",
            name: "鈴木 健太",
            state: count > 1 ? "accepted" : "waiting",
          },
          {
            id: "mateo",
            name: "渡辺 遥",
            face: "yuzu",
            state: count > 2 ? "accepted" : "waiting",
          },
        ]}
      />
      <Button
        tone="quiet"
        onClick={() => setCount(0)}
        style={{ justifySelf: "start" }}
      >
        再確認
      </Button>
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { AttendeeList } from "./ui/attendee-list";
import { Button } from "./ui/button";

export function Answers() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count === 3) return undefined;
    const timer = window.setTimeout(() => setCount(count + 1), 1200);
    return () => window.clearTimeout(timer);
  }, [count]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <AttendeeList
        people={[
          {
            id: "priya",
            name: "林知夏",
            state: count > 0 ? "accepted" : "waiting",
          },
          {
            id: "grace",
            name: "周雯",
            state: count > 1 ? "accepted" : "waiting",
          },
          {
            id: "mateo",
            name: "顾言",
            face: "yuzu",
            state: count > 2 ? "accepted" : "waiting",
          },
        ]}
      />
      <Button
        tone="quiet"
        onClick={() => setCount(0)}
        style={{ justifySelf: "start" }}
      >
        再发一次
      </Button>
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { AttendeeList } from "./ui/attendee-list";
import { Button } from "./ui/button";

export function Answers() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count === 3) return undefined;
    const timer = window.setTimeout(() => setCount(count + 1), 1200);
    return () => window.clearTimeout(timer);
  }, [count]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <AttendeeList
        people={[
          {
            id: "priya",
            name: "Priya Shah",
            state: count > 0 ? "accepted" : "waiting",
          },
          {
            id: "grace",
            name: "Grace Miller",
            state: count > 1 ? "accepted" : "waiting",
          },
          {
            id: "mateo",
            name: "Mateo Reyes",
            face: "yuzu",
            state: count > 2 ? "accepted" : "waiting",
          },
        ]}
      />
      <Button
        tone="quiet"
        onClick={() => setCount(0)}
        style={{ justifySelf: "start" }}
      >
        Ask again
      </Button>
    </div>
  );
}`,key:`attendee-list.code.answers`},needs:{parts:[],packages:[]},title:e.answers,note:e.answersNote,of:m}),(0,u.jsx)(a,{id:`with-words`,code:{ja:`import { AttendeeList } from "./ui/attendee-list";

export function WithWords() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        { id: "grace", name: "鈴木 健太", state: "accepted" },
        {
          id: "daniel",
          name: "高橋 直樹",
          state: "declined",
          note: "前半30分しか出られません",
        },
      ]}
    />
  );
}`,zh:`import { AttendeeList } from "./ui/attendee-list";

export function WithWords() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        { id: "grace", name: "周雯", state: "accepted" },
        {
          id: "daniel",
          name: "陈宇航",
          state: "declined",
          note: "半小时后我得先走",
        },
      ]}
    />
  );
}`,en:`import { AttendeeList } from "./ui/attendee-list";

export function WithWords() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        { id: "grace", name: "Grace Miller", state: "accepted" },
        {
          id: "daniel",
          name: "Daniel Brooks",
          state: "declined",
          note: "I need to leave after 30 minutes",
        },
      ]}
    />
  );
}`,key:`attendee-list.code.with-words`},needs:{parts:[],packages:[]},title:e.note,note:e.noteNote,of:h})]})}export{g as default,d as meta,f as texts};