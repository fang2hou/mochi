import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$l as t,Br as n,Ji as r,Jo as i,Ll as a,Rl as o,Wd as s,Yi as c,b as l,lu as u,x as d,zr as f}from"./index-CdAl2mnB.js";var p=e(s(),1),m=u(),h={title:{ja:`遅延読み込み`,zh:`懒加载`,en:`Lazy loading`},group:`setup`},g=c({ja:{lazy:`ホバー時の先読み`,lazyNote:`ホバーした時点で先読みを始めるため、読み込み済みならスケルトンを出さずにすぐ開きます。`,write:`本文を入力できます。`,closed:`編集画面は閉じています。`,close:`閉じる`,edit:`編集する`},zh:{lazy:`懒加载`,lazyNote:`鼠标悬停在触发按钮上时提前加载模块，点击后直接打开，不会闪现骨架屏。`,write:`编辑器已就绪，可以开始写内容了。`,closed:`编辑器已关闭。`,close:`关闭`,edit:`编辑`},en:{lazy:`Lazy loading`,lazyNote:`Hovering the button preloads the editor so it opens right away without flashing a skeleton.`,write:`Start typing here.`,closed:`Editor closed.`,close:`Close`,edit:`Edit`}},`lazy-module.texts`);function _(){let e=r(g);return(0,m.jsx)(`p`,{style:{margin:0},children:e.write})}var v=()=>a(()=>new Promise(e=>{window.setTimeout(()=>e(_),1200)}));function y({code:e}){let t=o(e);return t===void 0?(0,m.jsx)(i,{width:180,line:`var(--leading-body)`}):(0,m.jsx)(t,{})}function b(){let e=r(g),[i,a]=(0,p.useState)(v),[o,s]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`},children:[(0,m.jsx)(t,{tone:`ghost`,onPointerEnter:()=>void i.preload(),onClick:()=>{o&&a(v),s(!o)},children:(0,m.jsx)(f,{text:o?e.close:e.edit,variants:[e.close,e.edit],align:`center`})}),(0,m.jsx)(n,{style:{width:420,maxWidth:`100%`},children:o?(0,m.jsx)(y,{code:i}):e.closed})]})}function x(){let e=r(g);return(0,m.jsx)(d,{children:(0,m.jsx)(l,{id:`when-needed`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyModule, lazyModule, useLazyModule } from "./ui/lazy-module";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

function Editor() {
  return <p style={{ margin: 0 }}>本文を入力できます。</p>;
}

const slowEditor = () =>
  lazyModule(
    () =>
      new Promise<typeof Editor>((resolve) => {
        window.setTimeout(() => resolve(Editor), 1200);
      }),
  );

function LazyEditor({ code }: { readonly code: LazyModule<typeof Editor> }) {
  const Loaded = useLazyModule(code);
  return Loaded === undefined ? (
    <Skeleton width={180} line="var(--leading-body)" />
  ) : (
    <Loaded />
  );
}

export function WhenNeeded() {
  const [code, setCode] = useState(slowEditor);
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="ghost"
        onPointerEnter={() => void code.preload()}
        onClick={() => {
          if (open) setCode(slowEditor);
          setOpen(!open);
        }}
      >
        <TextMorph
          text={open ? "閉じる" : "編集する"}
          variants={["閉じる", "編集する"]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : "編集画面は閉じています。"}
      </Card>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyModule, lazyModule, useLazyModule } from "./ui/lazy-module";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

function Editor() {
  return <p style={{ margin: 0 }}>编辑器已就绪，可以开始写内容了。</p>;
}

const slowEditor = () =>
  lazyModule(
    () =>
      new Promise<typeof Editor>((resolve) => {
        window.setTimeout(() => resolve(Editor), 1200);
      }),
  );

function LazyEditor({ code }: { readonly code: LazyModule<typeof Editor> }) {
  const Loaded = useLazyModule(code);
  return Loaded === undefined ? (
    <Skeleton width={180} line="var(--leading-body)" />
  ) : (
    <Loaded />
  );
}

export function WhenNeeded() {
  const [code, setCode] = useState(slowEditor);
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="ghost"
        onPointerEnter={() => void code.preload()}
        onClick={() => {
          if (open) setCode(slowEditor);
          setOpen(!open);
        }}
      >
        <TextMorph
          text={open ? "关闭" : "编辑"}
          variants={["关闭", "编辑"]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : "编辑器已关闭。"}
      </Card>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyModule, lazyModule, useLazyModule } from "./ui/lazy-module";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

function Editor() {
  return <p style={{ margin: 0 }}>Start typing here.</p>;
}

const slowEditor = () =>
  lazyModule(
    () =>
      new Promise<typeof Editor>((resolve) => {
        window.setTimeout(() => resolve(Editor), 1200);
      }),
  );

function LazyEditor({ code }: { readonly code: LazyModule<typeof Editor> }) {
  const Loaded = useLazyModule(code);
  return Loaded === undefined ? (
    <Skeleton width={180} line="var(--leading-body)" />
  ) : (
    <Loaded />
  );
}

export function WhenNeeded() {
  const [code, setCode] = useState(slowEditor);
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="ghost"
        onPointerEnter={() => void code.preload()}
        onClick={() => {
          if (open) setCode(slowEditor);
          setOpen(!open);
        }}
      >
        <TextMorph
          text={open ? "Close" : "Edit"}
          variants={["Close", "Edit"]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : "Editor closed."}
      </Card>
    </div>
  );
}`,key:`lazy-module.code.when-needed`},needs:{parts:[`button`,`card`,`skeleton`,`text-morph`],packages:[]},title:e.lazy,note:e.lazyNote,ground:`desk`,of:b})})}export{x as default,h as meta,g as texts};