import{Xi as e,Zi as t,b as n,du as r,no as i,to as a,x as o}from"./index-eVpQbN2Q.js";var s=r(),c={title:{ja:`キー表記`,zh:`按键`,en:`Kbd`},group:`text`},l=t({ja:{basic:`基本`,combined:`複数キーの組み合わせ`,one:`単一キー`,scene:`ショートカット一覧`,sceneNote:`mod を指定すると、Apple 製の端末では ⌘、それ以外では Ctrl として表示されます。`,open:`検索を開く`,undo:`元に戻す`,redo:`やり直す`,up:`段落を上へ移動`,close:`閉じる`},zh:{basic:`基本用法`,combined:`组合键`,one:`单个按键`,scene:`快捷键`,sceneNote:`mod 在 Apple 设备上是 ⌘，在其他系统上是 Ctrl。`,open:`打开搜索`,undo:`撤销`,redo:`重做`,up:`段落上移`,close:`关闭`},en:{basic:`Basic`,combined:`Key combinations`,one:`Single keys`,scene:`Shortcut list`,sceneNote:`Use mod to render ⌘ on Apple platforms and Ctrl everywhere else.`,open:`Open search`,undo:`Undo`,redo:`Redo`,up:`Move paragraph up`,close:`Close`}},`kbd.texts`);function u(){return(0,s.jsx)(a,{children:`Enter`})}function d(){return(0,s.jsxs)(`div`,{style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,s.jsx)(a,{children:`A`}),(0,s.jsx)(a,{children:`7`}),(0,s.jsx)(a,{children:`/`}),(0,s.jsx)(a,{children:`Esc`}),(0,s.jsx)(a,{children:`Enter`}),(0,s.jsx)(a,{children:`Space`})]})}function f(){return(0,s.jsx)(i,{keys:[`mod`,`shift`,`Z`]})}function p({name:e,keys:t}){return(0,s.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,height:36},children:[(0,s.jsx)(`dt`,{children:e}),(0,s.jsx)(`dd`,{style:{display:`flex`,margin:0},children:(0,s.jsx)(i,{keys:t})})]})}function m(){let t=e(l);return(0,s.jsxs)(`dl`,{style:{width:320,margin:0},children:[(0,s.jsx)(p,{name:t.open,keys:[`mod`,`K`]}),(0,s.jsx)(p,{name:t.undo,keys:[`mod`,`Z`]}),(0,s.jsx)(p,{name:t.redo,keys:[`mod`,`shift`,`Z`]}),(0,s.jsx)(p,{name:t.up,keys:[`alt`,`up`]}),(0,s.jsx)(p,{name:t.close,keys:[`escape`]})]})}function h(){let t=e(l);return(0,s.jsxs)(o,{children:[(0,s.jsx)(n,{id:`basic`,code:{ja:`import { Kbd } from "./ui/kbd";

export function Basic() {
  return <Kbd>Enter</Kbd>;
}`,zh:`import { Kbd } from "./ui/kbd";

export function Basic() {
  return <Kbd>Enter</Kbd>;
}`,en:`import { Kbd } from "./ui/kbd";

export function Basic() {
  return <Kbd>Enter</Kbd>;
}`,key:`kbd.code.basic`},needs:{parts:[],packages:[]},title:t.basic,of:u}),(0,s.jsx)(n,{id:`single-keys`,code:{ja:`import { Kbd } from "./ui/kbd";

export function SingleKeys() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Kbd>A</Kbd>
      <Kbd>7</Kbd>
      <Kbd>/</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>Space</Kbd>
    </div>
  );
}`,zh:`import { Kbd } from "./ui/kbd";

export function SingleKeys() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Kbd>A</Kbd>
      <Kbd>7</Kbd>
      <Kbd>/</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>Space</Kbd>
    </div>
  );
}`,en:`import { Kbd } from "./ui/kbd";

export function SingleKeys() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Kbd>A</Kbd>
      <Kbd>7</Kbd>
      <Kbd>/</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>Space</Kbd>
    </div>
  );
}`,key:`kbd.code.single-keys`},needs:{parts:[],packages:[]},title:t.one,of:d}),(0,s.jsx)(n,{id:`combined`,code:{ja:`import { Shortcut } from "./ui/kbd";

export function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}`,zh:`import { Shortcut } from "./ui/kbd";

export function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}`,en:`import { Shortcut } from "./ui/kbd";

export function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}`,key:`kbd.code.combined`},needs:{parts:[],packages:[]},title:t.combined,note:t.sceneNote,of:f}),(0,s.jsx)(n,{id:`shortcut-list`,code:{ja:`import { Shortcut } from "./ui/kbd";

function Row({
  name,
  keys,
}: {
  readonly name: string;
  readonly keys: readonly string[];
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 36,
      }}
    >
      <dt>{name}</dt>
      <dd style={{ display: "flex", margin: 0 }}>
        <Shortcut keys={keys} />
      </dd>
    </div>
  );
}

export function ShortcutList() {
  return (
    <dl style={{ width: 320, margin: 0 }}>
      <Row name="検索を開く" keys={["mod", "K"]} />
      <Row name="元に戻す" keys={["mod", "Z"]} />
      <Row name="やり直す" keys={["mod", "shift", "Z"]} />
      <Row name="段落を上へ移動" keys={["alt", "up"]} />
      <Row name="閉じる" keys={["escape"]} />
    </dl>
  );
}`,zh:`import { Shortcut } from "./ui/kbd";

function Row({
  name,
  keys,
}: {
  readonly name: string;
  readonly keys: readonly string[];
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 36,
      }}
    >
      <dt>{name}</dt>
      <dd style={{ display: "flex", margin: 0 }}>
        <Shortcut keys={keys} />
      </dd>
    </div>
  );
}

export function ShortcutList() {
  return (
    <dl style={{ width: 320, margin: 0 }}>
      <Row name="打开搜索" keys={["mod", "K"]} />
      <Row name="撤销" keys={["mod", "Z"]} />
      <Row name="重做" keys={["mod", "shift", "Z"]} />
      <Row name="段落上移" keys={["alt", "up"]} />
      <Row name="关闭" keys={["escape"]} />
    </dl>
  );
}`,en:`import { Shortcut } from "./ui/kbd";

function Row({
  name,
  keys,
}: {
  readonly name: string;
  readonly keys: readonly string[];
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 36,
      }}
    >
      <dt>{name}</dt>
      <dd style={{ display: "flex", margin: 0 }}>
        <Shortcut keys={keys} />
      </dd>
    </div>
  );
}

export function ShortcutList() {
  return (
    <dl style={{ width: 320, margin: 0 }}>
      <Row name="Open search" keys={["mod", "K"]} />
      <Row name="Undo" keys={["mod", "Z"]} />
      <Row name="Redo" keys={["mod", "shift", "Z"]} />
      <Row name="Move paragraph up" keys={["alt", "up"]} />
      <Row name="Close" keys={["escape"]} />
    </dl>
  );
}`,key:`kbd.code.shortcut-list`},needs:{parts:[],packages:[]},title:t.scene,of:m})]})}export{h as default,c as meta,l as texts};