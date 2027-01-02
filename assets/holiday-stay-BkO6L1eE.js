import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./calendar-plus-DEISl_q7.js";import{$i as n,$l as r,$t as i,Bl as a,Br as o,Ed as s,Ft as c,Gn as l,Gr as u,Ji as d,Sr as f,Ul as p,Wd as m,X as h,Yi as g,b as _,bn as ee,br as v,en as y,lu as b,po as x,q as S,qn as C,x as te,xn as w,ya as T,yo as E,zo as D}from"./index-CdAl2mnB.js";import{t as O}from"./booking-card-BUrAoroL.js";import{t as k}from"./calendar-nVweivVf.js";import{t as A}from"./money-format-DAfI7ncx.js";import{t as j}from"./number-field-BaOfe4BD.js";import{t as M}from"./order-summary-6abmuHnp.js";import{n as N}from"./page-Brgl2oMm.js";import{t as P}from"./rating-DHUfMl0k.js";var F=e(m(),1),I=b(),ne={title:{ja:`宿泊予約`,zh:`度假住宿`,en:`Vacation stay`},group:`screens`,topic:`shop`},L=g({ja:{exampleStay:`泊数で選ぶ宿泊予約`,exampleStates:`予約済み、日程変更、キャンセル`,house:`湖畔の家`,place:`スウェーデン、ヴェーネルン湖`,sleeps:`最大4名`,rooms:`2寝室`,sauna:`サウナ`,boat:`手漕ぎボート`,days:`宿泊日程`,arrival:`チェックイン`,departure:`チェックアウト`,choose:`日付を選択`,guests:`人数`,nights:e=>`${e}泊`,oneNight:`1泊`,cleaning:`清掃費`,book:`予約する`,save:`日程を変更`,keep:`変更しない`,freeUntil:`2月3日までキャンセル無料`,from3:`15:00から`,until11:`11:00まで`,guestsOf:e=>`${e}名`,oneGuest:`1名`,addToCalendar:`カレンダーに追加`,change:`日程を変更`,cancel:`予約をキャンセル`,cancelTitle:`予約をキャンセルしますか？`,cancelText:e=>`${e}が全額返金されます。`,cancelledTitle:`予約をキャンセルしました`,cancelledText:e=>`${e}は2月5日までにカードへ返金されます。`,chooseAgain:`別の日程を選ぶ`,state:`状態`,stateTaken:`直前に満室`,stateChanged:`変更済み`,stateCancelled:`キャンセル済み`,takenTitle:`2月12日は直前に予約されました`,takenText:`2月16日から3泊の空きがあります。`,takeOther:`2月16日〜19日で予約`,changedTitle:`日程を変更しました`,changedText:e=>`1泊分の追加料金として${e}がカードに請求されました。`,currency:`JPY`,rate:100},zh:{exampleStay:`按晚预订度假屋`,exampleStates:`已被预订、已改期、已取消`,house:`湖畔木屋`,place:`瑞典维纳恩湖`,sleeps:`可住 4 人`,rooms:`2 间卧室`,sauna:`桑拿房`,boat:`划桨小船`,days:`入住日期`,arrival:`入住`,departure:`退房`,choose:`选择日期`,guests:`房客`,nights:e=>`${e} 晚`,oneNight:`1 晚`,cleaning:`清洁费`,book:`预订`,save:`保存新日期`,keep:`保留原预订`,freeUntil:`2 月 3 日前可免费取消`,from3:`15:00 后`,until11:`11:00 前`,guestsOf:e=>`${e} 人`,oneGuest:`1 人`,addToCalendar:`添加到日历`,change:`修改日期`,cancel:`取消预订`,cancelTitle:`确定取消住宿吗？`,cancelText:e=>`你将获得 ${e} 全额退款。`,cancelledTitle:`住宿已取消`,cancelledText:e=>`${e}将于 2 月 5 日前退回你的银行卡。`,chooseAgain:`重选日期`,state:`状态`,stateTaken:`刚被订走`,stateChanged:`已改期`,stateCancelled:`已取消`,takenTitle:`2 月 12 日刚刚被人订走`,takenText:`2 月 16 日起连续三晚仍可预订。`,takeOther:`改订 2 月 16 日至 19 日`,changedTitle:`入住日期已更新`,changedText:e=>`已从你的银行卡扣取增加一晚的差价 ${e}。`,currency:`CNY`,rate:5},en:{exampleStay:`A nightly stay`,exampleStates:`Taken, updated, canceled`,house:`Lakefront house`,place:`Lake Vänern, Sweden`,sleeps:`4 guests`,rooms:`2 bedrooms`,sauna:`Sauna`,boat:`Rowboat`,days:`Stay dates`,arrival:`Check-in`,departure:`Check-out`,choose:`Add date`,guests:`Guests`,nights:e=>`${e} nights`,oneNight:`1 night`,cleaning:`Cleaning fee`,book:`Reserve`,save:`Save new dates`,keep:`Keep reservation`,freeUntil:`Free cancellation until Feb 3`,from3:`from 3:00 PM`,until11:`until 11:00 AM`,guestsOf:e=>`${e} guests`,oneGuest:`1 guest`,addToCalendar:`Add to calendar`,change:`Change dates`,cancel:`Cancel stay`,cancelTitle:`Cancel your stay?`,cancelText:e=>`You'll get a full refund of ${e}.`,cancelledTitle:`Your stay is canceled`,cancelledText:e=>`${e} will be refunded to your card by Feb 5.`,chooseAgain:`Choose new dates`,state:`Status`,stateTaken:`Just booked`,stateChanged:`Updated`,stateCancelled:`Canceled`,takenTitle:`Someone just booked Feb 12`,takenText:`The house is available for three nights starting Feb 16.`,takeOther:`Book Feb 16 to 19`,changedTitle:`Your dates are updated`,changedText:e=>`Your card was charged ${e} for the extra night.`,currency:`USD`,rate:1}},`holiday-stay.texts`),R={display:`flex`,flexDirection:`column`,gap:`var(--space-8)`},z=[`2027-02-13`,`2027-02-14`,`2027-02-19`,`2027-02-20`,`2027-02-26`,`2027-02-27`,`2027-03-05`,`2027-03-06`,`2027-03-07`],B=`2027-02-06`,V=`2027-03-31`,H=40,U=e=>new Date(`${e}T12:00`).getTime(),W=({from:e,to:t})=>e===``?0:Math.round((U(t)-U(e))/864e5),G=e=>[5,6].includes(new Date(U(e)).getDay())?140:110;function K(e,t){let n=new Date(U(e));return n.setDate(n.getDate()+t),h(S(n))}function q(e){let t=0;for(let n=0;n<W(e);n+=1)t+=G(K(e.from,n));return t}function J(){let e=d(L),t=x();return n=>A(n*e.rate,{currency:e.currency,locale:t,short:!0})}function Y(){let e=x();return{day:t=>i(U(t),e,{month:`short`,weekday:!0}),short:t=>i(U(t),e,{month:`short`}),range:({from:t,to:n})=>y(U(t),U(n),e)}}function X(){return(0,I.jsxs)(`svg`,{viewBox:`0 0 640 320`,preserveAspectRatio:`xMidYMid slice`,"aria-hidden":!0,children:[(0,I.jsx)(`rect`,{width:`640`,height:`320`,fill:`#f3d9b8`}),(0,I.jsx)(`circle`,{cx:`486`,cy:`92`,r:`34`,fill:`#e8895a`}),(0,I.jsx)(`path`,{fill:`#a9b79a`,d:`M0 176c80-54 150-60 236-18s180 8 404-26v72H0Z`}),(0,I.jsx)(`path`,{fill:`#7f9478`,d:`M0 190c120-30 220-24 330-8s210 0 310-14v40H0Z`}),(0,I.jsx)(`rect`,{y:`200`,width:`640`,height:`120`,fill:`#7fa3b0`}),(0,I.jsx)(`path`,{fill:`#5b7457`,d:`M0 208c120-14 250-10 372 6L322 232H0Z`}),(0,I.jsx)(`path`,{fill:`#3f5a48`,d:`m62 74 26 60H36ZM62 104l32 66H30ZM62 140l36 66H26Z`}),(0,I.jsx)(`path`,{fill:`#4b6753`,d:`m126 100 20 46h-40ZM126 124l26 50h-52ZM126 152l30 54H96Z`}),(0,I.jsx)(`path`,{fill:`#a5432f`,d:`M196 142h118v70H196Z`}),(0,I.jsx)(`path`,{fill:`#4a2f28`,d:`m184 144 71-50 71 50Z`}),(0,I.jsx)(`path`,{fill:`#4a2f28`,d:`M288 96h14v30h-14Z`}),(0,I.jsx)(`path`,{fill:`#fbeeda`,d:`M212 160h24v24h-24ZM274 160h24v24h-24Z`}),(0,I.jsx)(`path`,{fill:`#f6c968`,d:`M215 163h18v18h-18ZM277 163h18v18h-18Z`}),(0,I.jsx)(`path`,{fill:`#fbeeda`,d:`M246 164h18v48h-18Z`}),(0,I.jsxs)(`g`,{fill:`#6b4a3a`,children:[(0,I.jsx)(`path`,{d:`M314 212h108v7H314Z`}),(0,I.jsx)(`path`,{d:`M336 219h6v22h-6ZM374 219h6v22h-6ZM410 219h6v22h-6Z`})]}),(0,I.jsx)(`path`,{fill:`#fbeeda`,d:`M452 226h92l-14 20h-62Z`}),(0,I.jsx)(`path`,{fill:`none`,stroke:`#fbeeda`,strokeWidth:`3`,strokeLinecap:`round`,d:`m488 238-40-22M508 238l42-20`}),(0,I.jsx)(`path`,{fill:`none`,stroke:`#a9c3cb`,strokeWidth:`4`,strokeLinecap:`round`,d:`M60 262h70M190 282h100M430 276h64M540 258h50M330 256h30M96 300h44M476 302h90`})]})}function re(){return(0,I.jsxs)(`svg`,{viewBox:`0 0 320 200`,preserveAspectRatio:`xMidYMid slice`,"aria-hidden":!0,children:[(0,I.jsx)(`rect`,{width:`320`,height:`200`,fill:`#e9dcc6`}),(0,I.jsx)(`rect`,{y:`160`,width:`320`,height:`40`,fill:`#b98d64`}),(0,I.jsx)(`rect`,{x:`196`,y:`28`,width:`84`,height:`74`,rx:`4`,fill:`#fffaf0`}),(0,I.jsx)(`path`,{fill:`#a9c9cf`,d:`M202 34h33v62h-33ZM241 34h33v62h-33Z`}),(0,I.jsx)(`path`,{fill:`#8b5e3c`,d:`M34 92h10v84H34ZM168 118h10v58h-10Z`}),(0,I.jsx)(`path`,{fill:`#fffaf0`,d:`M44 124h124v32H44Z`}),(0,I.jsx)(`path`,{fill:`#5f7f9c`,d:`M86 118h82a10 10 0 0 1 10 10v30H86Z`}),(0,I.jsx)(`rect`,{x:`48`,y:`108`,width:`36`,height:`20`,rx:`8`,fill:`#fffaf0`}),(0,I.jsx)(`path`,{fill:`none`,stroke:`#4a3a2c`,strokeWidth:`4`,d:`M242 176v-32M226 144h32`}),(0,I.jsx)(`path`,{fill:`#e8b04f`,d:`M230 144l5-18h14l5 18Z`})]})}function ie(){return(0,I.jsxs)(`svg`,{viewBox:`0 0 320 200`,preserveAspectRatio:`xMidYMid slice`,"aria-hidden":!0,children:[(0,I.jsx)(`rect`,{width:`320`,height:`200`,fill:`#8a5a3b`}),(0,I.jsx)(`g`,{fill:`#a06c48`,children:(0,I.jsx)(`path`,{d:`M0 24h320v20H0ZM0 72h320v20H0ZM0 120h320v20H0Z`})}),(0,I.jsx)(`path`,{fill:`#d9a673`,d:`M0 128h196v14H0ZM0 160h226v14H0Z`}),(0,I.jsx)(`path`,{fill:`#6d4329`,d:`M16 142h12v58H16ZM168 142h12v18h-12ZM196 174h12v26h-12Z`}),(0,I.jsx)(`path`,{fill:`#33291f`,d:`M246 118h56v82h-56Z`}),(0,I.jsx)(`path`,{fill:`#e8895a`,d:`M256 152h36v26h-36Z`}),(0,I.jsxs)(`g`,{fill:`#c9c2b6`,children:[(0,I.jsx)(`circle`,{cx:`258`,cy:`112`,r:`9`}),(0,I.jsx)(`circle`,{cx:`276`,cy:`109`,r:`10`}),(0,I.jsx)(`circle`,{cx:`292`,cy:`113`,r:`8`})]}),(0,I.jsx)(`path`,{fill:`none`,stroke:`#f3e6d2`,strokeWidth:`5`,strokeLinecap:`round`,d:`M262 88c-8-12 8-18 0-32M282 84c-8-12 8-18 0-32`}),(0,I.jsx)(`path`,{fill:`#f3e6d2`,d:`M58 112h44v16H58Z`})]})}function ae(){let e=T(600);return(0,I.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:e?`repeat(2, minmax(0, 1fr))`:`minmax(0, 2fr) minmax(0, 1fr)`,gap:`var(--space-4)`},children:[(0,I.jsx)(o,{style:{gridColumn:e?`1 / -1`:void 0,gridRow:e?void 0:`1 / span 2`},children:(0,I.jsx)(u,{ratio:e?16/9:1.9,style:{flex:1},children:(0,I.jsx)(X,{})})}),(0,I.jsx)(o,{children:(0,I.jsx)(u,{ratio:e?1.4:1.9,style:{flex:1},children:(0,I.jsx)(re,{})})}),(0,I.jsx)(o,{children:(0,I.jsx)(u,{ratio:e?1.4:1.9,style:{flex:1},children:(0,I.jsx)(ie,{})})})]})}function Z({booking:e,state:t=`booked`}){let n=d(L),r=J(),i=Y(),{stay:a,guests:o}=e;return(0,I.jsx)(O,{icon:s,title:n.house,note:n.place,from:{time:i.short(a.from),place:n.from3},to:{time:i.short(a.to),place:n.until11},number:`LV-4821`,facts:[[n.guests,o===1?n.oneGuest:n.guestsOf(String(o))]],price:r(q(a)+H),state:t})}function oe(e,{from:t,to:n}){let r=e=>e.replaceAll(`-`,``),i=new Blob([[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Stay//EN`,`BEGIN:VEVENT`,`UID:${t}@example.com`,`DTSTAMP:${r(t)}T000000Z`,`DTSTART;VALUE=DATE:${r(t)}`,`DTEND;VALUE=DATE:${r(n)}`,`SUMMARY:${e}`,`END:VEVENT`,`END:VCALENDAR`].join(`\r
`)],{type:`text/calendar`}),a=document.createElement(`a`);a.href=URL.createObjectURL(i),a.download=`stay.ics`,a.click(),URL.revokeObjectURL(a.href)}function se({booked:e,onBook:t,onKeep:n}){let i=d(L),a=x(),s=T(600),c=J(),u=Y(),{state:p,run:m}=f(),[h,g]=(0,F.useState)(e?.stay??{from:`2027-02-10`,to:`2027-02-13`}),[_,y]=(0,F.useState)(e?.guests??2),b=W(h),S=q(h),C=new Intl.NumberFormat(a,{notation:`compact`,maximumFractionDigits:1});return(0,I.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:s?`minmax(0, 1fr)`:`minmax(0, 1fr) minmax(0, 304px)`,alignItems:`start`,gap:`var(--space-8)`},children:[(0,I.jsx)(o,{children:(0,I.jsx)(k,{"aria-label":i.days,mode:`range`,unit:`nights`,value:h,onValueChange:g,min:B,max:V,unavailable:e=>z.includes(e),dayNote:e=>e<B||z.includes(e)?void 0:C.format(G(e)*i.rate),style:{width:`100%`,padding:0}})}),(0,I.jsxs)(o,{children:[(0,I.jsx)(l,{items:[[i.arrival,h.from===``?i.choose:u.day(h.from)],[i.departure,h.to===``?i.choose:u.day(h.to)]]}),(0,I.jsxs)(ee,{children:[(0,I.jsx)(w,{children:i.guests}),(0,I.jsx)(j,{min:1,max:4,value:_,onValueChange:e=>y(e??1)})]}),(0,I.jsx)(M,{items:[],parts:[[b===1?i.oneNight:i.nights(String(b)),c(S)],[i.cleaning,c(b===0?0:H)]],total:c(b===0?0:S+H),before:e===void 0?void 0:c(q(e.stay)+H)}),(0,I.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-4)`},children:[(0,I.jsx)(v,{tone:`primary`,feedback:p,disabled:b===0,onClick:()=>void m(async()=>{await new Promise(e=>{window.setTimeout(e,1200)}),window.setTimeout(()=>t({stay:h,guests:_}),700)}),children:e===void 0?i.book:i.save}),e===void 0?(0,I.jsx)(`span`,{style:{color:`var(--color-text-2)`,fontSize:`var(--text-note)`,lineHeight:`var(--leading-note)`,textAlign:`center`,textWrap:`var(--centered-wrap)`},children:i.freeUntil}):(0,I.jsx)(r,{tone:`ghost`,onClick:n,children:i.keep})]})]})]})}var Q={display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--group-gap)`};function ce(){let e=d(L),i=J(),[s,l]=(0,F.useState)(),[u,f]=(0,F.useState)(`choose`),[m,h]=(0,F.useState)(!1),g=s===void 0?``:i(q(s.stay)+H);return(0,I.jsxs)(`div`,{style:{height:`100dvh`},children:[(0,I.jsx)(N,{children:(0,I.jsx)(E,{style:{flex:1},children:(0,I.jsxs)(`main`,{style:{...R,padding:`var(--space-8) 0 var(--space-12) var(--space-8)`},children:[(0,I.jsx)(ae,{}),(0,I.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-3)`},children:[(0,I.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-2) var(--space-8)`},children:[(0,I.jsx)(`h2`,{style:{margin:0,color:`var(--color-text-strong)`,fontSize:`var(--text-page)`,lineHeight:`var(--leading-page)`},children:e.house}),(0,I.jsx)(P,{value:4.8,count:64})]}),(0,I.jsx)(C,{uniform:!0,items:[e.place,e.sleeps,e.rooms,e.sauna,e.boat],style:{flexWrap:`wrap`}})]}),(0,I.jsx)(p,{value:u,children:u===`choose`||s===void 0?(0,I.jsx)(se,{booked:s,onBook:e=>{l(e),f(`booked`)},onKeep:()=>f(`booked`)}):(0,I.jsxs)(o,{style:{width:`100%`,maxWidth:520,marginInline:`auto`},children:[u===`cancelled`&&(0,I.jsx)(n,{tone:`success`,title:e.cancelledTitle,children:e.cancelledText(g)}),(0,I.jsx)(Z,{booking:s,state:u}),u===`cancelled`?(0,I.jsx)(`div`,{style:Q,children:(0,I.jsx)(r,{tone:`primary`,onClick:()=>{l(void 0),f(`choose`)},children:e.chooseAgain})}):(0,I.jsxs)(`div`,{style:Q,children:[(0,I.jsx)(r,{tone:`primary`,leading:(0,I.jsx)(a,{icon:t}),onClick:()=>oe(e.house,s.stay),children:e.addToCalendar}),(0,I.jsx)(r,{tone:`ghost`,onClick:()=>f(`choose`),children:e.change}),(0,I.jsx)(r,{tone:`ghost`,onClick:()=>h(!0),children:e.cancel})]})]})})]})})}),(0,I.jsx)(c,{open:m,tone:`danger`,title:e.cancelTitle,body:e.cancelText(g),confirmLabel:e.cancel,cancelLabel:e.keep,onCancel:()=>h(!1),onConfirm:()=>{h(!1),f(`cancelled`)}})]})}function le(){let e=d(L),t=J(),[i,a]=(0,F.useState)(`taken`),s={stay:{from:`2027-02-16`,to:`2027-02-19`},guests:2};return(0,I.jsxs)(`div`,{style:{...R,alignItems:`center`,width:520},children:[(0,I.jsx)(D,{label:e.state,widths:`own`,options:[{value:`taken`,label:e.stateTaken},{value:`changed`,label:e.stateChanged},{value:`cancelled`,label:e.stateCancelled}],value:i,onValueChange:a}),(0,I.jsx)(p,{value:i,style:{width:`100%`},children:(0,I.jsxs)(o,{children:[i===`taken`&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(n,{tone:`warning`,title:e.takenTitle,children:e.takenText}),(0,I.jsx)(`div`,{style:Q,children:(0,I.jsx)(r,{tone:`primary`,onClick:()=>a(`changed`),children:e.takeOther})})]}),i===`changed`&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(n,{tone:`success`,title:e.changedTitle,children:e.changedText(t(110))}),(0,I.jsx)(Z,{booking:s}),(0,I.jsx)(`div`,{style:Q,children:(0,I.jsx)(r,{tone:`ghost`,onClick:()=>a(`cancelled`),children:e.cancel})})]}),i===`cancelled`&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(n,{tone:`success`,title:e.cancelledTitle,children:e.cancelledText(t(q(s.stay)+H))}),(0,I.jsx)(Z,{booking:s,state:`cancelled`}),(0,I.jsx)(`div`,{style:Q,children:(0,I.jsx)(r,{tone:`primary`,onClick:()=>a(`taken`),children:e.chooseAgain})})]})]})})]})}function $(){let e=d(L);return(0,I.jsxs)(te,{children:[(0,I.jsx)(_,{id:`stay`,code:{ja:`import { CalendarPlus, House } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { BookingCard } from "./ui/booking-card";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { type DayRange, dayOf, isoOf } from "./ui/calendar-days";
import { Card, CardMedia } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { DescriptionList, InlineMeta } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { Page } from "./ui/page";
import { Rating } from "./ui/rating";
import { ScrollArea } from "./ui/scroll-area";
import { formatDate, formatDateRange } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const takenNights = [
  "2027-02-13",
  "2027-02-14",
  "2027-02-19",
  "2027-02-20",
  "2027-02-26",
  "2027-02-27",
  "2027-03-05",
  "2027-03-06",
  "2027-03-07",
];

const firstDay = "2027-02-06";

const lastDay = "2027-03-31";

const cleaningPrice = 40;

const timeOf = (day: string) => new Date(\`\${day}T12:00\`).getTime();

const nightsOf = ({ from, to }: DayRange) =>
  from === "" ? 0 : Math.round((timeOf(to) - timeOf(from)) / 86_400_000);

const nightPrice = (day: string) =>
  [5, 6].includes(new Date(timeOf(day)).getDay()) ? 140 : 110;

function dayAfter(day: string, days: number) {
  const date = new Date(timeOf(day));
  date.setDate(date.getDate() + days);
  return isoOf(dayOf(date));
}

function priceOf(stay: DayRange) {
  let sum = 0;
  for (let night = 0; night < nightsOf(stay); night += 1)
    sum += nightPrice(dayAfter(stay.from, night));
  return sum;
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 100, { currency: "JPY", locale, short: true });
}

function useDates() {
  const locale = useUiLocale();
  return {
    day: (day: string) =>
      formatDate(timeOf(day), locale, { month: "short", weekday: true }),
    short: (day: string) => formatDate(timeOf(day), locale, { month: "short" }),
    range: ({ from, to }: DayRange) =>
      formatDateRange(timeOf(from), timeOf(to), locale),
  };
}

function Lake() {
  return (
    <svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="640" height="320" fill="#f3d9b8" />
      <circle cx="486" cy="92" r="34" fill="#e8895a" />
      <path fill="#a9b79a" d="M0 176c80-54 150-60 236-18s180 8 404-26v72H0Z" />
      <path fill="#7f9478" d="M0 190c120-30 220-24 330-8s210 0 310-14v40H0Z" />
      <rect y="200" width="640" height="120" fill="#7fa3b0" />
      <path fill="#5b7457" d="M0 208c120-14 250-10 372 6L322 232H0Z" />
      <path
        fill="#3f5a48"
        d="m62 74 26 60H36ZM62 104l32 66H30ZM62 140l36 66H26Z"
      />
      <path
        fill="#4b6753"
        d="m126 100 20 46h-40ZM126 124l26 50h-52ZM126 152l30 54H96Z"
      />
      <path fill="#a5432f" d="M196 142h118v70H196Z" />
      <path fill="#4a2f28" d="m184 144 71-50 71 50Z" />
      <path fill="#4a2f28" d="M288 96h14v30h-14Z" />
      <path fill="#fbeeda" d="M212 160h24v24h-24ZM274 160h24v24h-24Z" />
      <path fill="#f6c968" d="M215 163h18v18h-18ZM277 163h18v18h-18Z" />
      <path fill="#fbeeda" d="M246 164h18v48h-18Z" />
      <g fill="#6b4a3a">
        <path d="M314 212h108v7H314Z" />
        <path d="M336 219h6v22h-6ZM374 219h6v22h-6ZM410 219h6v22h-6Z" />
      </g>
      <path fill="#fbeeda" d="M452 226h92l-14 20h-62Z" />
      <path
        fill="none"
        stroke="#fbeeda"
        strokeWidth="3"
        strokeLinecap="round"
        d="m488 238-40-22M508 238l42-20"
      />
      <path
        fill="none"
        stroke="#a9c3cb"
        strokeWidth="4"
        strokeLinecap="round"
        d="M60 262h70M190 282h100M430 276h64M540 258h50M330 256h30M96 300h44M476 302h90"
      />
    </svg>
  );
}

function Room() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="200" fill="#e9dcc6" />
      <rect y="160" width="320" height="40" fill="#b98d64" />
      <rect x="196" y="28" width="84" height="74" rx="4" fill="#fffaf0" />
      <path fill="#a9c9cf" d="M202 34h33v62h-33ZM241 34h33v62h-33Z" />
      <path fill="#8b5e3c" d="M34 92h10v84H34ZM168 118h10v58h-10Z" />
      <path fill="#fffaf0" d="M44 124h124v32H44Z" />
      <path fill="#5f7f9c" d="M86 118h82a10 10 0 0 1 10 10v30H86Z" />
      <rect x="48" y="108" width="36" height="20" rx="8" fill="#fffaf0" />
      <path
        fill="none"
        stroke="#4a3a2c"
        strokeWidth="4"
        d="M242 176v-32M226 144h32"
      />
      <path fill="#e8b04f" d="M230 144l5-18h14l5 18Z" />
    </svg>
  );
}

function Sauna() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="200" fill="#8a5a3b" />
      <g fill="#a06c48">
        <path d="M0 24h320v20H0ZM0 72h320v20H0ZM0 120h320v20H0Z" />
      </g>
      <path fill="#d9a673" d="M0 128h196v14H0ZM0 160h226v14H0Z" />
      <path
        fill="#6d4329"
        d="M16 142h12v58H16ZM168 142h12v18h-12ZM196 174h12v26h-12Z"
      />
      <path fill="#33291f" d="M246 118h56v82h-56Z" />
      <path fill="#e8895a" d="M256 152h36v26h-36Z" />
      <g fill="#c9c2b6">
        <circle cx="258" cy="112" r="9" />
        <circle cx="276" cy="109" r="10" />
        <circle cx="292" cy="113" r="8" />
      </g>
      <path
        fill="none"
        stroke="#f3e6d2"
        strokeWidth="5"
        strokeLinecap="round"
        d="M262 88c-8-12 8-18 0-32M282 84c-8-12 8-18 0-32"
      />
      <path fill="#f3e6d2" d="M58 112h44v16H58Z" />
    </svg>
  );
}

function Pictures() {
  const isPhone = useNarrow(600);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isPhone
          ? "repeat(2, minmax(0, 1fr))"
          : "minmax(0, 2fr) minmax(0, 1fr)",
        gap: "var(--space-4)",
      }}
    >
      <Card
        style={{
          gridColumn: isPhone ? "1 / -1" : undefined,
          gridRow: isPhone ? undefined : "1 / span 2",
        }}
      >
        <CardMedia ratio={isPhone ? 16 / 9 : 1.9} style={{ flex: 1 }}>
          <Lake />
        </CardMedia>
      </Card>
      <Card>
        <CardMedia ratio={isPhone ? 1.4 : 1.9} style={{ flex: 1 }}>
          <Room />
        </CardMedia>
      </Card>
      <Card>
        <CardMedia ratio={isPhone ? 1.4 : 1.9} style={{ flex: 1 }}>
          <Sauna />
        </CardMedia>
      </Card>
    </div>
  );
}

interface Booking {
  readonly stay: DayRange;
  readonly guests: number;
}

interface StayCardProps {
  readonly booking: Booking;
  readonly state?: "booked" | "cancelled";
}

function StayCard({ booking, state = "booked" }: StayCardProps) {
  const money = useMoney();
  const dates = useDates();
  const { stay, guests } = booking;
  return (
    <BookingCard
      icon={House}
      title="湖畔の家"
      note="スウェーデン、ヴェーネルン湖"
      from={{ time: dates.short(stay.from), place: "15:00から" }}
      to={{ time: dates.short(stay.to), place: "11:00まで" }}
      number="LV-4821"
      facts={[["人数", guests === 1 ? "1名" : \`\${String(guests)}名\`]]}
      price={money(priceOf(stay) + cleaningPrice)}
      state={state}
    />
  );
}

function saveToCalendar(name: string, { from, to }: DayRange) {
  const plain = (day: string) => day.replaceAll("-", "");
  const file = new Blob(
    [
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Stay//EN",
        "BEGIN:VEVENT",
        \`UID:\${from}@example.com\`,
        \`DTSTAMP:\${plain(from)}T000000Z\`,
        \`DTSTART;VALUE=DATE:\${plain(from)}\`,
        \`DTEND;VALUE=DATE:\${plain(to)}\`,
        \`SUMMARY:\${name}\`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\\r\\n"),
    ],
    { type: "text/calendar" },
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "stay.ics";
  link.click();
  URL.revokeObjectURL(link.href);
}

interface ChoiceProps {
  // What is booked already, while it is being changed.
  readonly booked: Booking | undefined;
  readonly onBook: (booking: Booking) => void;
  readonly onKeep: () => void;
}

function Choice({ booked, onBook, onKeep }: ChoiceProps) {
  const locale = useUiLocale();
  const isPhone = useNarrow(600);
  const money = useMoney();
  const dates = useDates();
  const { state, run } = useFeedback();
  const [stay, setStay] = useState<DayRange>(
    booked?.stay ?? { from: "2027-02-10", to: "2027-02-13" },
  );
  const [guests, setGuests] = useState(booked?.guests ?? 2);
  const nights = nightsOf(stay);
  const sum = priceOf(stay);
  const short = new Intl.NumberFormat(locale, {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isPhone
          ? "minmax(0, 1fr)"
          : "minmax(0, 1fr) minmax(0, 304px)",
        alignItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card>
        <Calendar
          aria-label="宿泊日程"
          mode="range"
          unit="nights"
          value={stay}
          onValueChange={setStay}
          min={firstDay}
          max={lastDay}
          unavailable={(day) => takenNights.includes(day)}
          dayNote={(day) =>
            day < firstDay || takenNights.includes(day)
              ? undefined
              : short.format(nightPrice(day) * 100)
          }
          style={{ width: "100%", padding: 0 }}
        />
      </Card>
      <Card>
        <DescriptionList
          items={[
            [
              "チェックイン",
              stay.from === "" ? "日付を選択" : dates.day(stay.from),
            ],
            [
              "チェックアウト",
              stay.to === "" ? "日付を選択" : dates.day(stay.to),
            ],
          ]}
        />
        <Field>
          <FieldLabel>人数</FieldLabel>
          <NumberField
            min={1}
            max={4}
            value={guests}
            onValueChange={(next) => setGuests(next ?? 1)}
          />
        </Field>
        <OrderSummary
          items={[]}
          parts={[
            [nights === 1 ? "1泊" : \`\${String(nights)}泊\`, money(sum)],
            ["清掃費", money(nights === 0 ? 0 : cleaningPrice)],
          ]}
          total={money(nights === 0 ? 0 : sum + cleaningPrice)}
          before={
            booked === undefined
              ? undefined
              : money(priceOf(booked.stay) + cleaningPrice)
          }
        />
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={nights === 0}
            onClick={() =>
              void run(async () => {
                await new Promise((resolve) => {
                  window.setTimeout(resolve, 1200);
                });
                window.setTimeout(() => onBook({ stay, guests }), 700);
              })
            }
          >
            {booked === undefined ? "予約する" : "日程を変更"}
          </FeedbackButton>
          {booked === undefined ? (
            <span
              style={{
                color: "var(--color-text-2)",
                fontSize: "var(--text-note)",
                lineHeight: "var(--leading-note)",
                textAlign: "center",
                textWrap: "var(--centered-wrap)",
              }}
            >
              2月3日までキャンセル無料
            </span>
          ) : (
            <Button tone="ghost" onClick={onKeep}>
              変更しない
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}

const buttons = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--group-gap)",
} as const;

export function Stay() {
  const money = useMoney();
  const [booking, setBooking] = useState<Booking>();
  const [view, setView] = useState<"choose" | "booked" | "cancelled">("choose");
  const [isAsking, setIsAsking] = useState(false);
  const sum =
    booking === undefined ? "" : money(priceOf(booking.stay) + cleaningPrice);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-8) 0 var(--space-12) var(--space-8)",
            }}
          >
            <Pictures />
            <div style={{ display: "grid", gap: "var(--space-3)" }}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "var(--space-2) var(--space-8)",
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    color: "var(--color-text-strong)",
                    fontSize: "var(--text-page)",
                    lineHeight: "var(--leading-page)",
                  }}
                >
                  湖畔の家
                </h2>
                <Rating value={4.8} count={64} />
              </div>
              <InlineMeta
                uniform
                items={[
                  "スウェーデン、ヴェーネルン湖",
                  "最大4名",
                  "2寝室",
                  "サウナ",
                  "手漕ぎボート",
                ]}
                style={{ flexWrap: "wrap" }}
              />
            </div>
            <ContentTransition value={view}>
              {view === "choose" || booking === undefined ? (
                <Choice
                  booked={booking}
                  onBook={(next) => {
                    setBooking(next);
                    setView("booked");
                  }}
                  onKeep={() => setView("booked")}
                />
              ) : (
                <Card
                  style={{
                    width: "100%",
                    maxWidth: 520,
                    marginInline: "auto",
                  }}
                >
                  {view === "cancelled" && (
                    <Notice tone="success" title="予約をキャンセルしました">
                      {\`\${sum}は2月5日までにカードへ返金されます。\`}
                    </Notice>
                  )}
                  <StayCard booking={booking} state={view} />
                  {view === "cancelled" ? (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        onClick={() => {
                          setBooking(undefined);
                          setView("choose");
                        }}
                      >
                        別の日程を選ぶ
                      </Button>
                    </div>
                  ) : (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        leading={<Icon icon={CalendarPlus} />}
                        onClick={() => saveToCalendar("湖畔の家", booking.stay)}
                      >
                        カレンダーに追加
                      </Button>
                      <Button tone="ghost" onClick={() => setView("choose")}>
                        日程を変更
                      </Button>
                      <Button tone="ghost" onClick={() => setIsAsking(true)}>
                        予約をキャンセル
                      </Button>
                    </div>
                  )}
                </Card>
              )}
            </ContentTransition>
          </main>
        </ScrollArea>
      </Page>
      <ConfirmDialog
        open={isAsking}
        tone="danger"
        title="予約をキャンセルしますか？"
        body={\`\${sum}が全額返金されます。\`}
        confirmLabel="予約をキャンセル"
        cancelLabel="変更しない"
        onCancel={() => setIsAsking(false)}
        onConfirm={() => {
          setIsAsking(false);
          setView("cancelled");
        }}
      />
    </div>
  );
}`,zh:`import { CalendarPlus, House } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { BookingCard } from "./ui/booking-card";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { type DayRange, dayOf, isoOf } from "./ui/calendar-days";
import { Card, CardMedia } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { DescriptionList, InlineMeta } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { Page } from "./ui/page";
import { Rating } from "./ui/rating";
import { ScrollArea } from "./ui/scroll-area";
import { formatDate, formatDateRange } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const takenNights = [
  "2027-02-13",
  "2027-02-14",
  "2027-02-19",
  "2027-02-20",
  "2027-02-26",
  "2027-02-27",
  "2027-03-05",
  "2027-03-06",
  "2027-03-07",
];

const firstDay = "2027-02-06";

const lastDay = "2027-03-31";

const cleaningPrice = 40;

const timeOf = (day: string) => new Date(\`\${day}T12:00\`).getTime();

const nightsOf = ({ from, to }: DayRange) =>
  from === "" ? 0 : Math.round((timeOf(to) - timeOf(from)) / 86_400_000);

const nightPrice = (day: string) =>
  [5, 6].includes(new Date(timeOf(day)).getDay()) ? 140 : 110;

function dayAfter(day: string, days: number) {
  const date = new Date(timeOf(day));
  date.setDate(date.getDate() + days);
  return isoOf(dayOf(date));
}

function priceOf(stay: DayRange) {
  let sum = 0;
  for (let night = 0; night < nightsOf(stay); night += 1)
    sum += nightPrice(dayAfter(stay.from, night));
  return sum;
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 5, { currency: "CNY", locale, short: true });
}

function useDates() {
  const locale = useUiLocale();
  return {
    day: (day: string) =>
      formatDate(timeOf(day), locale, { month: "short", weekday: true }),
    short: (day: string) => formatDate(timeOf(day), locale, { month: "short" }),
    range: ({ from, to }: DayRange) =>
      formatDateRange(timeOf(from), timeOf(to), locale),
  };
}

function Lake() {
  return (
    <svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="640" height="320" fill="#f3d9b8" />
      <circle cx="486" cy="92" r="34" fill="#e8895a" />
      <path fill="#a9b79a" d="M0 176c80-54 150-60 236-18s180 8 404-26v72H0Z" />
      <path fill="#7f9478" d="M0 190c120-30 220-24 330-8s210 0 310-14v40H0Z" />
      <rect y="200" width="640" height="120" fill="#7fa3b0" />
      <path fill="#5b7457" d="M0 208c120-14 250-10 372 6L322 232H0Z" />
      <path
        fill="#3f5a48"
        d="m62 74 26 60H36ZM62 104l32 66H30ZM62 140l36 66H26Z"
      />
      <path
        fill="#4b6753"
        d="m126 100 20 46h-40ZM126 124l26 50h-52ZM126 152l30 54H96Z"
      />
      <path fill="#a5432f" d="M196 142h118v70H196Z" />
      <path fill="#4a2f28" d="m184 144 71-50 71 50Z" />
      <path fill="#4a2f28" d="M288 96h14v30h-14Z" />
      <path fill="#fbeeda" d="M212 160h24v24h-24ZM274 160h24v24h-24Z" />
      <path fill="#f6c968" d="M215 163h18v18h-18ZM277 163h18v18h-18Z" />
      <path fill="#fbeeda" d="M246 164h18v48h-18Z" />
      <g fill="#6b4a3a">
        <path d="M314 212h108v7H314Z" />
        <path d="M336 219h6v22h-6ZM374 219h6v22h-6ZM410 219h6v22h-6Z" />
      </g>
      <path fill="#fbeeda" d="M452 226h92l-14 20h-62Z" />
      <path
        fill="none"
        stroke="#fbeeda"
        strokeWidth="3"
        strokeLinecap="round"
        d="m488 238-40-22M508 238l42-20"
      />
      <path
        fill="none"
        stroke="#a9c3cb"
        strokeWidth="4"
        strokeLinecap="round"
        d="M60 262h70M190 282h100M430 276h64M540 258h50M330 256h30M96 300h44M476 302h90"
      />
    </svg>
  );
}

function Room() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="200" fill="#e9dcc6" />
      <rect y="160" width="320" height="40" fill="#b98d64" />
      <rect x="196" y="28" width="84" height="74" rx="4" fill="#fffaf0" />
      <path fill="#a9c9cf" d="M202 34h33v62h-33ZM241 34h33v62h-33Z" />
      <path fill="#8b5e3c" d="M34 92h10v84H34ZM168 118h10v58h-10Z" />
      <path fill="#fffaf0" d="M44 124h124v32H44Z" />
      <path fill="#5f7f9c" d="M86 118h82a10 10 0 0 1 10 10v30H86Z" />
      <rect x="48" y="108" width="36" height="20" rx="8" fill="#fffaf0" />
      <path
        fill="none"
        stroke="#4a3a2c"
        strokeWidth="4"
        d="M242 176v-32M226 144h32"
      />
      <path fill="#e8b04f" d="M230 144l5-18h14l5 18Z" />
    </svg>
  );
}

function Sauna() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="200" fill="#8a5a3b" />
      <g fill="#a06c48">
        <path d="M0 24h320v20H0ZM0 72h320v20H0ZM0 120h320v20H0Z" />
      </g>
      <path fill="#d9a673" d="M0 128h196v14H0ZM0 160h226v14H0Z" />
      <path
        fill="#6d4329"
        d="M16 142h12v58H16ZM168 142h12v18h-12ZM196 174h12v26h-12Z"
      />
      <path fill="#33291f" d="M246 118h56v82h-56Z" />
      <path fill="#e8895a" d="M256 152h36v26h-36Z" />
      <g fill="#c9c2b6">
        <circle cx="258" cy="112" r="9" />
        <circle cx="276" cy="109" r="10" />
        <circle cx="292" cy="113" r="8" />
      </g>
      <path
        fill="none"
        stroke="#f3e6d2"
        strokeWidth="5"
        strokeLinecap="round"
        d="M262 88c-8-12 8-18 0-32M282 84c-8-12 8-18 0-32"
      />
      <path fill="#f3e6d2" d="M58 112h44v16H58Z" />
    </svg>
  );
}

function Pictures() {
  const isPhone = useNarrow(600);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isPhone
          ? "repeat(2, minmax(0, 1fr))"
          : "minmax(0, 2fr) minmax(0, 1fr)",
        gap: "var(--space-4)",
      }}
    >
      <Card
        style={{
          gridColumn: isPhone ? "1 / -1" : undefined,
          gridRow: isPhone ? undefined : "1 / span 2",
        }}
      >
        <CardMedia ratio={isPhone ? 16 / 9 : 1.9} style={{ flex: 1 }}>
          <Lake />
        </CardMedia>
      </Card>
      <Card>
        <CardMedia ratio={isPhone ? 1.4 : 1.9} style={{ flex: 1 }}>
          <Room />
        </CardMedia>
      </Card>
      <Card>
        <CardMedia ratio={isPhone ? 1.4 : 1.9} style={{ flex: 1 }}>
          <Sauna />
        </CardMedia>
      </Card>
    </div>
  );
}

interface Booking {
  readonly stay: DayRange;
  readonly guests: number;
}

interface StayCardProps {
  readonly booking: Booking;
  readonly state?: "booked" | "cancelled";
}

function StayCard({ booking, state = "booked" }: StayCardProps) {
  const money = useMoney();
  const dates = useDates();
  const { stay, guests } = booking;
  return (
    <BookingCard
      icon={House}
      title="湖畔木屋"
      note="瑞典维纳恩湖"
      from={{ time: dates.short(stay.from), place: "15:00 后" }}
      to={{ time: dates.short(stay.to), place: "11:00 前" }}
      number="LV-4821"
      facts={[["房客", guests === 1 ? "1 人" : \`\${String(guests)} 人\`]]}
      price={money(priceOf(stay) + cleaningPrice)}
      state={state}
    />
  );
}

function saveToCalendar(name: string, { from, to }: DayRange) {
  const plain = (day: string) => day.replaceAll("-", "");
  const file = new Blob(
    [
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Stay//EN",
        "BEGIN:VEVENT",
        \`UID:\${from}@example.com\`,
        \`DTSTAMP:\${plain(from)}T000000Z\`,
        \`DTSTART;VALUE=DATE:\${plain(from)}\`,
        \`DTEND;VALUE=DATE:\${plain(to)}\`,
        \`SUMMARY:\${name}\`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\\r\\n"),
    ],
    { type: "text/calendar" },
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "stay.ics";
  link.click();
  URL.revokeObjectURL(link.href);
}

interface ChoiceProps {
  // What is booked already, while it is being changed.
  readonly booked: Booking | undefined;
  readonly onBook: (booking: Booking) => void;
  readonly onKeep: () => void;
}

function Choice({ booked, onBook, onKeep }: ChoiceProps) {
  const locale = useUiLocale();
  const isPhone = useNarrow(600);
  const money = useMoney();
  const dates = useDates();
  const { state, run } = useFeedback();
  const [stay, setStay] = useState<DayRange>(
    booked?.stay ?? { from: "2027-02-10", to: "2027-02-13" },
  );
  const [guests, setGuests] = useState(booked?.guests ?? 2);
  const nights = nightsOf(stay);
  const sum = priceOf(stay);
  const short = new Intl.NumberFormat(locale, {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isPhone
          ? "minmax(0, 1fr)"
          : "minmax(0, 1fr) minmax(0, 304px)",
        alignItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card>
        <Calendar
          aria-label="入住日期"
          mode="range"
          unit="nights"
          value={stay}
          onValueChange={setStay}
          min={firstDay}
          max={lastDay}
          unavailable={(day) => takenNights.includes(day)}
          dayNote={(day) =>
            day < firstDay || takenNights.includes(day)
              ? undefined
              : short.format(nightPrice(day) * 5)
          }
          style={{ width: "100%", padding: 0 }}
        />
      </Card>
      <Card>
        <DescriptionList
          items={[
            ["入住", stay.from === "" ? "选择日期" : dates.day(stay.from)],
            ["退房", stay.to === "" ? "选择日期" : dates.day(stay.to)],
          ]}
        />
        <Field>
          <FieldLabel>房客</FieldLabel>
          <NumberField
            min={1}
            max={4}
            value={guests}
            onValueChange={(next) => setGuests(next ?? 1)}
          />
        </Field>
        <OrderSummary
          items={[]}
          parts={[
            [nights === 1 ? "1 晚" : \`\${String(nights)} 晚\`, money(sum)],
            ["清洁费", money(nights === 0 ? 0 : cleaningPrice)],
          ]}
          total={money(nights === 0 ? 0 : sum + cleaningPrice)}
          before={
            booked === undefined
              ? undefined
              : money(priceOf(booked.stay) + cleaningPrice)
          }
        />
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={nights === 0}
            onClick={() =>
              void run(async () => {
                await new Promise((resolve) => {
                  window.setTimeout(resolve, 1200);
                });
                window.setTimeout(() => onBook({ stay, guests }), 700);
              })
            }
          >
            {booked === undefined ? "预订" : "保存新日期"}
          </FeedbackButton>
          {booked === undefined ? (
            <span
              style={{
                color: "var(--color-text-2)",
                fontSize: "var(--text-note)",
                lineHeight: "var(--leading-note)",
                textAlign: "center",
                textWrap: "var(--centered-wrap)",
              }}
            >
              2 月 3 日前可免费取消
            </span>
          ) : (
            <Button tone="ghost" onClick={onKeep}>
              保留原预订
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}

const buttons = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--group-gap)",
} as const;

export function Stay() {
  const money = useMoney();
  const [booking, setBooking] = useState<Booking>();
  const [view, setView] = useState<"choose" | "booked" | "cancelled">("choose");
  const [isAsking, setIsAsking] = useState(false);
  const sum =
    booking === undefined ? "" : money(priceOf(booking.stay) + cleaningPrice);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-8) 0 var(--space-12) var(--space-8)",
            }}
          >
            <Pictures />
            <div style={{ display: "grid", gap: "var(--space-3)" }}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "var(--space-2) var(--space-8)",
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    color: "var(--color-text-strong)",
                    fontSize: "var(--text-page)",
                    lineHeight: "var(--leading-page)",
                  }}
                >
                  湖畔木屋
                </h2>
                <Rating value={4.8} count={64} />
              </div>
              <InlineMeta
                uniform
                items={[
                  "瑞典维纳恩湖",
                  "可住 4 人",
                  "2 间卧室",
                  "桑拿房",
                  "划桨小船",
                ]}
                style={{ flexWrap: "wrap" }}
              />
            </div>
            <ContentTransition value={view}>
              {view === "choose" || booking === undefined ? (
                <Choice
                  booked={booking}
                  onBook={(next) => {
                    setBooking(next);
                    setView("booked");
                  }}
                  onKeep={() => setView("booked")}
                />
              ) : (
                <Card
                  style={{
                    width: "100%",
                    maxWidth: 520,
                    marginInline: "auto",
                  }}
                >
                  {view === "cancelled" && (
                    <Notice tone="success" title="住宿已取消">
                      {\`\${sum}将于 2 月 5 日前退回你的银行卡。\`}
                    </Notice>
                  )}
                  <StayCard booking={booking} state={view} />
                  {view === "cancelled" ? (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        onClick={() => {
                          setBooking(undefined);
                          setView("choose");
                        }}
                      >
                        重选日期
                      </Button>
                    </div>
                  ) : (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        leading={<Icon icon={CalendarPlus} />}
                        onClick={() => saveToCalendar("湖畔木屋", booking.stay)}
                      >
                        添加到日历
                      </Button>
                      <Button tone="ghost" onClick={() => setView("choose")}>
                        修改日期
                      </Button>
                      <Button tone="ghost" onClick={() => setIsAsking(true)}>
                        取消预订
                      </Button>
                    </div>
                  )}
                </Card>
              )}
            </ContentTransition>
          </main>
        </ScrollArea>
      </Page>
      <ConfirmDialog
        open={isAsking}
        tone="danger"
        title="确定取消住宿吗？"
        body={\`你将获得 \${sum} 全额退款。\`}
        confirmLabel="取消预订"
        cancelLabel="保留原预订"
        onCancel={() => setIsAsking(false)}
        onConfirm={() => {
          setIsAsking(false);
          setView("cancelled");
        }}
      />
    </div>
  );
}`,en:`import { CalendarPlus, House } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { BookingCard } from "./ui/booking-card";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { type DayRange, dayOf, isoOf } from "./ui/calendar-days";
import { Card, CardMedia } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { DescriptionList, InlineMeta } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { NumberField } from "./ui/number-field";
import { OrderSummary } from "./ui/order-summary";
import { Page } from "./ui/page";
import { Rating } from "./ui/rating";
import { ScrollArea } from "./ui/scroll-area";
import { formatDate, formatDateRange } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const takenNights = [
  "2027-02-13",
  "2027-02-14",
  "2027-02-19",
  "2027-02-20",
  "2027-02-26",
  "2027-02-27",
  "2027-03-05",
  "2027-03-06",
  "2027-03-07",
];

const firstDay = "2027-02-06";

const lastDay = "2027-03-31";

const cleaningPrice = 40;

const timeOf = (day: string) => new Date(\`\${day}T12:00\`).getTime();

const nightsOf = ({ from, to }: DayRange) =>
  from === "" ? 0 : Math.round((timeOf(to) - timeOf(from)) / 86_400_000);

const nightPrice = (day: string) =>
  [5, 6].includes(new Date(timeOf(day)).getDay()) ? 140 : 110;

function dayAfter(day: string, days: number) {
  const date = new Date(timeOf(day));
  date.setDate(date.getDate() + days);
  return isoOf(dayOf(date));
}

function priceOf(stay: DayRange) {
  let sum = 0;
  for (let night = 0; night < nightsOf(stay); night += 1)
    sum += nightPrice(dayAfter(stay.from, night));
  return sum;
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 1, { currency: "USD", locale, short: true });
}

function useDates() {
  const locale = useUiLocale();
  return {
    day: (day: string) =>
      formatDate(timeOf(day), locale, { month: "short", weekday: true }),
    short: (day: string) => formatDate(timeOf(day), locale, { month: "short" }),
    range: ({ from, to }: DayRange) =>
      formatDateRange(timeOf(from), timeOf(to), locale),
  };
}

function Lake() {
  return (
    <svg viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="640" height="320" fill="#f3d9b8" />
      <circle cx="486" cy="92" r="34" fill="#e8895a" />
      <path fill="#a9b79a" d="M0 176c80-54 150-60 236-18s180 8 404-26v72H0Z" />
      <path fill="#7f9478" d="M0 190c120-30 220-24 330-8s210 0 310-14v40H0Z" />
      <rect y="200" width="640" height="120" fill="#7fa3b0" />
      <path fill="#5b7457" d="M0 208c120-14 250-10 372 6L322 232H0Z" />
      <path
        fill="#3f5a48"
        d="m62 74 26 60H36ZM62 104l32 66H30ZM62 140l36 66H26Z"
      />
      <path
        fill="#4b6753"
        d="m126 100 20 46h-40ZM126 124l26 50h-52ZM126 152l30 54H96Z"
      />
      <path fill="#a5432f" d="M196 142h118v70H196Z" />
      <path fill="#4a2f28" d="m184 144 71-50 71 50Z" />
      <path fill="#4a2f28" d="M288 96h14v30h-14Z" />
      <path fill="#fbeeda" d="M212 160h24v24h-24ZM274 160h24v24h-24Z" />
      <path fill="#f6c968" d="M215 163h18v18h-18ZM277 163h18v18h-18Z" />
      <path fill="#fbeeda" d="M246 164h18v48h-18Z" />
      <g fill="#6b4a3a">
        <path d="M314 212h108v7H314Z" />
        <path d="M336 219h6v22h-6ZM374 219h6v22h-6ZM410 219h6v22h-6Z" />
      </g>
      <path fill="#fbeeda" d="M452 226h92l-14 20h-62Z" />
      <path
        fill="none"
        stroke="#fbeeda"
        strokeWidth="3"
        strokeLinecap="round"
        d="m488 238-40-22M508 238l42-20"
      />
      <path
        fill="none"
        stroke="#a9c3cb"
        strokeWidth="4"
        strokeLinecap="round"
        d="M60 262h70M190 282h100M430 276h64M540 258h50M330 256h30M96 300h44M476 302h90"
      />
    </svg>
  );
}

function Room() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="200" fill="#e9dcc6" />
      <rect y="160" width="320" height="40" fill="#b98d64" />
      <rect x="196" y="28" width="84" height="74" rx="4" fill="#fffaf0" />
      <path fill="#a9c9cf" d="M202 34h33v62h-33ZM241 34h33v62h-33Z" />
      <path fill="#8b5e3c" d="M34 92h10v84H34ZM168 118h10v58h-10Z" />
      <path fill="#fffaf0" d="M44 124h124v32H44Z" />
      <path fill="#5f7f9c" d="M86 118h82a10 10 0 0 1 10 10v30H86Z" />
      <rect x="48" y="108" width="36" height="20" rx="8" fill="#fffaf0" />
      <path
        fill="none"
        stroke="#4a3a2c"
        strokeWidth="4"
        d="M242 176v-32M226 144h32"
      />
      <path fill="#e8b04f" d="M230 144l5-18h14l5 18Z" />
    </svg>
  );
}

function Sauna() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="200" fill="#8a5a3b" />
      <g fill="#a06c48">
        <path d="M0 24h320v20H0ZM0 72h320v20H0ZM0 120h320v20H0Z" />
      </g>
      <path fill="#d9a673" d="M0 128h196v14H0ZM0 160h226v14H0Z" />
      <path
        fill="#6d4329"
        d="M16 142h12v58H16ZM168 142h12v18h-12ZM196 174h12v26h-12Z"
      />
      <path fill="#33291f" d="M246 118h56v82h-56Z" />
      <path fill="#e8895a" d="M256 152h36v26h-36Z" />
      <g fill="#c9c2b6">
        <circle cx="258" cy="112" r="9" />
        <circle cx="276" cy="109" r="10" />
        <circle cx="292" cy="113" r="8" />
      </g>
      <path
        fill="none"
        stroke="#f3e6d2"
        strokeWidth="5"
        strokeLinecap="round"
        d="M262 88c-8-12 8-18 0-32M282 84c-8-12 8-18 0-32"
      />
      <path fill="#f3e6d2" d="M58 112h44v16H58Z" />
    </svg>
  );
}

function Pictures() {
  const isPhone = useNarrow(600);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isPhone
          ? "repeat(2, minmax(0, 1fr))"
          : "minmax(0, 2fr) minmax(0, 1fr)",
        gap: "var(--space-4)",
      }}
    >
      <Card
        style={{
          gridColumn: isPhone ? "1 / -1" : undefined,
          gridRow: isPhone ? undefined : "1 / span 2",
        }}
      >
        <CardMedia ratio={isPhone ? 16 / 9 : 1.9} style={{ flex: 1 }}>
          <Lake />
        </CardMedia>
      </Card>
      <Card>
        <CardMedia ratio={isPhone ? 1.4 : 1.9} style={{ flex: 1 }}>
          <Room />
        </CardMedia>
      </Card>
      <Card>
        <CardMedia ratio={isPhone ? 1.4 : 1.9} style={{ flex: 1 }}>
          <Sauna />
        </CardMedia>
      </Card>
    </div>
  );
}

interface Booking {
  readonly stay: DayRange;
  readonly guests: number;
}

interface StayCardProps {
  readonly booking: Booking;
  readonly state?: "booked" | "cancelled";
}

function StayCard({ booking, state = "booked" }: StayCardProps) {
  const money = useMoney();
  const dates = useDates();
  const { stay, guests } = booking;
  return (
    <BookingCard
      icon={House}
      title="Lakefront house"
      note="Lake Vänern, Sweden"
      from={{ time: dates.short(stay.from), place: "from 3:00 PM" }}
      to={{ time: dates.short(stay.to), place: "until 11:00 AM" }}
      number="LV-4821"
      facts={[
        ["Guests", guests === 1 ? "1 guest" : \`\${String(guests)} guests\`],
      ]}
      price={money(priceOf(stay) + cleaningPrice)}
      state={state}
    />
  );
}

function saveToCalendar(name: string, { from, to }: DayRange) {
  const plain = (day: string) => day.replaceAll("-", "");
  const file = new Blob(
    [
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Stay//EN",
        "BEGIN:VEVENT",
        \`UID:\${from}@example.com\`,
        \`DTSTAMP:\${plain(from)}T000000Z\`,
        \`DTSTART;VALUE=DATE:\${plain(from)}\`,
        \`DTEND;VALUE=DATE:\${plain(to)}\`,
        \`SUMMARY:\${name}\`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\\r\\n"),
    ],
    { type: "text/calendar" },
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "stay.ics";
  link.click();
  URL.revokeObjectURL(link.href);
}

interface ChoiceProps {
  // What is booked already, while it is being changed.
  readonly booked: Booking | undefined;
  readonly onBook: (booking: Booking) => void;
  readonly onKeep: () => void;
}

function Choice({ booked, onBook, onKeep }: ChoiceProps) {
  const locale = useUiLocale();
  const isPhone = useNarrow(600);
  const money = useMoney();
  const dates = useDates();
  const { state, run } = useFeedback();
  const [stay, setStay] = useState<DayRange>(
    booked?.stay ?? { from: "2027-02-10", to: "2027-02-13" },
  );
  const [guests, setGuests] = useState(booked?.guests ?? 2);
  const nights = nightsOf(stay);
  const sum = priceOf(stay);
  const short = new Intl.NumberFormat(locale, {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isPhone
          ? "minmax(0, 1fr)"
          : "minmax(0, 1fr) minmax(0, 304px)",
        alignItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card>
        <Calendar
          aria-label="Stay dates"
          mode="range"
          unit="nights"
          value={stay}
          onValueChange={setStay}
          min={firstDay}
          max={lastDay}
          unavailable={(day) => takenNights.includes(day)}
          dayNote={(day) =>
            day < firstDay || takenNights.includes(day)
              ? undefined
              : short.format(nightPrice(day) * 1)
          }
          style={{ width: "100%", padding: 0 }}
        />
      </Card>
      <Card>
        <DescriptionList
          items={[
            ["Check-in", stay.from === "" ? "Add date" : dates.day(stay.from)],
            ["Check-out", stay.to === "" ? "Add date" : dates.day(stay.to)],
          ]}
        />
        <Field>
          <FieldLabel>Guests</FieldLabel>
          <NumberField
            min={1}
            max={4}
            value={guests}
            onValueChange={(next) => setGuests(next ?? 1)}
          />
        </Field>
        <OrderSummary
          items={[]}
          parts={[
            [nights === 1 ? "1 night" : \`\${String(nights)} nights\`, money(sum)],
            ["Cleaning fee", money(nights === 0 ? 0 : cleaningPrice)],
          ]}
          total={money(nights === 0 ? 0 : sum + cleaningPrice)}
          before={
            booked === undefined
              ? undefined
              : money(priceOf(booked.stay) + cleaningPrice)
          }
        />
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={nights === 0}
            onClick={() =>
              void run(async () => {
                await new Promise((resolve) => {
                  window.setTimeout(resolve, 1200);
                });
                window.setTimeout(() => onBook({ stay, guests }), 700);
              })
            }
          >
            {booked === undefined ? "Reserve" : "Save new dates"}
          </FeedbackButton>
          {booked === undefined ? (
            <span
              style={{
                color: "var(--color-text-2)",
                fontSize: "var(--text-note)",
                lineHeight: "var(--leading-note)",
                textAlign: "center",
                textWrap: "var(--centered-wrap)",
              }}
            >
              Free cancellation until Feb 3
            </span>
          ) : (
            <Button tone="ghost" onClick={onKeep}>
              Keep reservation
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}

const buttons = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--group-gap)",
} as const;

export function Stay() {
  const money = useMoney();
  const [booking, setBooking] = useState<Booking>();
  const [view, setView] = useState<"choose" | "booked" | "cancelled">("choose");
  const [isAsking, setIsAsking] = useState(false);
  const sum =
    booking === undefined ? "" : money(priceOf(booking.stay) + cleaningPrice);
  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-8) 0 var(--space-12) var(--space-8)",
            }}
          >
            <Pictures />
            <div style={{ display: "grid", gap: "var(--space-3)" }}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "var(--space-2) var(--space-8)",
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    color: "var(--color-text-strong)",
                    fontSize: "var(--text-page)",
                    lineHeight: "var(--leading-page)",
                  }}
                >
                  Lakefront house
                </h2>
                <Rating value={4.8} count={64} />
              </div>
              <InlineMeta
                uniform
                items={[
                  "Lake Vänern, Sweden",
                  "4 guests",
                  "2 bedrooms",
                  "Sauna",
                  "Rowboat",
                ]}
                style={{ flexWrap: "wrap" }}
              />
            </div>
            <ContentTransition value={view}>
              {view === "choose" || booking === undefined ? (
                <Choice
                  booked={booking}
                  onBook={(next) => {
                    setBooking(next);
                    setView("booked");
                  }}
                  onKeep={() => setView("booked")}
                />
              ) : (
                <Card
                  style={{
                    width: "100%",
                    maxWidth: 520,
                    marginInline: "auto",
                  }}
                >
                  {view === "cancelled" && (
                    <Notice tone="success" title="Your stay is canceled">
                      {\`\${sum} will be refunded to your card by Feb 5.\`}
                    </Notice>
                  )}
                  <StayCard booking={booking} state={view} />
                  {view === "cancelled" ? (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        onClick={() => {
                          setBooking(undefined);
                          setView("choose");
                        }}
                      >
                        Choose new dates
                      </Button>
                    </div>
                  ) : (
                    <div style={buttons}>
                      <Button
                        tone="primary"
                        leading={<Icon icon={CalendarPlus} />}
                        onClick={() =>
                          saveToCalendar("Lakefront house", booking.stay)
                        }
                      >
                        Add to calendar
                      </Button>
                      <Button tone="ghost" onClick={() => setView("choose")}>
                        Change dates
                      </Button>
                      <Button tone="ghost" onClick={() => setIsAsking(true)}>
                        Cancel stay
                      </Button>
                    </div>
                  )}
                </Card>
              )}
            </ContentTransition>
          </main>
        </ScrollArea>
      </Page>
      <ConfirmDialog
        open={isAsking}
        tone="danger"
        title="Cancel your stay?"
        body={\`You'll get a full refund of \${sum}.\`}
        confirmLabel="Cancel stay"
        cancelLabel="Keep reservation"
        onCancel={() => setIsAsking(false)}
        onConfirm={() => {
          setIsAsking(false);
          setView("cancelled");
        }}
      />
    </div>
  );
}`,key:`holiday-stay.code.stay`},needs:{parts:[`alert-dialog`,`booking-card`,`button`,`calendar`,`calendar-days`,`card`,`content-transition`,`feedback`,`field`,`icon`,`metadata`,`money-format`,`notice`,`number-field`,`order-summary`,`page`,`rating`,`scroll-area`,`time-format`,`ui-text`,`use-narrow`],packages:[]},title:e.exampleStay,flush:!0,of:ce}),(0,I.jsx)(_,{id:`what-can-happen`,code:{ja:`import { House } from "lucide-react";
import { useState } from "react";
import { BookingCard } from "./ui/booking-card";
import { Button } from "./ui/button";
import { type DayRange, dayOf, isoOf } from "./ui/calendar-days";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { formatDate, formatDateRange } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const cleaningPrice = 40;

const timeOf = (day: string) => new Date(\`\${day}T12:00\`).getTime();

const nightsOf = ({ from, to }: DayRange) =>
  from === "" ? 0 : Math.round((timeOf(to) - timeOf(from)) / 86_400_000);

const nightPrice = (day: string) =>
  [5, 6].includes(new Date(timeOf(day)).getDay()) ? 140 : 110;

function dayAfter(day: string, days: number) {
  const date = new Date(timeOf(day));
  date.setDate(date.getDate() + days);
  return isoOf(dayOf(date));
}

function priceOf(stay: DayRange) {
  let sum = 0;
  for (let night = 0; night < nightsOf(stay); night += 1)
    sum += nightPrice(dayAfter(stay.from, night));
  return sum;
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 100, { currency: "JPY", locale, short: true });
}

function useDates() {
  const locale = useUiLocale();
  return {
    day: (day: string) =>
      formatDate(timeOf(day), locale, { month: "short", weekday: true }),
    short: (day: string) => formatDate(timeOf(day), locale, { month: "short" }),
    range: ({ from, to }: DayRange) =>
      formatDateRange(timeOf(from), timeOf(to), locale),
  };
}

interface Booking {
  readonly stay: DayRange;
  readonly guests: number;
}

interface StayCardProps {
  readonly booking: Booking;
  readonly state?: "booked" | "cancelled";
}

function StayCard({ booking, state = "booked" }: StayCardProps) {
  const money = useMoney();
  const dates = useDates();
  const { stay, guests } = booking;
  return (
    <BookingCard
      icon={House}
      title="湖畔の家"
      note="スウェーデン、ヴェーネルン湖"
      from={{ time: dates.short(stay.from), place: "15:00から" }}
      to={{ time: dates.short(stay.to), place: "11:00まで" }}
      number="LV-4821"
      facts={[["人数", guests === 1 ? "1名" : \`\${String(guests)}名\`]]}
      price={money(priceOf(stay) + cleaningPrice)}
      state={state}
    />
  );
}

const buttons = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--group-gap)",
} as const;

export function WhatCanHappen() {
  const money = useMoney();
  const [state, setState] = useState("taken");
  const booking = { stay: { from: "2027-02-16", to: "2027-02-19" }, guests: 2 };
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label="状態"
        widths="own"
        options={[
          { value: "taken", label: "直前に満室" },
          { value: "changed", label: "変更済み" },
          { value: "cancelled", label: "キャンセル済み" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ContentTransition value={state} style={{ width: "100%" }}>
        <Card>
          {state === "taken" && (
            <>
              <Notice tone="warning" title="2月12日は直前に予約されました">
                2月16日から3泊の空きがあります。
              </Notice>
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("changed")}>
                  2月16日〜19日で予約
                </Button>
              </div>
            </>
          )}
          {state === "changed" && (
            <>
              <Notice tone="success" title="日程を変更しました">
                {\`1泊分の追加料金として\${money(110)}がカードに請求されました。\`}
              </Notice>
              <StayCard booking={booking} />
              <div style={buttons}>
                <Button tone="ghost" onClick={() => setState("cancelled")}>
                  予約をキャンセル
                </Button>
              </div>
            </>
          )}
          {state === "cancelled" && (
            <>
              <Notice tone="success" title="予約をキャンセルしました">
                {\`\${money(priceOf(booking.stay) + cleaningPrice)}は2月5日までにカードへ返金されます。\`}
              </Notice>
              <StayCard booking={booking} state="cancelled" />
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("taken")}>
                  別の日程を選ぶ
                </Button>
              </div>
            </>
          )}
        </Card>
      </ContentTransition>
    </div>
  );
}`,zh:`import { House } from "lucide-react";
import { useState } from "react";
import { BookingCard } from "./ui/booking-card";
import { Button } from "./ui/button";
import { type DayRange, dayOf, isoOf } from "./ui/calendar-days";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { formatDate, formatDateRange } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const cleaningPrice = 40;

const timeOf = (day: string) => new Date(\`\${day}T12:00\`).getTime();

const nightsOf = ({ from, to }: DayRange) =>
  from === "" ? 0 : Math.round((timeOf(to) - timeOf(from)) / 86_400_000);

const nightPrice = (day: string) =>
  [5, 6].includes(new Date(timeOf(day)).getDay()) ? 140 : 110;

function dayAfter(day: string, days: number) {
  const date = new Date(timeOf(day));
  date.setDate(date.getDate() + days);
  return isoOf(dayOf(date));
}

function priceOf(stay: DayRange) {
  let sum = 0;
  for (let night = 0; night < nightsOf(stay); night += 1)
    sum += nightPrice(dayAfter(stay.from, night));
  return sum;
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 5, { currency: "CNY", locale, short: true });
}

function useDates() {
  const locale = useUiLocale();
  return {
    day: (day: string) =>
      formatDate(timeOf(day), locale, { month: "short", weekday: true }),
    short: (day: string) => formatDate(timeOf(day), locale, { month: "short" }),
    range: ({ from, to }: DayRange) =>
      formatDateRange(timeOf(from), timeOf(to), locale),
  };
}

interface Booking {
  readonly stay: DayRange;
  readonly guests: number;
}

interface StayCardProps {
  readonly booking: Booking;
  readonly state?: "booked" | "cancelled";
}

function StayCard({ booking, state = "booked" }: StayCardProps) {
  const money = useMoney();
  const dates = useDates();
  const { stay, guests } = booking;
  return (
    <BookingCard
      icon={House}
      title="湖畔木屋"
      note="瑞典维纳恩湖"
      from={{ time: dates.short(stay.from), place: "15:00 后" }}
      to={{ time: dates.short(stay.to), place: "11:00 前" }}
      number="LV-4821"
      facts={[["房客", guests === 1 ? "1 人" : \`\${String(guests)} 人\`]]}
      price={money(priceOf(stay) + cleaningPrice)}
      state={state}
    />
  );
}

const buttons = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--group-gap)",
} as const;

export function WhatCanHappen() {
  const money = useMoney();
  const [state, setState] = useState("taken");
  const booking = { stay: { from: "2027-02-16", to: "2027-02-19" }, guests: 2 };
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label="状态"
        widths="own"
        options={[
          { value: "taken", label: "刚被订走" },
          { value: "changed", label: "已改期" },
          { value: "cancelled", label: "已取消" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ContentTransition value={state} style={{ width: "100%" }}>
        <Card>
          {state === "taken" && (
            <>
              <Notice tone="warning" title="2 月 12 日刚刚被人订走">
                2 月 16 日起连续三晚仍可预订。
              </Notice>
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("changed")}>
                  改订 2 月 16 日至 19 日
                </Button>
              </div>
            </>
          )}
          {state === "changed" && (
            <>
              <Notice tone="success" title="入住日期已更新">
                {\`已从你的银行卡扣取增加一晚的差价 \${money(110)}。\`}
              </Notice>
              <StayCard booking={booking} />
              <div style={buttons}>
                <Button tone="ghost" onClick={() => setState("cancelled")}>
                  取消预订
                </Button>
              </div>
            </>
          )}
          {state === "cancelled" && (
            <>
              <Notice tone="success" title="住宿已取消">
                {\`\${money(priceOf(booking.stay) + cleaningPrice)}将于 2 月 5 日前退回你的银行卡。\`}
              </Notice>
              <StayCard booking={booking} state="cancelled" />
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("taken")}>
                  重选日期
                </Button>
              </div>
            </>
          )}
        </Card>
      </ContentTransition>
    </div>
  );
}`,en:`import { House } from "lucide-react";
import { useState } from "react";
import { BookingCard } from "./ui/booking-card";
import { Button } from "./ui/button";
import { type DayRange, dayOf, isoOf } from "./ui/calendar-days";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { formatMoney } from "./ui/money-format";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { formatDate, formatDateRange } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const cleaningPrice = 40;

const timeOf = (day: string) => new Date(\`\${day}T12:00\`).getTime();

const nightsOf = ({ from, to }: DayRange) =>
  from === "" ? 0 : Math.round((timeOf(to) - timeOf(from)) / 86_400_000);

const nightPrice = (day: string) =>
  [5, 6].includes(new Date(timeOf(day)).getDay()) ? 140 : 110;

function dayAfter(day: string, days: number) {
  const date = new Date(timeOf(day));
  date.setDate(date.getDate() + days);
  return isoOf(dayOf(date));
}

function priceOf(stay: DayRange) {
  let sum = 0;
  for (let night = 0; night < nightsOf(stay); night += 1)
    sum += nightPrice(dayAfter(stay.from, night));
  return sum;
}

function useMoney() {
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount * 1, { currency: "USD", locale, short: true });
}

function useDates() {
  const locale = useUiLocale();
  return {
    day: (day: string) =>
      formatDate(timeOf(day), locale, { month: "short", weekday: true }),
    short: (day: string) => formatDate(timeOf(day), locale, { month: "short" }),
    range: ({ from, to }: DayRange) =>
      formatDateRange(timeOf(from), timeOf(to), locale),
  };
}

interface Booking {
  readonly stay: DayRange;
  readonly guests: number;
}

interface StayCardProps {
  readonly booking: Booking;
  readonly state?: "booked" | "cancelled";
}

function StayCard({ booking, state = "booked" }: StayCardProps) {
  const money = useMoney();
  const dates = useDates();
  const { stay, guests } = booking;
  return (
    <BookingCard
      icon={House}
      title="Lakefront house"
      note="Lake Vänern, Sweden"
      from={{ time: dates.short(stay.from), place: "from 3:00 PM" }}
      to={{ time: dates.short(stay.to), place: "until 11:00 AM" }}
      number="LV-4821"
      facts={[
        ["Guests", guests === 1 ? "1 guest" : \`\${String(guests)} guests\`],
      ]}
      price={money(priceOf(stay) + cleaningPrice)}
      state={state}
    />
  );
}

const buttons = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "var(--group-gap)",
} as const;

export function WhatCanHappen() {
  const money = useMoney();
  const [state, setState] = useState("taken");
  const booking = { stay: { from: "2027-02-16", to: "2027-02-19" }, guests: 2 };
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label="Status"
        widths="own"
        options={[
          { value: "taken", label: "Just booked" },
          { value: "changed", label: "Updated" },
          { value: "cancelled", label: "Canceled" },
        ]}
        value={state}
        onValueChange={setState}
      />
      <ContentTransition value={state} style={{ width: "100%" }}>
        <Card>
          {state === "taken" && (
            <>
              <Notice tone="warning" title="Someone just booked Feb 12">
                The house is available for three nights starting Feb 16.
              </Notice>
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("changed")}>
                  Book Feb 16 to 19
                </Button>
              </div>
            </>
          )}
          {state === "changed" && (
            <>
              <Notice tone="success" title="Your dates are updated">
                {\`Your card was charged \${money(110)} for the extra night.\`}
              </Notice>
              <StayCard booking={booking} />
              <div style={buttons}>
                <Button tone="ghost" onClick={() => setState("cancelled")}>
                  Cancel stay
                </Button>
              </div>
            </>
          )}
          {state === "cancelled" && (
            <>
              <Notice tone="success" title="Your stay is canceled">
                {\`\${money(priceOf(booking.stay) + cleaningPrice)} will be refunded to your card by Feb 5.\`}
              </Notice>
              <StayCard booking={booking} state="cancelled" />
              <div style={buttons}>
                <Button tone="primary" onClick={() => setState("taken")}>
                  Choose new dates
                </Button>
              </div>
            </>
          )}
        </Card>
      </ContentTransition>
    </div>
  );
}`,key:`holiday-stay.code.what-can-happen`},needs:{parts:[`booking-card`,`button`,`calendar-days`,`card`,`content-transition`,`money-format`,`notice`,`segmented-control`,`time-format`,`ui-text`],packages:[]},title:e.exampleStates,ground:`desk`,of:le})]})}export{$ as default,ne as meta,L as texts};