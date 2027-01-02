import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Al as t,Au as n,Br as r,Id as i,Ji as a,Pd as o,Sr as s,Ul as c,b as l,br as u,ju as d,qi as f,y as p,zr as m}from"./index-6fS1s7VO.js";import{t as h}from"./separator-r8bVhku7.js";import{n as g,r as _,t as v}from"./transit-card-oY-Dzidn.js";import{t as y}from"./small-mochi-DDHk3qnZ.js";var b={name:`anchor`,size:24,node:[[`path`,{d:`M12 6v16`,key:`nqf5sj`}],[`path`,{d:`m19 13 2-1a9 9 0 0 1-18 0l2 1`,key:`y7qv08`}],[`path`,{d:`M9 11h6`,key:`1fldmi`}],[`circle`,{cx:`12`,cy:`4`,r:`2`,key:`muu5ef`}]]};b.node;var x=o(b),S=e(i(),1),C=n();function w({state:e,text:t,note:n=``,className:r,children:i,...a}){return(0,C.jsxs)(`div`,{...a,className:d(`ui-transit-gate`,r),"data-state":e,children:[(0,C.jsxs)(`div`,{className:`ui-transit-gate__way`,"aria-hidden":!0,children:[(0,C.jsx)(`span`,{className:`ui-transit-gate__bar`}),(0,C.jsx)(y,{className:`ui-transit-gate__passenger`})]}),(0,C.jsxs)(`div`,{className:`ui-transit-gate__reader`,children:[(0,C.jsxs)(`svg`,{"aria-hidden":!0,className:`ui-transit-gate__light`,viewBox:`0 0 48 48`,fill:`none`,children:[(0,C.jsx)(`circle`,{cx:`24`,cy:`24`,r:`22`}),(0,C.jsx)(`rect`,{x:`14`,y:`17.5`,width:`20`,height:`13`,rx:`3.5`}),(0,C.jsx)(`path`,{d:`M18.5 26h4`})]}),(0,C.jsxs)(`p`,{className:`ui-transit-gate__text ui-ink-box`,role:`status`,children:[(0,C.jsx)(`strong`,{children:(0,C.jsx)(m,{text:t})}),n!==``&&(0,C.jsx)(`span`,{children:(0,C.jsx)(m,{text:n})})]})]}),(0,C.jsx)(`div`,{className:`ui-transit-gate__card`,children:i})]})}var T={title:{ja:`交通系ICカード`,zh:`交通卡`,en:`Transit card`},group:`shopping`},E=a({ja:{basic:`基本`,trip:`乗車区間`,tripNote:`乗車中はtoを省略します。`,gate:`改札の通過`,gateNote:`リーダーから受け取った状態をstateに渡します。`,touch:`タッチ`,enter:`入場`,exit:`出場`,ready:`タッチしてください`,welcome:`お進みください`,reading:`そのままお待ちください`,goodbye:`ありがとうございました`,low:`残高不足`,lowNote:`チャージしてください`,topUp:`チャージ`,topUpNote:`残高がmostを超える金額は選択できません。`,topUpButton:`チャージする`,trips:`利用履歴`,custom:`名前、色、マークの変更`,customNote:`カードの背景色と文字色は読みやすさを保つようcolorから算出されます。`,customName:`みなとライン`,wallet:`アプリ内表示`,currency:`JPY`,balance:5420,fare:178,sums:[1e3,3e3,5e3,1e4],most:2e4,from:`表参道`,to:`渋谷`,third:`外苑前`,shop:`駅ナカの売店`,shopPaid:380,secondFare:178,toppedUp:3e3},zh:{basic:`基础用法`,trip:`当前行程`,tripNote:`行程尚未结束时省略 to 即可。`,gate:`闸机读卡`,gateNote:`根据闸机读卡器返回的状态设置 state。`,touch:`刷卡`,enter:`进站`,exit:`出站`,ready:`请刷卡`,welcome:`请通行`,reading:`请勿移开卡片`,goodbye:`一路平安`,low:`余额不足`,lowNote:`请先充值`,topUp:`充值`,topUpNote:`充值后超出 most 上限的金额档位无法选择。`,topUpButton:`充值`,trips:`最近行程`,custom:`自定义名称、颜色与标识`,customNote:`卡面底色与文字颜色由 color 自动推算，保证清晰可读。`,customName:`海湾线`,wallet:`应用内卡包`,currency:`CNY`,balance:46.5,fare:3,sums:[20,50,100,200],most:300,from:`东单`,to:`王府井`,third:`天安门东`,shop:`站内便利店`,shopPaid:12.5,secondFare:3,toppedUp:50},en:{basic:`Basic`,trip:`Current trip`,tripNote:`Omit to while the trip is still in progress.`,gate:`At the gate`,gateNote:`Set state from what your card reader reports.`,touch:`Touch`,enter:`Touch in`,exit:`Touch out`,ready:`Touch your card`,welcome:`Welcome`,reading:`Keep it there`,goodbye:`Thank you`,low:`Not enough balance`,lowNote:`Please top up`,topUp:`Top up`,topUpNote:`Amounts that would push the balance past most can’t be selected.`,topUpButton:`Top up`,trips:`Recent trips`,custom:`Custom name, color, and mark`,customNote:`The card’s background and text colors are derived from color so they stay readable.`,customName:`Harbour Line`,wallet:`In an app`,currency:`GBP`,balance:18.4,fare:2.8,sums:[10,20,30,50],most:90,from:`Oxford Circus`,to:`Green Park`,third:`Victoria`,shop:`Station newsagent`,shopPaid:3.6,secondFare:2.8,toppedUp:20}},`transit-card.texts`);function D(){let e=f(E);return(0,C.jsx)(v,{balance:e.balance,currency:e.currency,style:{width:340}})}function O(){let e=f(E),[t,n]=(0,S.useState)(0),r=t%2==1;return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`var(--space-8)`},children:[(0,C.jsx)(c,{tone:`secondary`,onClick:()=>n(t+1),children:r?e.enter:e.exit}),(0,C.jsx)(v,{balance:e.balance-e.fare*Math.ceil(t/2),currency:e.currency,trip:r?{from:e.from,to:e.to}:{from:e.from},style:{width:340}})]})}function k(){let e=f(E),[t,n]=(0,S.useState)(`closed`),[r,i]=(0,S.useState)(0),a=r%2==1,o={closed:e.ready,touching:e.reading,open:a?e.welcome:e.goodbye};return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`var(--space-8)`},children:[(0,C.jsx)(c,{tone:`primary`,disabled:t!==`closed`,focusableWhenDisabled:!0,onClick:()=>{n(`touching`),setTimeout(()=>{i(r+1),n(`open`)},420),setTimeout(()=>n(`closed`),3200)},children:e.touch}),(0,C.jsx)(w,{state:t,text:o[t],style:{width:340},children:(0,C.jsx)(v,{balance:e.balance-e.fare*Math.floor(r/2),currency:e.currency,...r>0&&{trip:a?{from:e.from}:{from:e.from,to:e.to}},tilt:!1})})]})}function A(){let e=f(E);return(0,C.jsx)(w,{state:`refused`,text:e.low,note:e.lowNote,style:{width:340},children:(0,C.jsx)(v,{balance:0,currency:e.currency,tilt:!1})})}function j(){let e=f(E),[t,n]=(0,S.useState)(e.balance),[r,i]=(0,S.useState)(e.toppedUp),{state:a,run:o}=s(),c=async()=>{await new Promise(e=>setTimeout(e,900)),n(t+r)};return(0,C.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-10)`,width:340},children:[(0,C.jsx)(v,{balance:t,currency:e.currency}),(0,C.jsx)(g,{sums:e.sums,value:r,onValueChange:i,balance:t,most:e.most,currency:e.currency,children:(0,C.jsx)(u,{tone:`primary`,feedback:a,disabled:t+r>e.most,onClick:()=>void o(c),children:e.topUpButton})})]})}function M(){let e=f(E);return(0,C.jsx)(_,{currency:e.currency,style:{width:380},entries:[{id:`4`,kind:`ride`,from:e.from,to:e.to,at:Date.UTC(2026,11,18,3),amount:-e.fare},{id:`3`,kind:`shop`,from:e.shop,at:Date.UTC(2026,11,17,3),amount:-e.shopPaid},{id:`2`,kind:`top-up`,at:Date.UTC(2026,11,17,3),amount:e.toppedUp},{id:`1`,kind:`ride`,from:e.to,to:e.third,at:Date.UTC(2026,11,16,3),amount:-e.secondFare}]})}function N(){let e=f(E);return(0,C.jsx)(v,{name:e.customName,mark:(0,C.jsx)(t,{icon:x,size:20}),color:`var(--color-ai)`,balance:e.balance,currency:e.currency,trip:{from:e.from,to:e.to},style:{width:340}})}function P(){let e=f(E);return(0,C.jsxs)(r,{style:{width:380},children:[(0,C.jsx)(v,{balance:e.balance,currency:e.currency,trip:{from:e.from,to:e.to}}),(0,C.jsx)(c,{tone:`primary`,children:e.topUpButton}),(0,C.jsx)(h,{}),(0,C.jsx)(_,{currency:e.currency,entries:[{id:`2`,kind:`ride`,from:e.from,to:e.to,at:Date.UTC(2026,11,18,3),amount:-e.fare},{id:`1`,kind:`top-up`,at:Date.UTC(2026,11,17,3),amount:e.toppedUp}]})]})}function F(){let e=f(E);return(0,C.jsxs)(l,{showsMarks:!0,children:[(0,C.jsx)(p,{id:`basic`,code:{ja:`import { TransitCard } from "./ui/transit-card";

export function Basic() {
  return <TransitCard balance={5420} currency="JPY" style={{ width: 340 }} />;
}`,zh:`import { TransitCard } from "./ui/transit-card";

export function Basic() {
  return <TransitCard balance={46.5} currency="CNY" style={{ width: 340 }} />;
}`,en:`import { TransitCard } from "./ui/transit-card";

export function Basic() {
  return <TransitCard balance={18.4} currency="GBP" style={{ width: 340 }} />;
}`,key:`transit-card.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:D}),(0,C.jsx)(p,{id:`trip`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { TransitCard } from "./ui/transit-card";

export function Trip() {
  const [touches, setTouches] = useState(0);
  const arrived = touches % 2 === 1;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="secondary" onClick={() => setTouches(touches + 1)}>
        {arrived ? "入場" : "出場"}
      </Button>
      <TransitCard
        balance={5420 - 178 * Math.ceil(touches / 2)}
        currency="JPY"
        trip={arrived ? { from: "表参道", to: "渋谷" } : { from: "表参道" }}
        style={{ width: 340 }}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { TransitCard } from "./ui/transit-card";

export function Trip() {
  const [touches, setTouches] = useState(0);
  const arrived = touches % 2 === 1;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="secondary" onClick={() => setTouches(touches + 1)}>
        {arrived ? "进站" : "出站"}
      </Button>
      <TransitCard
        balance={46.5 - 3 * Math.ceil(touches / 2)}
        currency="CNY"
        trip={arrived ? { from: "东单", to: "王府井" } : { from: "东单" }}
        style={{ width: 340 }}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { TransitCard } from "./ui/transit-card";

export function Trip() {
  const [touches, setTouches] = useState(0);
  const arrived = touches % 2 === 1;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="secondary" onClick={() => setTouches(touches + 1)}>
        {arrived ? "Touch in" : "Touch out"}
      </Button>
      <TransitCard
        balance={18.4 - 2.8 * Math.ceil(touches / 2)}
        currency="GBP"
        trip={
          arrived
            ? { from: "Oxford Circus", to: "Green Park" }
            : { from: "Oxford Circus" }
        }
        style={{ width: 340 }}
      />
    </div>
  );
}`,key:`transit-card.code.trip`},needs:{parts:[`button`],packages:[]},title:e.trip,note:e.tripNote,of:O}),(0,C.jsx)(p,{id:`gate`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { TransitCard } from "./ui/transit-card";
import { TransitGate } from "./ui/transit-gate";

export function Gate() {
  const [state, setState] = useState<"closed" | "touching" | "open">("closed");
  const [touches, setTouches] = useState(0);
  const inside = touches % 2 === 1;
  const saying = {
    closed: "タッチしてください",
    touching: "そのままお待ちください",
    open: inside ? "お進みください" : "ありがとうございました",
  };
  const touch = () => {
    setState("touching");
    setTimeout(() => {
      setTouches(touches + 1);
      setState("open");
    }, 420);
    setTimeout(() => setState("closed"), 3200);
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="primary"
        disabled={state !== "closed"}
        focusableWhenDisabled
        onClick={touch}
      >
        タッチ
      </Button>
      <TransitGate state={state} text={saying[state]} style={{ width: 340 }}>
        <TransitCard
          balance={5420 - 178 * Math.floor(touches / 2)}
          currency="JPY"
          {...(touches > 0 && {
            trip: inside ? { from: "表参道" } : { from: "表参道", to: "渋谷" },
          })}
          tilt={false}
        />
      </TransitGate>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { TransitCard } from "./ui/transit-card";
import { TransitGate } from "./ui/transit-gate";

export function Gate() {
  const [state, setState] = useState<"closed" | "touching" | "open">("closed");
  const [touches, setTouches] = useState(0);
  const inside = touches % 2 === 1;
  const saying = {
    closed: "请刷卡",
    touching: "请勿移开卡片",
    open: inside ? "请通行" : "一路平安",
  };
  const touch = () => {
    setState("touching");
    setTimeout(() => {
      setTouches(touches + 1);
      setState("open");
    }, 420);
    setTimeout(() => setState("closed"), 3200);
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="primary"
        disabled={state !== "closed"}
        focusableWhenDisabled
        onClick={touch}
      >
        刷卡
      </Button>
      <TransitGate state={state} text={saying[state]} style={{ width: 340 }}>
        <TransitCard
          balance={46.5 - 3 * Math.floor(touches / 2)}
          currency="CNY"
          {...(touches > 0 && {
            trip: inside ? { from: "东单" } : { from: "东单", to: "王府井" },
          })}
          tilt={false}
        />
      </TransitGate>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { TransitCard } from "./ui/transit-card";
import { TransitGate } from "./ui/transit-gate";

export function Gate() {
  const [state, setState] = useState<"closed" | "touching" | "open">("closed");
  const [touches, setTouches] = useState(0);
  const inside = touches % 2 === 1;
  const saying = {
    closed: "Touch your card",
    touching: "Keep it there",
    open: inside ? "Welcome" : "Thank you",
  };
  const touch = () => {
    setState("touching");
    setTimeout(() => {
      setTouches(touches + 1);
      setState("open");
    }, 420);
    setTimeout(() => setState("closed"), 3200);
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="primary"
        disabled={state !== "closed"}
        focusableWhenDisabled
        onClick={touch}
      >
        Touch
      </Button>
      <TransitGate state={state} text={saying[state]} style={{ width: 340 }}>
        <TransitCard
          balance={18.4 - 2.8 * Math.floor(touches / 2)}
          currency="GBP"
          {...(touches > 0 && {
            trip: inside
              ? { from: "Oxford Circus" }
              : { from: "Oxford Circus", to: "Green Park" },
          })}
          tilt={false}
        />
      </TransitGate>
    </div>
  );
}`,key:`transit-card.code.gate`},needs:{parts:[`button`,`transit-gate`],packages:[]},title:e.gate,note:e.gateNote,of:k}),(0,C.jsx)(p,{id:`refused`,code:{ja:`import { TransitCard } from "./ui/transit-card";
import { TransitGate } from "./ui/transit-gate";

export function Refused() {
  return (
    <TransitGate
      state="refused"
      text="残高不足"
      note="チャージしてください"
      style={{ width: 340 }}
    >
      <TransitCard balance={0} currency="JPY" tilt={false} />
    </TransitGate>
  );
}`,zh:`import { TransitCard } from "./ui/transit-card";
import { TransitGate } from "./ui/transit-gate";

export function Refused() {
  return (
    <TransitGate
      state="refused"
      text="余额不足"
      note="请先充值"
      style={{ width: 340 }}
    >
      <TransitCard balance={0} currency="CNY" tilt={false} />
    </TransitGate>
  );
}`,en:`import { TransitCard } from "./ui/transit-card";
import { TransitGate } from "./ui/transit-gate";

export function Refused() {
  return (
    <TransitGate
      state="refused"
      text="Not enough balance"
      note="Please top up"
      style={{ width: 340 }}
    >
      <TransitCard balance={0} currency="GBP" tilt={false} />
    </TransitGate>
  );
}`,key:`transit-card.code.refused`},needs:{parts:[`transit-gate`],packages:[]},title:e.low,of:A}),(0,C.jsx)(p,{id:`top-up`,code:{ja:`import { useState } from "react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { TransitCard, TransitTopUp } from "./ui/transit-card";

export function TopUp() {
  const [balance, setBalance] = useState(5420);
  const [sum, setSum] = useState(3000);
  const { state, run } = useFeedback();
  const pay = async () => {
    await new Promise<void>((done) => setTimeout(done, 900));
    setBalance(balance + sum);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-10)", width: 340 }}>
      <TransitCard balance={balance} currency="JPY" />
      <TransitTopUp
        sums={[1000, 3000, 5000, 10000]}
        value={sum}
        onValueChange={setSum}
        balance={balance}
        most={20000}
        currency="JPY"
      >
        <FeedbackButton
          tone="primary"
          feedback={state}
          disabled={balance + sum > 20000}
          onClick={() => void run(pay)}
        >
          チャージする
        </FeedbackButton>
      </TransitTopUp>
    </div>
  );
}`,zh:`import { useState } from "react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { TransitCard, TransitTopUp } from "./ui/transit-card";

export function TopUp() {
  const [balance, setBalance] = useState(46.5);
  const [sum, setSum] = useState(50);
  const { state, run } = useFeedback();
  const pay = async () => {
    await new Promise<void>((done) => setTimeout(done, 900));
    setBalance(balance + sum);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-10)", width: 340 }}>
      <TransitCard balance={balance} currency="CNY" />
      <TransitTopUp
        sums={[20, 50, 100, 200]}
        value={sum}
        onValueChange={setSum}
        balance={balance}
        most={300}
        currency="CNY"
      >
        <FeedbackButton
          tone="primary"
          feedback={state}
          disabled={balance + sum > 300}
          onClick={() => void run(pay)}
        >
          充值
        </FeedbackButton>
      </TransitTopUp>
    </div>
  );
}`,en:`import { useState } from "react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { TransitCard, TransitTopUp } from "./ui/transit-card";

export function TopUp() {
  const [balance, setBalance] = useState(18.4);
  const [sum, setSum] = useState(20);
  const { state, run } = useFeedback();
  const pay = async () => {
    await new Promise<void>((done) => setTimeout(done, 900));
    setBalance(balance + sum);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-10)", width: 340 }}>
      <TransitCard balance={balance} currency="GBP" />
      <TransitTopUp
        sums={[10, 20, 30, 50]}
        value={sum}
        onValueChange={setSum}
        balance={balance}
        most={90}
        currency="GBP"
      >
        <FeedbackButton
          tone="primary"
          feedback={state}
          disabled={balance + sum > 90}
          onClick={() => void run(pay)}
        >
          Top up
        </FeedbackButton>
      </TransitTopUp>
    </div>
  );
}`,key:`transit-card.code.top-up`},needs:{parts:[`feedback`],packages:[]},title:e.topUp,note:e.topUpNote,of:j}),(0,C.jsx)(p,{id:`trips`,code:{ja:`import { TransitTrips } from "./ui/transit-card";

export function Trips() {
  return (
    <TransitTrips
      currency="JPY"
      style={{ width: 380 }}
      entries={[
        {
          id: "4",
          kind: "ride",
          from: "表参道",
          to: "渋谷",
          at: Date.UTC(2026, 11, 18, 3),
          amount: -178,
        },
        {
          id: "3",
          kind: "shop",
          from: "駅ナカの売店",
          at: Date.UTC(2026, 11, 17, 3),
          amount: -380,
        },
        {
          id: "2",
          kind: "top-up",
          at: Date.UTC(2026, 11, 17, 3),
          amount: 3000,
        },
        {
          id: "1",
          kind: "ride",
          from: "渋谷",
          to: "外苑前",
          at: Date.UTC(2026, 11, 16, 3),
          amount: -178,
        },
      ]}
    />
  );
}`,zh:`import { TransitTrips } from "./ui/transit-card";

export function Trips() {
  return (
    <TransitTrips
      currency="CNY"
      style={{ width: 380 }}
      entries={[
        {
          id: "4",
          kind: "ride",
          from: "东单",
          to: "王府井",
          at: Date.UTC(2026, 11, 18, 3),
          amount: -3,
        },
        {
          id: "3",
          kind: "shop",
          from: "站内便利店",
          at: Date.UTC(2026, 11, 17, 3),
          amount: -12.5,
        },
        {
          id: "2",
          kind: "top-up",
          at: Date.UTC(2026, 11, 17, 3),
          amount: 50,
        },
        {
          id: "1",
          kind: "ride",
          from: "王府井",
          to: "天安门东",
          at: Date.UTC(2026, 11, 16, 3),
          amount: -3,
        },
      ]}
    />
  );
}`,en:`import { TransitTrips } from "./ui/transit-card";

export function Trips() {
  return (
    <TransitTrips
      currency="GBP"
      style={{ width: 380 }}
      entries={[
        {
          id: "4",
          kind: "ride",
          from: "Oxford Circus",
          to: "Green Park",
          at: Date.UTC(2026, 11, 18, 3),
          amount: -2.8,
        },
        {
          id: "3",
          kind: "shop",
          from: "Station newsagent",
          at: Date.UTC(2026, 11, 17, 3),
          amount: -3.6,
        },
        {
          id: "2",
          kind: "top-up",
          at: Date.UTC(2026, 11, 17, 3),
          amount: 20,
        },
        {
          id: "1",
          kind: "ride",
          from: "Green Park",
          to: "Victoria",
          at: Date.UTC(2026, 11, 16, 3),
          amount: -2.8,
        },
      ]}
    />
  );
}`,key:`transit-card.code.trips`},needs:{parts:[],packages:[]},title:e.trips,of:M}),(0,C.jsx)(p,{id:`custom-look`,code:{ja:`import { Anchor } from "lucide-react";
import { Icon } from "./ui/icon";
import { TransitCard } from "./ui/transit-card";

export function CustomLook() {
  return (
    <TransitCard
      name="みなとライン"
      mark={<Icon icon={Anchor} size={20} />}
      color="var(--color-ai)"
      balance={5420}
      currency="JPY"
      trip={{ from: "表参道", to: "渋谷" }}
      style={{ width: 340 }}
    />
  );
}`,zh:`import { Anchor } from "lucide-react";
import { Icon } from "./ui/icon";
import { TransitCard } from "./ui/transit-card";

export function CustomLook() {
  return (
    <TransitCard
      name="海湾线"
      mark={<Icon icon={Anchor} size={20} />}
      color="var(--color-ai)"
      balance={46.5}
      currency="CNY"
      trip={{ from: "东单", to: "王府井" }}
      style={{ width: 340 }}
    />
  );
}`,en:`import { Anchor } from "lucide-react";
import { Icon } from "./ui/icon";
import { TransitCard } from "./ui/transit-card";

export function CustomLook() {
  return (
    <TransitCard
      name="Harbour Line"
      mark={<Icon icon={Anchor} size={20} />}
      color="var(--color-ai)"
      balance={18.4}
      currency="GBP"
      trip={{ from: "Oxford Circus", to: "Green Park" }}
      style={{ width: 340 }}
    />
  );
}`,key:`transit-card.code.custom-look`},needs:{parts:[],packages:[]},title:e.custom,note:e.customNote,of:N}),(0,C.jsx)(p,{id:`in-app`,code:{ja:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import { TransitCard, TransitTrips } from "./ui/transit-card";

export function InApp() {
  return (
    <Card style={{ width: 380 }}>
      <TransitCard
        balance={5420}
        currency="JPY"
        trip={{ from: "表参道", to: "渋谷" }}
      />
      <Button tone="primary">チャージする</Button>
      <Separator />
      <TransitTrips
        currency="JPY"
        entries={[
          {
            id: "2",
            kind: "ride",
            from: "表参道",
            to: "渋谷",
            at: Date.UTC(2026, 11, 18, 3),
            amount: -178,
          },
          {
            id: "1",
            kind: "top-up",
            at: Date.UTC(2026, 11, 17, 3),
            amount: 3000,
          },
        ]}
      />
    </Card>
  );
}`,zh:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import { TransitCard, TransitTrips } from "./ui/transit-card";

export function InApp() {
  return (
    <Card style={{ width: 380 }}>
      <TransitCard
        balance={46.5}
        currency="CNY"
        trip={{ from: "东单", to: "王府井" }}
      />
      <Button tone="primary">充值</Button>
      <Separator />
      <TransitTrips
        currency="CNY"
        entries={[
          {
            id: "2",
            kind: "ride",
            from: "东单",
            to: "王府井",
            at: Date.UTC(2026, 11, 18, 3),
            amount: -3,
          },
          {
            id: "1",
            kind: "top-up",
            at: Date.UTC(2026, 11, 17, 3),
            amount: 50,
          },
        ]}
      />
    </Card>
  );
}`,en:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import { TransitCard, TransitTrips } from "./ui/transit-card";

export function InApp() {
  return (
    <Card style={{ width: 380 }}>
      <TransitCard
        balance={18.4}
        currency="GBP"
        trip={{ from: "Oxford Circus", to: "Green Park" }}
      />
      <Button tone="primary">Top up</Button>
      <Separator />
      <TransitTrips
        currency="GBP"
        entries={[
          {
            id: "2",
            kind: "ride",
            from: "Oxford Circus",
            to: "Green Park",
            at: Date.UTC(2026, 11, 18, 3),
            amount: -2.8,
          },
          {
            id: "1",
            kind: "top-up",
            at: Date.UTC(2026, 11, 17, 3),
            amount: 20,
          },
        ]}
      />
    </Card>
  );
}`,key:`transit-card.code.in-app`},needs:{parts:[`button`,`card`,`separator`],packages:[]},title:e.wallet,ground:`desk`,of:P})]})}export{F as default,T as meta,E as texts};