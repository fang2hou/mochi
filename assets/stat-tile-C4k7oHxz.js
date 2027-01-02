import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Br as n,Id as r,Ji as i,Kr as a,Ul as o,Ur as s,b as c,qi as l,y as u}from"./index-CiOPeR9O.js";import{t as d}from"./stat-change-DpKc5s3z.js";import{n as f,t as p}from"./stat-tile-CKI7UnMt.js";var m=e(r(),1),h=t(),g={title:{ja:`数値タイル`,zh:`数据卡片`,en:`Stat tile`},group:`data`},_=i({ja:{compared:`前月からの変化`,comparedNote:`増加と減少のどちらが望ましいかをbetterで指定します。省略すると変化は中立として扱われます。`,orders:`注文数`,returns:`返品数`,visitors:`訪問者数`,since:`前月比`,basic:`基本`,main:`強調表示`,noted:`補足テキスト付き`,long:`長い値`,loading:`読み込み中`,mainNote:`StatGroup の中で primary を付けるのは1つだけにします。`,loadingNote:`読み込み中もタイルの高さは変わりません。`,figures:`グループ表示`,month:`今月の利用`,made:`作成した文書`,items:`件`,time:`編集時間`,change:`先月より12%増`,hours:`時間`,cost:`費用`,toggle:`読み込み状態を切り替え`,spent:`¥12,400`},zh:{compared:`较上月变化`,comparedNote:`better用于指定上升还是下降为正向变化。未指定时，变化显示为中性。`,orders:`订单数`,returns:`退货数`,visitors:`访客数`,since:`较上月`,basic:`基本用法`,main:`主指标`,noted:`带说明`,long:`长数值`,loading:`加载中`,mainNote:`每组最多突出一个主指标。`,loadingNote:`加载期间高度保持不变。`,figures:`组合展示`,month:`本月使用情况`,made:`新建文档`,items:`份`,time:`编辑时长`,change:`比上月多 12%`,hours:`小时`,cost:`费用`,toggle:`切换加载状态`,spent:`¥12,400`},en:{compared:`Change from last month`,comparedNote:`better says whether up or down is good. Without it, the change is neutral.`,orders:`Orders`,returns:`Returns`,visitors:`Visitors`,since:`from last month`,basic:`Basic`,main:`Primary metric`,noted:`With note`,long:`Long value`,loading:`Loading`,mainNote:`Pass primary to highlight at most one key metric in a group.`,loadingNote:`The tile keeps its height while loading so surrounding content doesn’t shift.`,figures:`Metric group`,month:`This month`,made:`Documents`,items:`created`,time:`Active time`,change:`Up 12%`,hours:`hours`,cost:`Cost`,toggle:`Toggle loading`,spent:`¥12,400`}},`stat-tile.texts`);function v(){let e=l(_);return(0,h.jsx)(n,{style:{width:620},children:(0,h.jsxs)(p,{children:[(0,h.jsx)(f,{label:e.made,value:`128`,unit:e.items}),(0,h.jsx)(f,{label:e.time,value:`46.5`,unit:e.hours})]})})}function y(){let e=l(_);return(0,h.jsx)(n,{style:{width:620},children:(0,h.jsxs)(p,{children:[(0,h.jsx)(f,{label:e.made,value:`128`,unit:e.items,primary:!0}),(0,h.jsx)(f,{label:e.time,value:`46.5`,unit:e.hours})]})})}function b(){let e=l(_);return(0,h.jsx)(n,{style:{width:620},children:(0,h.jsx)(p,{children:(0,h.jsx)(f,{label:e.time,note:e.change,value:`46.5`,unit:e.hours})})})}function x(){let e=l(_);return(0,h.jsx)(n,{style:{width:620},children:(0,h.jsxs)(p,{children:[(0,h.jsx)(f,{label:e.orders,value:`264`,change:(0,h.jsx)(d,{value:.12,better:`up`,note:e.since})}),(0,h.jsx)(f,{label:e.returns,value:`19`,change:(0,h.jsx)(d,{value:.08,better:`down`,note:e.since})}),(0,h.jsx)(f,{label:e.visitors,value:`1,820`,change:(0,h.jsx)(d,{value:-.034,note:e.since})})]})})}function S(){let e=l(_);return(0,h.jsx)(n,{style:{width:620},children:(0,h.jsxs)(p,{children:[(0,h.jsx)(f,{label:e.made,value:`128`,unit:e.items}),(0,h.jsx)(f,{label:e.cost,value:e.spent,wrap:!0})]})})}function C(){let e=l(_);return(0,h.jsx)(n,{style:{width:620},children:(0,h.jsxs)(p,{children:[(0,h.jsx)(f,{label:e.made,value:void 0,unit:e.items}),(0,h.jsx)(f,{label:e.time,value:void 0,unit:e.hours})]})})}function w(){let e=l(_),[t,r]=(0,m.useState)(!0);return(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`},children:[(0,h.jsxs)(n,{style:{width:620,maxWidth:`100%`},children:[(0,h.jsx)(s,{children:(0,h.jsx)(a,{children:e.month})}),(0,h.jsxs)(p,{children:[(0,h.jsx)(f,{label:e.made,value:t?`128`:void 0,unit:e.items,primary:!0}),(0,h.jsx)(f,{label:e.time,note:e.change,value:t?`46.5`:void 0,unit:e.hours}),(0,h.jsx)(f,{label:e.cost,value:t?e.spent:void 0,wrap:!0})]})]}),(0,h.jsx)(o,{tone:`ghost`,size:`small`,onClick:()=>r(!t),children:e.toggle})]})}function T(){let e=l(_);return(0,h.jsxs)(c,{children:[(0,h.jsx)(u,{id:`basic`,code:{ja:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Basic() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="作成した文書" value="128" unit="件" />
        <StatTile label="編集時間" value="46.5" unit="時間" />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Basic() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="新建文档" value="128" unit="份" />
        <StatTile label="编辑时长" value="46.5" unit="小时" />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Basic() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value="128" unit="created" />
        <StatTile label="Active time" value="46.5" unit="hours" />
      </StatGroup>
    </Card>
  );
}`,key:`stat-tile.code.basic`},needs:{parts:[`card`],packages:[]},title:e.basic,ground:`desk`,of:v}),(0,h.jsx)(u,{id:`main`,code:{ja:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Main() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="作成した文書" value="128" unit="件" primary />
        <StatTile label="編集時間" value="46.5" unit="時間" />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Main() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="新建文档" value="128" unit="份" primary />
        <StatTile label="编辑时长" value="46.5" unit="小时" />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Main() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value="128" unit="created" primary />
        <StatTile label="Active time" value="46.5" unit="hours" />
      </StatGroup>
    </Card>
  );
}`,key:`stat-tile.code.main`},needs:{parts:[`card`],packages:[]},title:e.main,note:e.mainNote,ground:`desk`,of:y}),(0,h.jsx)(u,{id:`with-note`,code:{ja:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function WithNote() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label="編集時間"
          note="先月より12%増"
          value="46.5"
          unit="時間"
        />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function WithNote() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label="编辑时长"
          note="比上月多 12%"
          value="46.5"
          unit="小时"
        />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function WithNote() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Active time" note="Up 12%" value="46.5" unit="hours" />
      </StatGroup>
    </Card>
  );
}`,key:`stat-tile.code.with-note`},needs:{parts:[`card`],packages:[]},title:e.noted,ground:`desk`,of:b}),(0,h.jsx)(u,{id:`compared`,code:{ja:`import { Card } from "./ui/card";
import { StatChange } from "./ui/stat-change";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Compared() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label="注文数"
          value="264"
          change={<StatChange value={0.12} better="up" note="前月比" />}
        />
        <StatTile
          label="返品数"
          value="19"
          change={<StatChange value={0.08} better="down" note="前月比" />}
        />
        <StatTile
          label="訪問者数"
          value="1,820"
          change={<StatChange value={-0.034} note="前月比" />}
        />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatChange } from "./ui/stat-change";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Compared() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label="订单数"
          value="264"
          change={<StatChange value={0.12} better="up" note="较上月" />}
        />
        <StatTile
          label="退货数"
          value="19"
          change={<StatChange value={0.08} better="down" note="较上月" />}
        />
        <StatTile
          label="访客数"
          value="1,820"
          change={<StatChange value={-0.034} note="较上月" />}
        />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatChange } from "./ui/stat-change";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Compared() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label="Orders"
          value="264"
          change={
            <StatChange value={0.12} better="up" note="from last month" />
          }
        />
        <StatTile
          label="Returns"
          value="19"
          change={
            <StatChange value={0.08} better="down" note="from last month" />
          }
        />
        <StatTile
          label="Visitors"
          value="1,820"
          change={<StatChange value={-0.034} note="from last month" />}
        />
      </StatGroup>
    </Card>
  );
}`,key:`stat-tile.code.compared`},needs:{parts:[`card`,`stat-change`],packages:[]},title:e.compared,note:e.comparedNote,ground:`desk`,of:x}),(0,h.jsx)(u,{id:`long-value`,code:{ja:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function LongValue() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="作成した文書" value="128" unit="件" />
        <StatTile label="費用" value="¥12,400" wrap />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function LongValue() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="新建文档" value="128" unit="份" />
        <StatTile label="费用" value="¥12,400" wrap />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function LongValue() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value="128" unit="created" />
        <StatTile label="Cost" value="¥12,400" wrap />
      </StatGroup>
    </Card>
  );
}`,key:`stat-tile.code.long-value`},needs:{parts:[`card`],packages:[]},title:e.long,ground:`desk`,of:S}),(0,h.jsx)(u,{id:`loading`,code:{ja:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Loading() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="作成した文書" value={undefined} unit="件" />
        <StatTile label="編集時間" value={undefined} unit="時間" />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Loading() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="新建文档" value={undefined} unit="份" />
        <StatTile label="编辑时长" value={undefined} unit="小时" />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Loading() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value={undefined} unit="created" />
        <StatTile label="Active time" value={undefined} unit="hours" />
      </StatGroup>
    </Card>
  );
}`,key:`stat-tile.code.loading`},needs:{parts:[`card`],packages:[]},title:e.loading,note:e.loadingNote,ground:`desk`,of:C}),(0,h.jsx)(u,{id:`month`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Month() {
  const [loaded, setLoaded] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 620, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>今月の利用</CardTitle>
        </CardHeader>
        <StatGroup>
          <StatTile
            label="作成した文書"
            value={loaded ? "128" : undefined}
            unit="件"
            primary
          />
          <StatTile
            label="編集時間"
            note="先月より12%増"
            value={loaded ? "46.5" : undefined}
            unit="時間"
          />
          <StatTile label="費用" value={loaded ? "¥12,400" : undefined} wrap />
        </StatGroup>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        読み込み状態を切り替え
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Month() {
  const [loaded, setLoaded] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 620, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>本月使用情况</CardTitle>
        </CardHeader>
        <StatGroup>
          <StatTile
            label="新建文档"
            value={loaded ? "128" : undefined}
            unit="份"
            primary
          />
          <StatTile
            label="编辑时长"
            note="比上月多 12%"
            value={loaded ? "46.5" : undefined}
            unit="小时"
          />
          <StatTile label="费用" value={loaded ? "¥12,400" : undefined} wrap />
        </StatGroup>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        切换加载状态
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Month() {
  const [loaded, setLoaded] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 620, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>This month</CardTitle>
        </CardHeader>
        <StatGroup>
          <StatTile
            label="Documents"
            value={loaded ? "128" : undefined}
            unit="created"
            primary
          />
          <StatTile
            label="Active time"
            note="Up 12%"
            value={loaded ? "46.5" : undefined}
            unit="hours"
          />
          <StatTile label="Cost" value={loaded ? "¥12,400" : undefined} wrap />
        </StatGroup>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        Toggle loading
      </Button>
    </div>
  );
}`,key:`stat-tile.code.month`},needs:{parts:[`button`,`card`],packages:[]},title:e.figures,ground:`desk`,of:w})]})}export{T as default,g as meta,_ as texts};