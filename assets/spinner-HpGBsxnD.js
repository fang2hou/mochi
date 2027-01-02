import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./file-search-CPu1cjx3.js";import{Aa as n,Br as r,Cr as i,Hl as a,S as o,Sr as s,Xi as c,Zi as l,_d as u,b as d,br as f,du as p,lr as m,qd as h,tu as g,x as _}from"./index-GCj3aPmc.js";import{t as v}from"./refresh-cw-BwlDoqee.js";import{t as y}from"./empty-state-Dto8nWad.js";var b=e(h(),1),x=p(),S={title:{ja:`スピナー`,zh:`加载指示器`,en:`Spinner`},group:`status`},C=l({ja:{sizes:`サイズ`,leading:`ボタンの先頭`,form:`基本`,formNote:`周囲の文字色（currentColor）を引き継ぎます。`,enlarged:`大きく表示`,button:`ボタン`,badge:`バッジ`,field:`テキストフィールド`,refresh:`最新の状態に更新`,checking:`確認中`,sending:`送信中`,syncing:`同期中`,address:`郵便番号`,addressValue:`150-0001`,addressNote:`住所を探しています`,loading:`読み込み中`,scene:`検索中の表示`,sceneNote:`結果が入る領域にそのまま表示するため、読み込み前後で周囲の位置がずれません。`,contracts:`契約書`,search:`もう一度探す`,searching:`契約書を探しています`,searchingText:`3年分の契約書を確認しています。`,none:`契約書が見つかりませんでした`,noneText:`取引先の名前か、契約した年を変えてみてください。`},zh:{sizes:`尺寸`,leading:`按钮前置图标`,form:`基本用法`,formNote:`颜色自动跟随当前文字颜色。`,enlarged:`放大`,button:`按钮`,badge:`徽标`,field:`输入框`,refresh:`刷新状态`,checking:`确认中`,sending:`发送中`,syncing:`同步中`,address:`邮政编码`,addressValue:`200040`,addressNote:`正在查找地址`,loading:`正在加载`,scene:`查找合同`,sceneNote:`加载时直接显示在结果区域内，外层高度保持不变。`,contracts:`合同`,search:`重新查找`,searching:`正在查找合同`,searchingText:`正在核对近三年的合同。`,none:`没有符合条件的合同`,noneText:`换一个客户名称或签约年份试试。`},en:{sizes:`Sizes`,leading:`With label`,form:`Default`,formNote:`The spinner inherits the surrounding text color, so it drops cleanly into buttons, badges, and fields.`,enlarged:`Large`,button:`Button`,badge:`Badge`,field:`Field`,refresh:`Refresh status`,checking:`Checking`,sending:`Sending`,syncing:`Syncing`,address:`ZIP code`,addressValue:`02110`,addressNote:`Looking up address`,loading:`Loading`,scene:`Loading state`,sceneNote:`Keep the results area at a fixed height while loading so the layout doesn’t jump.`,contracts:`Contracts`,search:`Search again`,searching:`Searching contracts`,searchingText:`Searching agreements from the past three years…`,none:`No matching contracts`,noneText:`Try a different client name or year.`}},`spinner.texts`);function w(){let e=c(C);return(0,x.jsx)(i,{size:20,label:e.loading})}function T(){return(0,x.jsxs)(o,{by:`size`,children:[(0,x.jsx)(i,{size:12}),(0,x.jsx)(i,{size:14}),(0,x.jsx)(i,{size:16}),(0,x.jsx)(i,{size:20}),(0,x.jsx)(i,{size:24})]})}function E(){return(0,x.jsx)(i,{size:24,style:{width:72,height:72,color:`var(--color-accent-ink)`}})}function D(){let e=c(C),{state:t,run:n}=s(),r=()=>new Promise(e=>setTimeout(e,2600));return(0,x.jsx)(f,{tone:`primary`,feedback:t,workingLabel:e.checking,leading:(0,x.jsx)(a,{icon:v}),onClick:()=>void n(r),children:e.refresh})}function O(){let e=c(C);return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:[(0,x.jsx)(g,{tone:`ghost`,leading:(0,x.jsx)(i,{}),disabled:!0,children:e.sending}),(0,x.jsx)(g,{tone:`ai`,size:`small`,leading:(0,x.jsx)(i,{}),children:e.checking})]})}function k(){let e=c(C);return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:[(0,x.jsx)(m,{tone:`neutral`,leading:(0,x.jsx)(i,{size:12}),children:e.syncing}),(0,x.jsx)(m,{tone:`info`,leading:(0,x.jsx)(i,{size:12}),children:e.syncing}),(0,x.jsx)(m,{tone:`warning`,leading:(0,x.jsx)(i,{size:12}),children:e.syncing}),(0,x.jsx)(m,{tone:`success`,leading:(0,x.jsx)(i,{size:12}),children:e.syncing}),(0,x.jsx)(m,{tone:`ai`,leading:(0,x.jsx)(i,{size:12}),children:e.syncing}),(0,x.jsx)(m,{size:`row`,tone:`ai`,leading:(0,x.jsx)(i,{size:14}),children:e.syncing})]})}function A(){let e=c(C);return(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,width:200},children:[(0,x.jsx)(n,{"aria-label":e.address,defaultValue:e.addressValue,trailing:(0,x.jsx)(i,{label:e.addressNote})}),(0,x.jsx)(n,{size:`compact`,"aria-label":e.address,defaultValue:e.addressValue,trailing:(0,x.jsx)(i,{size:12,label:e.addressNote})})]})}function j(){let e=c(C),[n,o]=(0,b.useState)(!0);return(0,b.useEffect)(()=>{if(!n)return;let e=window.setTimeout(()=>o(!1),4e3);return()=>window.clearTimeout(e)},[n]),(0,x.jsxs)(r,{outlined:!0,style:{display:`grid`,gap:`var(--space-8)`,width:`100%`,maxWidth:420},children:[(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-6)`},children:[(0,x.jsx)(`strong`,{children:e.contracts}),(0,x.jsx)(g,{tone:`ghost`,size:`small`,leading:(0,x.jsx)(a,{icon:u}),disabled:n,focusableWhenDisabled:!0,onClick:()=>o(!0),children:e.search})]}),n?(0,x.jsx)(y,{role:`status`,icon:(0,x.jsx)(i,{size:24}),title:e.searching,description:e.searchingText},`searching`):(0,x.jsx)(y,{icon:t,title:e.none,description:e.noneText},`none`)]})}function M(){let e=c(C);return(0,x.jsxs)(_,{children:[(0,x.jsx)(d,{id:`basic`,code:{ja:`import { Spinner } from "./ui/spinner";

export function Basic() {
  return <Spinner size={20} label="読み込み中" />;
}`,zh:`import { Spinner } from "./ui/spinner";

export function Basic() {
  return <Spinner size={20} label="正在加载" />;
}`,en:`import { Spinner } from "./ui/spinner";

export function Basic() {
  return <Spinner size={20} label="Loading" />;
}`,key:`spinner.code.basic`},needs:{parts:[],packages:[]},title:e.form,note:e.formNote,of:w}),(0,x.jsx)(d,{id:`sizes`,code:{ja:`import { Spinner } from "./ui/spinner";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Spinner size={12} />
      <Spinner size={14} />
      <Spinner size={16} />
      <Spinner size={20} />
      <Spinner size={24} />
    </div>
  );
}`,zh:`import { Spinner } from "./ui/spinner";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Spinner size={12} />
      <Spinner size={14} />
      <Spinner size={16} />
      <Spinner size={20} />
      <Spinner size={24} />
    </div>
  );
}`,en:`import { Spinner } from "./ui/spinner";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Spinner size={12} />
      <Spinner size={14} />
      <Spinner size={16} />
      <Spinner size={20} />
      <Spinner size={24} />
    </div>
  );
}`,key:`spinner.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:T}),(0,x.jsx)(d,{id:`enlarged`,code:{ja:`import { Spinner } from "./ui/spinner";

export function Enlarged() {
  return (
    <Spinner
      size={24}
      style={{ width: 72, height: 72, color: "var(--color-accent-ink)" }}
    />
  );
}`,zh:`import { Spinner } from "./ui/spinner";

export function Enlarged() {
  return (
    <Spinner
      size={24}
      style={{ width: 72, height: 72, color: "var(--color-accent-ink)" }}
    />
  );
}`,en:`import { Spinner } from "./ui/spinner";

export function Enlarged() {
  return (
    <Spinner
      size={24}
      style={{ width: 72, height: 72, color: "var(--color-accent-ink)" }}
    />
  );
}`,key:`spinner.code.enlarged`},needs:{parts:[],packages:[]},title:e.enlarged,of:E}),(0,x.jsx)(d,{id:`in-button`,code:{ja:`import { RefreshCw } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function InButton() {
  const { state, run } = useFeedback();
  const refresh = () => new Promise<void>((done) => setTimeout(done, 2600));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      workingLabel="確認中"
      leading={<Icon icon={RefreshCw} />}
      onClick={() => void run(refresh)}
    >
      最新の状態に更新
    </FeedbackButton>
  );
}`,zh:`import { RefreshCw } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function InButton() {
  const { state, run } = useFeedback();
  const refresh = () => new Promise<void>((done) => setTimeout(done, 2600));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      workingLabel="确认中"
      leading={<Icon icon={RefreshCw} />}
      onClick={() => void run(refresh)}
    >
      刷新状态
    </FeedbackButton>
  );
}`,en:`import { RefreshCw } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function InButton() {
  const { state, run } = useFeedback();
  const refresh = () => new Promise<void>((done) => setTimeout(done, 2600));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      workingLabel="Checking"
      leading={<Icon icon={RefreshCw} />}
      onClick={() => void run(refresh)}
    >
      Refresh status
    </FeedbackButton>
  );
}`,key:`spinner.code.in-button`},needs:{parts:[`feedback`],packages:[]},title:e.button,of:D}),(0,x.jsx)(d,{id:`leading`,code:{ja:`import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

export function Leading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Spinner />} disabled>
        送信中
      </Button>
      <Button tone="ai" size="small" leading={<Spinner />}>
        確認中
      </Button>
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

export function Leading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Spinner />} disabled>
        发送中
      </Button>
      <Button tone="ai" size="small" leading={<Spinner />}>
        确认中
      </Button>
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

export function Leading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Spinner />} disabled>
        Sending
      </Button>
      <Button tone="ai" size="small" leading={<Spinner />}>
        Checking
      </Button>
    </div>
  );
}`,key:`spinner.code.leading`},needs:{parts:[`button`],packages:[]},title:e.leading,of:O}),(0,x.jsx)(d,{id:`in-badge`,code:{ja:`import { Badge } from "./ui/badge";
import { Spinner } from "./ui/spinner";

export function InBadge() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral" leading={<Spinner size={12} />}>
        同期中
      </Badge>
      <Badge tone="info" leading={<Spinner size={12} />}>
        同期中
      </Badge>
      <Badge tone="warning" leading={<Spinner size={12} />}>
        同期中
      </Badge>
      <Badge tone="success" leading={<Spinner size={12} />}>
        同期中
      </Badge>
      <Badge tone="ai" leading={<Spinner size={12} />}>
        同期中
      </Badge>
      <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
        同期中
      </Badge>
    </div>
  );
}`,zh:`import { Badge } from "./ui/badge";
import { Spinner } from "./ui/spinner";

export function InBadge() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="info" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="warning" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="success" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="ai" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
        同步中
      </Badge>
    </div>
  );
}`,en:`import { Badge } from "./ui/badge";
import { Spinner } from "./ui/spinner";

export function InBadge() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral" leading={<Spinner size={12} />}>
        Syncing
      </Badge>
      <Badge tone="info" leading={<Spinner size={12} />}>
        Syncing
      </Badge>
      <Badge tone="warning" leading={<Spinner size={12} />}>
        Syncing
      </Badge>
      <Badge tone="success" leading={<Spinner size={12} />}>
        Syncing
      </Badge>
      <Badge tone="ai" leading={<Spinner size={12} />}>
        Syncing
      </Badge>
      <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
        Syncing
      </Badge>
    </div>
  );
}`,key:`spinner.code.in-badge`},needs:{parts:[`badge`],packages:[]},title:e.badge,of:k}),(0,x.jsx)(d,{id:`in-field`,code:{ja:`import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

export function InField() {
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 200 }}>
      <Input
        aria-label="郵便番号"
        defaultValue="150-0001"
        trailing={<Spinner label="住所を探しています" />}
      />
      <Input
        size="compact"
        aria-label="郵便番号"
        defaultValue="150-0001"
        trailing={<Spinner size={12} label="住所を探しています" />}
      />
    </div>
  );
}`,zh:`import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

export function InField() {
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 200 }}>
      <Input
        aria-label="邮政编码"
        defaultValue="200040"
        trailing={<Spinner label="正在查找地址" />}
      />
      <Input
        size="compact"
        aria-label="邮政编码"
        defaultValue="200040"
        trailing={<Spinner size={12} label="正在查找地址" />}
      />
    </div>
  );
}`,en:`import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

export function InField() {
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 200 }}>
      <Input
        aria-label="ZIP code"
        defaultValue="02110"
        trailing={<Spinner label="Looking up address" />}
      />
      <Input
        size="compact"
        aria-label="ZIP code"
        defaultValue="02110"
        trailing={<Spinner size={12} label="Looking up address" />}
      />
    </div>
  );
}`,key:`spinner.code.in-field`},needs:{parts:[`input`],packages:[]},title:e.field,of:A}),(0,x.jsx)(d,{id:`contract-search`,code:{ja:`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

export function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), 4000);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card
      outlined
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: "100%",
        maxWidth: 420,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-6)",
        }}
      >
        <strong>契約書</strong>
        <Button
          tone="ghost"
          size="small"
          leading={<Icon icon={Play} />}
          disabled={searching}
          focusableWhenDisabled
          onClick={() => setSearching(true)}
        >
          もう一度探す
        </Button>
      </div>
      {searching ? (
        <EmptyState
          key="searching"
          role="status"
          icon={<Spinner size={24} />}
          title="契約書を探しています"
          description="3年分の契約書を確認しています。"
        />
      ) : (
        <EmptyState
          key="none"
          icon={FileSearch}
          title="契約書が見つかりませんでした"
          description="取引先の名前か、契約した年を変えてみてください。"
        />
      )}
    </Card>
  );
}`,zh:`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

export function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), 4000);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card
      outlined
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: "100%",
        maxWidth: 420,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-6)",
        }}
      >
        <strong>合同</strong>
        <Button
          tone="ghost"
          size="small"
          leading={<Icon icon={Play} />}
          disabled={searching}
          focusableWhenDisabled
          onClick={() => setSearching(true)}
        >
          重新查找
        </Button>
      </div>
      {searching ? (
        <EmptyState
          key="searching"
          role="status"
          icon={<Spinner size={24} />}
          title="正在查找合同"
          description="正在核对近三年的合同。"
        />
      ) : (
        <EmptyState
          key="none"
          icon={FileSearch}
          title="没有符合条件的合同"
          description="换一个客户名称或签约年份试试。"
        />
      )}
    </Card>
  );
}`,en:`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

export function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), 4000);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card
      outlined
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: "100%",
        maxWidth: 420,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-6)",
        }}
      >
        <strong>Contracts</strong>
        <Button
          tone="ghost"
          size="small"
          leading={<Icon icon={Play} />}
          disabled={searching}
          focusableWhenDisabled
          onClick={() => setSearching(true)}
        >
          Search again
        </Button>
      </div>
      {searching ? (
        <EmptyState
          key="searching"
          role="status"
          icon={<Spinner size={24} />}
          title="Searching contracts"
          description="Searching agreements from the past three years…"
        />
      ) : (
        <EmptyState
          key="none"
          icon={FileSearch}
          title="No matching contracts"
          description="Try a different client name or year."
        />
      )}
    </Card>
  );
}`,key:`spinner.code.contract-search`},needs:{parts:[`button`,`card`,`empty-state`],packages:[]},title:e.scene,note:e.sceneNote,of:j})]})}export{M as default,S as meta,C as texts};