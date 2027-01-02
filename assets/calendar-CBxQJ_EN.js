import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Cn as t,Ji as n,Ld as r,Q as i,Sn as a,W as o,Y as s,Yi as c,_t as l,at as u,b as d,bt as f,ju as p,mt as m,pt as h,tt as g,y as _,yt as v}from"./index-glnm_Mig.js";import{t as y}from"./calendar-DcmmV4zt.js";import{t as b}from"./date-picker-DCAuRBj2.js";var x=e(r(),1),S=p(),C={title:{ja:`カレンダー`,zh:`日历`,en:`Calendar`},group:`time`},w=c({ja:{period:`期間の選択`,periodNote:`開始日と終了日の両方を選ぶとonChangeが呼ばれます。`,booked:`料金と予約済みの日`,bookedNote:`unit="nights" を指定すると宿泊の終了日に unavailable の日付を選べるようになり、dayNote で料金を表示できます。`,weekday:`¥8,500`,weekend:`¥9,800`,limits:`選択可能な範囲`,basic:`基本`,basicNote:`月や曜日の表記、週の開始曜日、休日の色はページのロケールに従います。`,limitsNote:`min と max で選択できる期間を指定します。`,noClear:`クリアボタンなし`,locales:`ロケールの指定`,localesNote:`ページと違うロケールで表示するときだけ locale を指定します。`,locale:`ロケール`,date:`日付`},zh:{period:`日期范围`,periodNote:`选定开始和结束日期后才会触发onChange。`,booked:`房价与已订日期`,bookedNote:`设置 unit="nights" 后，退房日可以落在 unavailable 的日期上，并通过 dayNote 显示价格。`,weekday:`¥480`,weekend:`¥680`,limits:`最早与最晚日期`,basic:`基本用法`,basicNote:`月份、星期、每周起始日和休息日自动跟随页面语言，按方向键可跨月移动。`,limitsNote:`只能选今天起两周内的日期。`,noClear:`隐藏清除按钮`,locales:`指定语言与地区`,localesNote:`默认跟随页面语言，单独展示其他语言时再传 locale。`,locale:`语言与地区`,date:`日期`},en:{period:`Date range`,periodNote:`onChange runs once both days are chosen.`,booked:`Prices and booked days`,bookedNote:`With unit="nights", a stay can end on an unavailable date, and dayNote displays the price.`,weekday:`$129`,weekend:`$168`,limits:`Min and max dates`,basic:`Basic`,basicNote:`Month names, the first day of the week, and weekends follow the page locale automatically.`,limitsNote:`You can restrict selection to a date window, such as the next two weeks.`,noClear:`Without clear button`,locales:`Custom locale`,localesNote:`Pass locale only when the calendar needs a different language or region than the rest of the page.`,locale:`Language and region`,date:`Date`}},`calendar.texts`);function T(){let[e,t]=(0,x.useState)(()=>i(u()));return(0,S.jsx)(y,{value:e,onValueChange:t})}function E(){let[e,t]=(0,x.useState)({from:`2026-12-07`,to:`2026-12-18`});return(0,S.jsx)(y,{mode:`range`,value:e,onValueChange:t})}function D(){let e=n(w),[t,r]=(0,x.useState)({from:`2027-02-10`,to:`2027-02-13`}),i=[`2027-02-16`,`2027-02-17`,`2027-02-18`,`2027-03-05`],a=t=>{if(i.includes(t))return;let n=new Date(`${t}T12:00`).getDay();return n===5||n===6?e.weekend:e.weekday};return(0,S.jsx)(y,{mode:`range`,unit:`nights`,value:t,onValueChange:r,min:`2027-02-04`,unavailable:e=>i.includes(e),dayNote:e=>e<`2027-02-04`?void 0:a(e)})}function O(){let[e,t]=(0,x.useState)(``),n=new Date;return n.setDate(n.getDate()+14),(0,S.jsx)(y,{value:e,onValueChange:t,min:i(u()),max:i(s(n))})}function k(){let[e,t]=(0,x.useState)(()=>i(u()));return(0,S.jsx)(y,{value:e,onValueChange:t,clearable:!1})}var A=[{value:`en-GB`,label:`English (United Kingdom)`},{value:`fr`,label:`Français`},{value:`de`,label:`Deutsch`},{value:`es`,label:`Español`},{value:`pt-BR`,label:`Português (Brasil)`},{value:`vi`,label:`Tiếng Việt`},{value:`th`,label:`ไทย`},{value:`ko`,label:`한국어`},{value:`zh-TW`,label:`繁體中文`},{value:`ar`,label:`العربية`},{value:`ar-EG`,label:`العربية (مصر)`}];function j(){let e=n(w),[r,s]=(0,x.useState)(`fr`),[c,d]=(0,x.useState)(()=>i(u())),p=g(c)??u();return(0,S.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,S.jsxs)(a,{style:{width:240},children:[(0,S.jsx)(t,{children:e.locale}),(0,S.jsxs)(h,{items:A,value:r,onValueChange:e=>{e!==null&&s(e)},children:[(0,S.jsx)(v,{children:(0,S.jsx)(f,{})}),(0,S.jsx)(m,{children:A.map(({value:e,label:t})=>(0,S.jsx)(l,{value:e,children:t},e))})]})]}),(0,S.jsxs)(`div`,{dir:r.startsWith(`ar`)?`rtl`:`ltr`,style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--space-8)`},children:[(0,S.jsx)(y,{locale:r,value:c,onValueChange:d}),(0,S.jsxs)(`div`,{style:{display:`grid`,alignContent:`start`,gap:`var(--space-5)`,width:220},children:[(0,S.jsx)(b,{label:e.date,locale:r,value:c,onValueChange:d}),(0,S.jsx)(o,{locale:r,at:new Date(p.year,p.month,p.day).getTime(),year:!0})]})]})]})}function M(){let e=n(w);return(0,S.jsxs)(d,{children:[(0,S.jsx)(_,{id:`basic`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function Basic() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onValueChange={setDate} />;
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function Basic() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onValueChange={setDate} />;
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function Basic() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onValueChange={setDate} />;
}`,key:`calendar.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:T}),(0,S.jsx)(_,{id:`period`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";

export function Period() {
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return <Calendar mode="range" value={period} onValueChange={setPeriod} />;
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";

export function Period() {
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return <Calendar mode="range" value={period} onValueChange={setPeriod} />;
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";

export function Period() {
  const [period, setPeriod] = useState({
    from: "2026-12-07",
    to: "2026-12-18",
  });
  return <Calendar mode="range" value={period} onValueChange={setPeriod} />;
}`,key:`calendar.code.period`},needs:{parts:[],packages:[]},title:e.period,note:e.periodNote,of:E}),(0,S.jsx)(_,{id:`booking`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";

export function Booking() {
  const [stay, setStay] = useState({ from: "2027-02-10", to: "2027-02-13" });
  const booked = ["2027-02-16", "2027-02-17", "2027-02-18", "2027-03-05"];
  const priceOf = (day: string) => {
    if (booked.includes(day)) return undefined;
    const weekday = new Date(\`\${day}T12:00\`).getDay();
    return weekday === 5 || weekday === 6 ? "¥9,800" : "¥8,500";
  };
  return (
    <Calendar
      mode="range"
      unit="nights"
      value={stay}
      onValueChange={setStay}
      min="2027-02-04"
      unavailable={(day) => booked.includes(day)}
      dayNote={(day) => (day < "2027-02-04" ? undefined : priceOf(day))}
    />
  );
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";

export function Booking() {
  const [stay, setStay] = useState({ from: "2027-02-10", to: "2027-02-13" });
  const booked = ["2027-02-16", "2027-02-17", "2027-02-18", "2027-03-05"];
  const priceOf = (day: string) => {
    if (booked.includes(day)) return undefined;
    const weekday = new Date(\`\${day}T12:00\`).getDay();
    return weekday === 5 || weekday === 6 ? "¥680" : "¥480";
  };
  return (
    <Calendar
      mode="range"
      unit="nights"
      value={stay}
      onValueChange={setStay}
      min="2027-02-04"
      unavailable={(day) => booked.includes(day)}
      dayNote={(day) => (day < "2027-02-04" ? undefined : priceOf(day))}
    />
  );
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";

export function Booking() {
  const [stay, setStay] = useState({ from: "2027-02-10", to: "2027-02-13" });
  const booked = ["2027-02-16", "2027-02-17", "2027-02-18", "2027-03-05"];
  const priceOf = (day: string) => {
    if (booked.includes(day)) return undefined;
    const weekday = new Date(\`\${day}T12:00\`).getDay();
    return weekday === 5 || weekday === 6 ? "$168" : "$129";
  };
  return (
    <Calendar
      mode="range"
      unit="nights"
      value={stay}
      onValueChange={setStay}
      min="2027-02-04"
      unavailable={(day) => booked.includes(day)}
      dayNote={(day) => (day < "2027-02-04" ? undefined : priceOf(day))}
    />
  );
}`,key:`calendar.code.booking`},needs:{parts:[],packages:[]},title:e.booked,note:e.bookedNote,of:D}),(0,S.jsx)(_,{id:`limits`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, today } from "./ui/calendar-days";

export function Limits() {
  const [date, setDate] = useState("");
  const inTwoWeeks = new Date();
  inTwoWeeks.setDate(inTwoWeeks.getDate() + 14);
  return (
    <Calendar
      value={date}
      onValueChange={setDate}
      min={isoOf(today())}
      max={isoOf(dayOf(inTwoWeeks))}
    />
  );
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, today } from "./ui/calendar-days";

export function Limits() {
  const [date, setDate] = useState("");
  const inTwoWeeks = new Date();
  inTwoWeeks.setDate(inTwoWeeks.getDate() + 14);
  return (
    <Calendar
      value={date}
      onValueChange={setDate}
      min={isoOf(today())}
      max={isoOf(dayOf(inTwoWeeks))}
    />
  );
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { dayOf, isoOf, today } from "./ui/calendar-days";

export function Limits() {
  const [date, setDate] = useState("");
  const inTwoWeeks = new Date();
  inTwoWeeks.setDate(inTwoWeeks.getDate() + 14);
  return (
    <Calendar
      value={date}
      onValueChange={setDate}
      min={isoOf(today())}
      max={isoOf(dayOf(inTwoWeeks))}
    />
  );
}`,key:`calendar.code.limits`},needs:{parts:[],packages:[]},title:e.limits,note:e.limitsNote,of:O}),(0,S.jsx)(_,{id:`without-clear`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function WithoutClear() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onValueChange={setDate} clearable={false} />;
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function WithoutClear() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onValueChange={setDate} clearable={false} />;
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, today } from "./ui/calendar-days";

export function WithoutClear() {
  const [date, setDate] = useState(() => isoOf(today()));
  return <Calendar value={date} onValueChange={setDate} clearable={false} />;
}`,key:`calendar.code.without-clear`},needs:{parts:[],packages:[]},title:e.noClear,of:k}),(0,S.jsx)(_,{id:`other-locales`,code:{ja:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, parseIso, today } from "./ui/calendar-days";
import { DatePicker } from "./ui/date-picker";
import { DateLabel } from "./ui/date-label";
import { Field, FieldLabel } from "./ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const locales = [
  { value: "en-GB", label: "English (United Kingdom)" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "es", label: "Español" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "vi", label: "Tiếng Việt" },
  { value: "th", label: "ไทย" },
  { value: "ko", label: "한국어" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "ar", label: "العربية" },
  { value: "ar-EG", label: "العربية (مصر)" },
];

export function OtherLocales() {
  const [locale, setLocale] = useState("fr");
  const [date, setDate] = useState(() => isoOf(today()));
  const day = parseIso(date) ?? today();
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <Field style={{ width: 240 }}>
        <FieldLabel>ロケール</FieldLabel>
        <Select
          items={locales}
          value={locale}
          onValueChange={(next) => {
            if (next !== null) setLocale(next);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {locales.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div
        dir={locale.startsWith("ar") ? "rtl" : "ltr"}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
        }}
      >
        <Calendar locale={locale} value={date} onValueChange={setDate} />
        <div
          style={{
            display: "grid",
            alignContent: "start",
            gap: "var(--space-5)",
            width: 220,
          }}
        >
          <DatePicker
            label="日付"
            locale={locale}
            value={date}
            onValueChange={setDate}
          />
          <DateLabel
            locale={locale}
            at={new Date(day.year, day.month, day.day).getTime()}
            year
          />
        </div>
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, parseIso, today } from "./ui/calendar-days";
import { DatePicker } from "./ui/date-picker";
import { DateLabel } from "./ui/date-label";
import { Field, FieldLabel } from "./ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const locales = [
  { value: "en-GB", label: "English (United Kingdom)" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "es", label: "Español" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "vi", label: "Tiếng Việt" },
  { value: "th", label: "ไทย" },
  { value: "ko", label: "한국어" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "ar", label: "العربية" },
  { value: "ar-EG", label: "العربية (مصر)" },
];

export function OtherLocales() {
  const [locale, setLocale] = useState("fr");
  const [date, setDate] = useState(() => isoOf(today()));
  const day = parseIso(date) ?? today();
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <Field style={{ width: 240 }}>
        <FieldLabel>语言与地区</FieldLabel>
        <Select
          items={locales}
          value={locale}
          onValueChange={(next) => {
            if (next !== null) setLocale(next);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {locales.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div
        dir={locale.startsWith("ar") ? "rtl" : "ltr"}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
        }}
      >
        <Calendar locale={locale} value={date} onValueChange={setDate} />
        <div
          style={{
            display: "grid",
            alignContent: "start",
            gap: "var(--space-5)",
            width: 220,
          }}
        >
          <DatePicker
            label="日期"
            locale={locale}
            value={date}
            onValueChange={setDate}
          />
          <DateLabel
            locale={locale}
            at={new Date(day.year, day.month, day.day).getTime()}
            year
          />
        </div>
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { isoOf, parseIso, today } from "./ui/calendar-days";
import { DatePicker } from "./ui/date-picker";
import { DateLabel } from "./ui/date-label";
import { Field, FieldLabel } from "./ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const locales = [
  { value: "en-GB", label: "English (United Kingdom)" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
  { value: "es", label: "Español" },
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "vi", label: "Tiếng Việt" },
  { value: "th", label: "ไทย" },
  { value: "ko", label: "한국어" },
  { value: "zh-TW", label: "繁體中文" },
  { value: "ar", label: "العربية" },
  { value: "ar-EG", label: "العربية (مصر)" },
];

export function OtherLocales() {
  const [locale, setLocale] = useState("fr");
  const [date, setDate] = useState(() => isoOf(today()));
  const day = parseIso(date) ?? today();
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <Field style={{ width: 240 }}>
        <FieldLabel>Language and region</FieldLabel>
        <Select
          items={locales}
          value={locale}
          onValueChange={(next) => {
            if (next !== null) setLocale(next);
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {locales.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div
        dir={locale.startsWith("ar") ? "rtl" : "ltr"}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-8)",
        }}
      >
        <Calendar locale={locale} value={date} onValueChange={setDate} />
        <div
          style={{
            display: "grid",
            alignContent: "start",
            gap: "var(--space-5)",
            width: 220,
          }}
        >
          <DatePicker
            label="Date"
            locale={locale}
            value={date}
            onValueChange={setDate}
          />
          <DateLabel
            locale={locale}
            at={new Date(day.year, day.month, day.day).getTime()}
            year
          />
        </div>
      </div>
    </div>
  );
}`,key:`calendar.code.other-locales`},needs:{parts:[`date-picker`,`date-label`,`field`,`select`],packages:[]},title:e.locales,note:e.localesNote,of:j})]})}export{M as default,C as meta,w as texts};