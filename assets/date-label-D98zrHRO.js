import{H as e,Ji as t,Qt as n,S as r,U as i,Yi as a,b as o,do as s,lu as c,x as l}from"./index-CM4ERr-A.js";var u=c(),d={title:{ja:`日付ラベル`,zh:`日期标签`,en:`Date label`},group:`time`},f=a({ja:{basic:`基本`,sizes:`サイズ`,withYear:`年付き`,langs:`多言語表示`,langsNote:``,weekday:`曜日バッジ`,weekdayNote:`同じ言語なら、どの曜日も同じ幅です。`,scene:`予定リスト`,sceneNote:`日付と時刻をそれぞれ独立した列に揃えます。`,first:`新サービスの導入相談`,second:`月次レビュー`,third:`採用計画のすり合わせ`,fourth:`年末のご挨拶`},zh:{basic:`基本用法`,sizes:`尺寸`,withYear:`带年份`,langs:`语言与尺寸`,langsNote:``,weekday:`星期徽标`,weekdayNote:`同一种语言下星期徽标等宽，成列排列时能对齐。`,scene:`会议列表`,sceneNote:``,first:`新系统接入沟通`,second:`月度回顾`,third:`商定招聘计划`,fourth:`年底客户回访`},en:{basic:`Basic`,sizes:`Sizes`,withYear:`With year`,langs:`Languages and sizes`,langsNote:``,weekday:`Aligned weekdays`,weekdayNote:`Every weekday badge has the same width so stacked dates line up.`,scene:`Meeting list`,sceneNote:``,first:`V2 launch kickoff`,second:`Monthly review`,third:`Q2 hiring sync`,fourth:`Year-end wrap-up`}},`date-label.texts`);function p(){let t=new Date(2026,11,7).getTime();return(0,u.jsx)(e,{at:t})}function m(){let t=new Date(2026,11,7).getTime();return(0,u.jsxs)(r,{by:`size`,children:[(0,u.jsx)(e,{at:t,size:`regular`}),(0,u.jsx)(e,{at:t,size:`small`})]})}function h(){let t=new Date(2026,11,7).getTime();return(0,u.jsx)(e,{at:t,year:!0})}function g(){let t=new Date(2026,11,7).getTime();return(0,u.jsxs)(r,{by:`language`,children:[(0,u.jsx)(s,{language:`ja`,children:(0,u.jsx)(`span`,{lang:`ja`,children:(0,u.jsx)(e,{at:t})})}),(0,u.jsx)(s,{language:`zh`,children:(0,u.jsx)(`span`,{lang:`zh`,children:(0,u.jsx)(e,{at:t})})}),(0,u.jsx)(s,{language:`ko`,children:(0,u.jsx)(`span`,{lang:`ko`,children:(0,u.jsx)(e,{at:t})})}),(0,u.jsx)(s,{language:`en`,children:(0,u.jsx)(`span`,{lang:`en`,children:(0,u.jsx)(e,{at:t})})})]})}function _(){return(0,u.jsxs)(r,{by:`language`,wide:!0,children:[(0,u.jsx)(s,{language:`ja`,children:(0,u.jsxs)(`span`,{lang:`ja`,style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,u.jsx)(i,{weekday:0}),(0,u.jsx)(i,{weekday:1}),(0,u.jsx)(i,{weekday:2}),(0,u.jsx)(i,{weekday:3}),(0,u.jsx)(i,{weekday:4}),(0,u.jsx)(i,{weekday:5}),(0,u.jsx)(i,{weekday:6})]})}),(0,u.jsx)(s,{language:`zh`,children:(0,u.jsxs)(`span`,{lang:`zh`,style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,u.jsx)(i,{weekday:0}),(0,u.jsx)(i,{weekday:1}),(0,u.jsx)(i,{weekday:2}),(0,u.jsx)(i,{weekday:3}),(0,u.jsx)(i,{weekday:4}),(0,u.jsx)(i,{weekday:5}),(0,u.jsx)(i,{weekday:6})]})}),(0,u.jsx)(s,{language:`ko`,children:(0,u.jsxs)(`span`,{lang:`ko`,style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,u.jsx)(i,{weekday:0}),(0,u.jsx)(i,{weekday:1}),(0,u.jsx)(i,{weekday:2}),(0,u.jsx)(i,{weekday:3}),(0,u.jsx)(i,{weekday:4}),(0,u.jsx)(i,{weekday:5}),(0,u.jsx)(i,{weekday:6})]})}),(0,u.jsx)(s,{language:`en`,children:(0,u.jsxs)(`span`,{lang:`en`,style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,u.jsx)(i,{weekday:0}),(0,u.jsx)(i,{weekday:1}),(0,u.jsx)(i,{weekday:2}),(0,u.jsx)(i,{weekday:3}),(0,u.jsx)(i,{weekday:4}),(0,u.jsx)(i,{weekday:5}),(0,u.jsx)(i,{weekday:6})]})})]})}function v({title:t,start:r,end:i}){return(0,u.jsxs)(`li`,{style:{display:`grid`,gridTemplateColumns:`108px 108px minmax(0, 1fr)`,alignItems:`center`,minHeight:45,borderTop:`1px solid var(--color-border)`},children:[(0,u.jsx)(e,{at:r}),(0,u.jsxs)(`span`,{className:`ui-tabular`,style:{color:`var(--color-text-2)`,fontSize:`var(--text-note)`},children:[n(r),`〜`,n(i)]}),(0,u.jsx)(`strong`,{children:t})]})}function y(){let e=t(f);return(0,u.jsxs)(`ul`,{style:{width:520,margin:0,padding:0,listStyle:`none`},children:[(0,u.jsx)(v,{title:e.first,start:new Date(2026,11,7,10).getTime(),end:new Date(2026,11,7,11).getTime()}),(0,u.jsx)(v,{title:e.second,start:new Date(2026,11,9,13,30).getTime(),end:new Date(2026,11,9,14,15).getTime()}),(0,u.jsx)(v,{title:e.third,start:new Date(2026,11,11,9,5).getTime(),end:new Date(2026,11,11,10).getTime()}),(0,u.jsx)(v,{title:e.fourth,start:new Date(2026,11,28,16).getTime(),end:new Date(2026,11,28,16,30).getTime()})]})}function b(){let e=t(f);return(0,u.jsxs)(l,{children:[(0,u.jsx)(o,{id:`basic`,code:{ja:`import { DateLabel } from "./ui/date-label";

export function Basic() {
  const at = new Date(2026, 11, 7).getTime();
  return <DateLabel at={at} />;
}`,zh:`import { DateLabel } from "./ui/date-label";

export function Basic() {
  const at = new Date(2026, 11, 7).getTime();
  return <DateLabel at={at} />;
}`,en:`import { DateLabel } from "./ui/date-label";

export function Basic() {
  const at = new Date(2026, 11, 7).getTime();
  return <DateLabel at={at} />;
}`,key:`date-label.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:p}),(0,u.jsx)(o,{id:`sizes`,code:{ja:`import { DateLabel } from "./ui/date-label";

export function Sizes() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <DateLabel at={at} size="regular" />
      <DateLabel at={at} size="small" />
    </div>
  );
}`,zh:`import { DateLabel } from "./ui/date-label";

export function Sizes() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <DateLabel at={at} size="regular" />
      <DateLabel at={at} size="small" />
    </div>
  );
}`,en:`import { DateLabel } from "./ui/date-label";

export function Sizes() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <DateLabel at={at} size="regular" />
      <DateLabel at={at} size="small" />
    </div>
  );
}`,key:`date-label.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:m}),(0,u.jsx)(o,{id:`with-year`,code:{ja:`import { DateLabel } from "./ui/date-label";

export function WithYear() {
  const at = new Date(2026, 11, 7).getTime();
  return <DateLabel at={at} year />;
}`,zh:`import { DateLabel } from "./ui/date-label";

export function WithYear() {
  const at = new Date(2026, 11, 7).getTime();
  return <DateLabel at={at} year />;
}`,en:`import { DateLabel } from "./ui/date-label";

export function WithYear() {
  const at = new Date(2026, 11, 7).getTime();
  return <DateLabel at={at} year />;
}`,key:`date-label.code.with-year`},needs:{parts:[],packages:[]},title:e.withYear,of:h}),(0,u.jsx)(o,{id:`languages`,code:{ja:`import { DateLabel } from "./ui/date-label";
import { UiTextProvider } from "./ui/ui-text";

export function Languages() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { DateLabel } from "./ui/date-label";
import { UiTextProvider } from "./ui/ui-text";

export function Languages() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,en:`import { DateLabel } from "./ui/date-label";
import { UiTextProvider } from "./ui/ui-text";

export function Languages() {
  const at = new Date(2026, 11, 7).getTime();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <DateLabel at={at} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,key:`date-label.code.languages`},needs:{parts:[],packages:[]},title:e.langs,note:e.langsNote,of:g}),(0,u.jsx)(o,{id:`weekdays`,code:{ja:`import { WeekdayBadge } from "./ui/date-label";
import { UiTextProvider } from "./ui/ui-text";

export function Weekdays() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { WeekdayBadge } from "./ui/date-label";
import { UiTextProvider } from "./ui/ui-text";

export function Weekdays() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,en:`import { WeekdayBadge } from "./ui/date-label";
import { UiTextProvider } from "./ui/ui-text";

export function Weekdays() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en" style={{ display: "flex", gap: "var(--group-gap)" }}>
          <WeekdayBadge weekday={0} />
          <WeekdayBadge weekday={1} />
          <WeekdayBadge weekday={2} />
          <WeekdayBadge weekday={3} />
          <WeekdayBadge weekday={4} />
          <WeekdayBadge weekday={5} />
          <WeekdayBadge weekday={6} />
        </span>
      </UiTextProvider>
    </div>
  );
}`,key:`date-label.code.weekdays`},needs:{parts:[],packages:[]},title:e.weekday,note:e.weekdayNote,of:_}),(0,u.jsx)(o,{id:`meetings`,code:{ja:`import { DateLabel } from "./ui/date-label";
import { formatClock } from "./ui/time-format";

function Meeting({
  title,
  start,
  end,
}: {
  readonly title: string;
  readonly start: number;
  readonly end: number;
}) {
  return (
    <li
      style={{
        display: "grid",
        gridTemplateColumns: "108px 108px minmax(0, 1fr)",
        alignItems: "center",
        minHeight: 45,
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <DateLabel at={start} />
      <span
        className="ui-tabular"
        style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
      >
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  );
}

export function Meetings() {
  return (
    <ul style={{ width: 520, margin: 0, padding: 0, listStyle: "none" }}>
      <Meeting
        title="新サービスの導入相談"
        start={new Date(2026, 11, 7, 10).getTime()}
        end={new Date(2026, 11, 7, 11).getTime()}
      />
      <Meeting
        title="月次レビュー"
        start={new Date(2026, 11, 9, 13, 30).getTime()}
        end={new Date(2026, 11, 9, 14, 15).getTime()}
      />
      <Meeting
        title="採用計画のすり合わせ"
        start={new Date(2026, 11, 11, 9, 5).getTime()}
        end={new Date(2026, 11, 11, 10).getTime()}
      />
      <Meeting
        title="年末のご挨拶"
        start={new Date(2026, 11, 28, 16).getTime()}
        end={new Date(2026, 11, 28, 16, 30).getTime()}
      />
    </ul>
  );
}`,zh:`import { DateLabel } from "./ui/date-label";
import { formatClock } from "./ui/time-format";

function Meeting({
  title,
  start,
  end,
}: {
  readonly title: string;
  readonly start: number;
  readonly end: number;
}) {
  return (
    <li
      style={{
        display: "grid",
        gridTemplateColumns: "108px 108px minmax(0, 1fr)",
        alignItems: "center",
        minHeight: 45,
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <DateLabel at={start} />
      <span
        className="ui-tabular"
        style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
      >
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  );
}

export function Meetings() {
  return (
    <ul style={{ width: 520, margin: 0, padding: 0, listStyle: "none" }}>
      <Meeting
        title="新系统接入沟通"
        start={new Date(2026, 11, 7, 10).getTime()}
        end={new Date(2026, 11, 7, 11).getTime()}
      />
      <Meeting
        title="月度回顾"
        start={new Date(2026, 11, 9, 13, 30).getTime()}
        end={new Date(2026, 11, 9, 14, 15).getTime()}
      />
      <Meeting
        title="商定招聘计划"
        start={new Date(2026, 11, 11, 9, 5).getTime()}
        end={new Date(2026, 11, 11, 10).getTime()}
      />
      <Meeting
        title="年底客户回访"
        start={new Date(2026, 11, 28, 16).getTime()}
        end={new Date(2026, 11, 28, 16, 30).getTime()}
      />
    </ul>
  );
}`,en:`import { DateLabel } from "./ui/date-label";
import { formatClock } from "./ui/time-format";

function Meeting({
  title,
  start,
  end,
}: {
  readonly title: string;
  readonly start: number;
  readonly end: number;
}) {
  return (
    <li
      style={{
        display: "grid",
        gridTemplateColumns: "108px 108px minmax(0, 1fr)",
        alignItems: "center",
        minHeight: 45,
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <DateLabel at={start} />
      <span
        className="ui-tabular"
        style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
      >
        {formatClock(start)}〜{formatClock(end)}
      </span>
      <strong>{title}</strong>
    </li>
  );
}

export function Meetings() {
  return (
    <ul style={{ width: 520, margin: 0, padding: 0, listStyle: "none" }}>
      <Meeting
        title="V2 launch kickoff"
        start={new Date(2026, 11, 7, 10).getTime()}
        end={new Date(2026, 11, 7, 11).getTime()}
      />
      <Meeting
        title="Monthly review"
        start={new Date(2026, 11, 9, 13, 30).getTime()}
        end={new Date(2026, 11, 9, 14, 15).getTime()}
      />
      <Meeting
        title="Q2 hiring sync"
        start={new Date(2026, 11, 11, 9, 5).getTime()}
        end={new Date(2026, 11, 11, 10).getTime()}
      />
      <Meeting
        title="Year-end wrap-up"
        start={new Date(2026, 11, 28, 16).getTime()}
        end={new Date(2026, 11, 28, 16, 30).getTime()}
      />
    </ul>
  );
}`,key:`date-label.code.meetings`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:y})]})}export{b as default,d as meta,f as texts};