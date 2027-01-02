import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./arrow-left-D3c_RTvz.js";import{Au as n,Br as r,Id as i,Ji as a,Kr as o,Md as s,Ul as c,Ur as l,b as u,qi as d,y as f}from"./index-CdqvBSHy.js";import{t as p}from"./button-pair-ddIj3GJD.js";var m=e(i(),1),h=n(),g={title:{ja:`ボタンペア`,zh:`双按钮组`,en:`Button pair`},group:`actions`},_=a({ja:{basic:`基本`,arrow:`幅が狭いとき`,stacked:`縦並び`,basicNote:``,arrowNote:`幅が狭いと片方が矢印になり、ホバーかフォーカスでラベルに戻ります。`,back:`一覧へ戻る`,start:`会議を開始`,scene:`幅を変えて試す`,prepare:`会議の準備`,prepareText:`確認項目が8件あります。始まってからも追加できます。`,width:`幅を切り替える`},zh:{basic:`基本用法`,arrow:`收起为箭头图标`,stacked:`垂直堆叠`,basicNote:`宽度充足时，两个按钮都显示文字。`,arrowNote:`宽度不足时，次要按钮收起为箭头图标，悬停或聚焦时再展开文字。`,back:`返回列表`,start:`开始会议`,scene:`卡片内自适应`,prepare:`会议准备`,prepareText:`列了 8 项待确认内容，开会时还能随时补充。`,width:`切换宽度`},en:{basic:`Basic`,arrow:`Narrow container`,stacked:`Stacked`,basicNote:``,arrowNote:`When space is tight, the secondary button collapses to an arrow. Hover or focus it to reveal its label.`,back:`Back to list`,start:`Start meeting`,scene:`In a card`,prepare:`Ready to start`,prepareText:`Eight items on the agenda. You can still add more after the meeting starts.`,width:`Change width`}},`button-pair.texts`);function v(){let e=d(_);return(0,h.jsx)(`div`,{style:{width:360},children:(0,h.jsx)(p,{first:{label:e.back,icon:t,tone:`ghost`},second:{label:e.start,icon:s,tone:`primary`}})})}function y(){let e=d(_);return(0,h.jsx)(`div`,{style:{width:200},children:(0,h.jsx)(p,{first:{label:e.back,icon:t,tone:`ghost`},second:{label:e.start,icon:s,tone:`primary`}})})}function b(){let e=d(_);return(0,h.jsx)(`div`,{style:{width:140},children:(0,h.jsx)(p,{first:{label:e.back,icon:t,tone:`ghost`},second:{label:e.start,icon:s,tone:`primary`}})})}function x(){let e=d(_),[n,i]=(0,m.useState)(!1);return(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`,width:420},children:[(0,h.jsx)(c,{tone:`ghost`,size:`small`,onClick:()=>i(!n),children:e.width}),(0,h.jsxs)(r,{style:{width:n?280:420,maxWidth:`100%`},children:[(0,h.jsx)(l,{children:(0,h.jsx)(o,{children:e.prepare})}),e.prepareText,(0,h.jsx)(p,{first:{label:e.back,icon:t,tone:`ghost`},second:{label:e.start,icon:s,tone:`primary`}})]})]})}function S(){let e=d(_);return(0,h.jsxs)(u,{children:[(0,h.jsx)(f,{id:`basic`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "Back to list", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,key:`button-pair.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:v}),(0,h.jsx)(f,{id:`with-arrow`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "Back to list", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,key:`button-pair.code.with-arrow`},needs:{parts:[],packages:[]},title:e.arrow,note:e.arrowNote,of:y}),(0,h.jsx)(f,{id:`stacked`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "Back to list", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,key:`button-pair.code.stacked`},needs:{parts:[],packages:[]},title:e.stacked,of:b}),(0,h.jsx)(f,{id:`in-a-card`,code:{ja:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        幅を切り替える
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>会議の準備</CardTitle>
        </CardHeader>
        確認項目が8件あります。始まってからも追加できます。
        <ButtonPair
          first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`,zh:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        切换宽度
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>会议准备</CardTitle>
        </CardHeader>
        列了 8 项待确认内容，开会时还能随时补充。
        <ButtonPair
          first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "开始会议", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`,en:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        Change width
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>Ready to start</CardTitle>
        </CardHeader>
        Eight items on the agenda. You can still add more after the meeting
        starts.
        <ButtonPair
          first={{ label: "Back to list", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`,key:`button-pair.code.in-a-card`},needs:{parts:[`card`],packages:[]},title:e.scene,ground:`desk`,of:x})]})}export{S as default,g as meta,_ as texts};