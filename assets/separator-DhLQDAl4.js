import{$l as e,Ji as t,Yi as n,b as r,lu as i,x as a}from"./index-CdAl2mnB.js";import{t as o}from"./separator-dsyGk2F2.js";var s=i(),c={title:{ja:`セパレーター`,zh:`分割线`,en:`Separator`},group:`layout`},l=n({ja:{basic:`基本`,vertical:`縦向き`,withText:`ラベル付き`,twelve:`12件`,updated:`14:32に更新`,name:`高橋 健`,day:`12月7日`,scene:`ログイン画面`,sceneNote:``,email:`メールアドレスでログイン`,or:`または`,company:`社内アカウントでログイン`},zh:{basic:`基本用法`,vertical:`垂直方向`,withText:`带文字`,twelve:`12 项`,updated:`14:32 更新`,name:`陈宇`,day:`12 月 7 日`,scene:`登录界面`,sceneNote:``,email:`用邮箱登录`,or:`或`,company:`用公司账号登录`},en:{basic:`Basic`,vertical:`Vertical`,withText:`With label`,twelve:`12 items`,updated:`Updated 2:32 PM`,name:`Owen Clarke`,day:`Dec 7`,scene:`Sign-in divider`,sceneNote:``,email:`Sign in with email`,or:`or`,company:`Sign in with SSO`}},`separator.texts`);function u(){return(0,s.jsx)(o,{style:{width:360}})}function d(){let e=t(l);return(0,s.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-6)`,height:20,color:`var(--color-text-2)`,fontSize:`var(--text-note)`},children:[(0,s.jsx)(`span`,{children:e.twelve}),(0,s.jsx)(o,{orientation:`vertical`}),(0,s.jsx)(`span`,{children:e.updated}),(0,s.jsx)(o,{orientation:`vertical`}),(0,s.jsx)(`span`,{children:e.name})]})}function f(){let e=t(l);return(0,s.jsx)(o,{style:{width:360},children:e.day})}function p(){let n=t(l);return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`,width:300},children:[(0,s.jsx)(e,{tone:`primary`,children:n.email}),(0,s.jsx)(o,{children:n.or}),(0,s.jsx)(e,{tone:`ghost`,children:n.company})]})}function m(){let e=t(l);return(0,s.jsxs)(a,{children:[(0,s.jsx)(r,{id:`basic`,code:{ja:`import { Separator } from "./ui/separator";

export function Basic() {
  return <Separator style={{ width: 360 }} />;
}`,zh:`import { Separator } from "./ui/separator";

export function Basic() {
  return <Separator style={{ width: 360 }} />;
}`,en:`import { Separator } from "./ui/separator";

export function Basic() {
  return <Separator style={{ width: 360 }} />;
}`,key:`separator.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:u}),(0,s.jsx)(r,{id:`vertical`,code:{ja:`import { Separator } from "./ui/separator";

export function Vertical() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        height: 20,
        color: "var(--color-text-2)",
        fontSize: "var(--text-note)",
      }}
    >
      <span>12件</span>
      <Separator orientation="vertical" />
      <span>14:32に更新</span>
      <Separator orientation="vertical" />
      <span>高橋 健</span>
    </div>
  );
}`,zh:`import { Separator } from "./ui/separator";

export function Vertical() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        height: 20,
        color: "var(--color-text-2)",
        fontSize: "var(--text-note)",
      }}
    >
      <span>12 项</span>
      <Separator orientation="vertical" />
      <span>14:32 更新</span>
      <Separator orientation="vertical" />
      <span>陈宇</span>
    </div>
  );
}`,en:`import { Separator } from "./ui/separator";

export function Vertical() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        height: 20,
        color: "var(--color-text-2)",
        fontSize: "var(--text-note)",
      }}
    >
      <span>12 items</span>
      <Separator orientation="vertical" />
      <span>Updated 2:32 PM</span>
      <Separator orientation="vertical" />
      <span>Owen Clarke</span>
    </div>
  );
}`,key:`separator.code.vertical`},needs:{parts:[],packages:[]},title:e.vertical,of:d}),(0,s.jsx)(r,{id:`with-text`,code:{ja:`import { Separator } from "./ui/separator";

export function WithText() {
  return <Separator style={{ width: 360 }}>12月7日</Separator>;
}`,zh:`import { Separator } from "./ui/separator";

export function WithText() {
  return <Separator style={{ width: 360 }}>12 月 7 日</Separator>;
}`,en:`import { Separator } from "./ui/separator";

export function WithText() {
  return <Separator style={{ width: 360 }}>Dec 7</Separator>;
}`,key:`separator.code.with-text`},needs:{parts:[],packages:[]},title:e.withText,of:f}),(0,s.jsx)(r,{id:`signing-in`,code:{ja:`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export function SigningIn() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 300 }}>
      <Button tone="primary">メールアドレスでログイン</Button>
      <Separator>または</Separator>
      <Button tone="ghost">社内アカウントでログイン</Button>
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export function SigningIn() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 300 }}>
      <Button tone="primary">用邮箱登录</Button>
      <Separator>或</Separator>
      <Button tone="ghost">用公司账号登录</Button>
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export function SigningIn() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 300 }}>
      <Button tone="primary">Sign in with email</Button>
      <Separator>or</Separator>
      <Button tone="ghost">Sign in with SSO</Button>
    </div>
  );
}`,key:`separator.code.signing-in`},needs:{parts:[`button`],packages:[]},title:e.scene,note:e.sceneNote,of:p})]})}export{m as default,c as meta,l as texts};