import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Br as t,Gr as n,Hl as r,Hr as i,Jd as a,Qi as o,Zi as s,_o as c,b as l,fu as u,nu as d,ta as f,x as p}from"./index-DU5dCm-t.js";import{t as m}from"./page-CEvcaPGp.js";import{r as h,t as g}from"./toast-CzCZ7ZqD.js";var _=e(a(),1),v=u(),y={ja:{broken:`{name}を表示できませんでした`,retry:`もう一度試す`},zh:{broken:`无法显示{name}`,retry:`重试`},"zh-Hant":{broken:`無法顯示{name}`,retry:`重試`},ko:{broken:`{name} 표시 중 문제가 발생했습니다`,retry:`다시 시도`},fr:{broken:`Impossible d’afficher {name}`,retry:`Réessayer`},en:{broken:`Couldn’t display {name}`,retry:`Try again`}},b=class extends _.Component{constructor(...e){super(...e),this.state={broken:!1},this.#e=()=>{this.props.onRetry?.(),this.setState({broken:!1})}}static getDerivedStateFromError(){return{broken:!0}}componentDidCatch(e){let{id:t,onError:n}=this.props;r(`boundary`,e,t),n?.()}#e;render(){let{name:e,frame:t,message:n,retryLabel:r,children:i}=this.props;return this.state.broken?(0,v.jsx)(S,{name:e,frame:t,message:n,retryLabel:r,onRetry:this.#e}):(0,v.jsx)(x,{draw:i})}};function x({draw:e}){return e()}function S({name:e,frame:n,message:r,retryLabel:i,onRetry:a}){let o=c(y,{broken:r,retry:i}),s=o.broken.replace(`{name}`,()=>e);if(n===`dialog`)return(0,v.jsx)(h,{children:(0,v.jsx)(g,{urgent:!0,onClose:a,children:s})});let l=(0,v.jsx)(f,{actions:(0,v.jsx)(d,{tone:`ghost`,size:`compact`,onClick:a,children:o.retry}),children:s});if(typeof n==`function`)return n(l);switch(n){case`bar`:return l;case`card`:return(0,v.jsx)(t,{children:l});case`screen`:return(0,v.jsx)(m,{children:(0,v.jsx)(t,{size:`large`,children:l})})}}var C={title:{ja:`エラーバウンダリ`,zh:`错误边界`,en:`Error boundary`},group:`setup`},w=o({ja:{card:`カードフレーム`,dialog:`ダイアログ内のエラー`,words:`メッセージの変更`,dialogNote:`ダイアログではエラーをトーストで通知し、開き直すと再試行します。`,message:`利用状況を読み込めませんでした`,again:`読み込み直す`,kept:`基本`,keptNote:`ほかの部分はそのまま使えます。再試行すると、その部分だけを再マウントします。`,usage:`利用状況`,usageText:`今月は128件の文書を作成しました。`,raise:`エラーを起こす`,custom:`カスタムフレーム`},zh:{card:`卡片样式`,dialog:`对话框内报错`,words:`自定义文案`,dialogNote:`对话框内部报错时会关闭并弹出 Toast，重新打开对话框即可重试。`,message:`使用情况加载失败`,again:`重新加载`,kept:`隔离局部报错`,keptNote:`其余区域照常可用，重试时只重新渲染出错的部分。`,usage:`使用情况`,usageText:`本月创建了 128 份文档。`,raise:`触发错误`,custom:`自定义外框`},en:{card:`In a card`,dialog:`In a dialog`,words:`Custom message`,dialogNote:`When content inside a dialog crashes, the dialog closes with a toast and retries the next time it opens.`,message:`Usage is unavailable`,again:`Reload`,kept:`Inline fallback`,keptNote:`A crash inside the boundary leaves the rest of the page working. Clicking retry re-renders only that section.`,usage:`Usage`,usageText:`128 documents this month.`,raise:`Trigger error`,custom:`Custom frame`}},`error-boundary.texts`);function T({broken:e}){let t=s(w);if(e)throw Error(`The usage has no total`);return(0,v.jsx)(`p`,{children:t.usageText})}var E={display:`grid`,justifyItems:`start`,gap:`var(--space-6)`,width:480};function D(){let e=s(w),[t,n]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(d,{tone:`danger-soft`,size:`small`,onClick:()=>n(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`bar`,onRetry:()=>n(!1),children:()=>(0,v.jsx)(T,{broken:t})})]})}function O(){let e=s(w),[t,n]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(d,{tone:`danger-soft`,size:`small`,onClick:()=>n(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`card`,onRetry:()=>n(!1),children:()=>(0,v.jsx)(T,{broken:t})})]})}function k(){let e=s(w),[t,n]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(d,{tone:`danger-soft`,size:`small`,onClick:()=>n(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`dialog`,onRetry:()=>n(!1),children:()=>(0,v.jsx)(T,{broken:t})})]})}function A(){let e=s(w),[t,n]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(d,{tone:`danger-soft`,size:`small`,onClick:()=>n(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:`bar`,message:e.message,retryLabel:e.again,onRetry:()=>n(!1),children:()=>(0,v.jsx)(T,{broken:t})})]})}function j(){let e=s(w),[r,a]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:E,children:[(0,v.jsx)(d,{tone:`danger-soft`,size:`small`,onClick:()=>a(!0),children:e.raise}),(0,v.jsx)(b,{id:`usage`,name:e.usage,frame:r=>(0,v.jsxs)(t,{children:[(0,v.jsx)(i,{children:(0,v.jsx)(n,{children:e.usage})}),r]}),onRetry:()=>a(!1),children:()=>(0,v.jsx)(T,{broken:r})})]})}function M(){let e=s(w);return(0,v.jsxs)(p,{children:[(0,v.jsx)(l,{id:`basic`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function Basic() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
      <ErrorBoundary
        id="usage"
        name="利用状況"
        frame="bar"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function Basic() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
      <ErrorBoundary
        id="usage"
        name="使用情况"
        frame="bar"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function Basic() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Trigger error
      </Button>
      <ErrorBoundary
        id="usage"
        name="Usage"
        frame="bar"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,key:`error-boundary.code.basic`},needs:{parts:[],packages:[]},title:e.kept,note:e.keptNote,ground:`desk`,of:D}),(0,v.jsx)(l,{id:`as-card`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function AsCard() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
      <ErrorBoundary
        id="usage"
        name="利用状況"
        frame="card"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function AsCard() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
      <ErrorBoundary
        id="usage"
        name="使用情况"
        frame="card"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function AsCard() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Trigger error
      </Button>
      <ErrorBoundary
        id="usage"
        name="Usage"
        frame="card"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,key:`error-boundary.code.as-card`},needs:{parts:[],packages:[]},title:e.card,ground:`desk`,of:O}),(0,v.jsx)(l,{id:`from-dialog`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function FromDialog() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
      <ErrorBoundary
        id="usage"
        name="利用状況"
        frame="dialog"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function FromDialog() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
      <ErrorBoundary
        id="usage"
        name="使用情况"
        frame="dialog"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function FromDialog() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Trigger error
      </Button>
      <ErrorBoundary
        id="usage"
        name="Usage"
        frame="dialog"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,key:`error-boundary.code.from-dialog`},needs:{parts:[],packages:[]},title:e.dialog,note:e.dialogNote,ground:`desk`,of:k}),(0,v.jsx)(l,{id:`own-words`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnWords() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
      <ErrorBoundary
        id="usage"
        name="利用状況"
        frame="bar"
        message="利用状況を読み込めませんでした"
        retryLabel="読み込み直す"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnWords() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
      <ErrorBoundary
        id="usage"
        name="使用情况"
        frame="bar"
        message="使用情况加载失败"
        retryLabel="重新加载"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnWords() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Trigger error
      </Button>
      <ErrorBoundary
        id="usage"
        name="Usage"
        frame="bar"
        message="Usage is unavailable"
        retryLabel="Reload"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,key:`error-boundary.code.own-words`},needs:{parts:[],packages:[]},title:e.words,ground:`desk`,of:A}),(0,v.jsx)(l,{id:`own-frame`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnFrame() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
      <ErrorBoundary
        id="usage"
        name="利用状況"
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>利用状況</CardTitle>
            </CardHeader>
            {notice}
          </Card>
        )}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月创建了 128 份文档。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnFrame() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        触发错误
      </Button>
      <ErrorBoundary
        id="usage"
        name="使用情况"
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>使用情况</CardTitle>
            </CardHeader>
            {notice}
          </Card>
        )}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>128 documents this month.</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnFrame() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        Trigger error
      </Button>
      <ErrorBoundary
        id="usage"
        name="Usage"
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>Usage</CardTitle>
            </CardHeader>
            {notice}
          </Card>
        )}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,key:`error-boundary.code.own-frame`},needs:{parts:[],packages:[]},title:e.custom,ground:`desk`,of:j})]})}export{M as default,C as meta,w as texts};