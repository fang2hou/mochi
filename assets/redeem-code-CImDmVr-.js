import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,E as n,Id as r,Ji as i,T as a,b as o,qi as s,v as c,x as l,y as u}from"./index-CTq0M_w3.js";import{t as d}from"./redeem-code-BNUgLEnp.js";var f=e(r(),1),p=t(),m={title:{ja:`コードの適用`,zh:`兑换码`,en:`Redeem code`},group:`shopping`},h=i({ja:{basic:`基本的な使い方`,basicNote:`mhck 7k2p 9xw4で試せます。空白やハイフン、小文字、全角文字が含まれていてもそのまま認識します。`,results:`判定結果の表示`,ownMessage:`独自のメッセージ`,ownMessageNote:`messageを渡すと標準の文言を差し替えられ、適用条件の不足額などを案内できます。`,advice:`対処法がわかるように伝える`,adviceDo:`使えない理由を伝え、入力したコードは欄に残します。`,adviceDont:`「無効なコードです」だけでは理由がわからず、欄が空になると入力し直す手間も増えます。`,gain:`¥500引き`,tooSmall:`¥5,000以上のご注文で使えます。あと¥200で適用できます。`,vague:`無効なコードです。`,code:`WINTER500`},zh:{basic:`基础用法`,basicNote:`可试填 mhck 7k2p 9xw4。空格、连字符、小写字母和全角字符均可识别。`,results:`校验结果`,ownMessage:`自定义提示`,ownMessageNote:`传入 message 可替换默认提示，例如说明订单还差多少金额可用。`,advice:`提示如何解决`,adviceDo:`写明兑换码不可用的原因，并保留输入框中的内容。`,adviceDont:`只写“无效”帮不上忙，清空输入框还得重输一遍。`,gain:`立减 ¥15`,tooSmall:`满 ¥150 可用，还差 ¥22。`,vague:`兑换码无效。`,code:`MJ15K7P2`},en:{basic:`Basic usage`,basicNote:`Try mhck 7k2p 9xw4. Spaces, hyphens, lowercase, and full-width characters all work.`,results:`Validation states`,ownMessage:`Custom message`,ownMessageNote:`message replaces the default feedback, such as explaining an order minimum.`,advice:`Explain how to fix it`,adviceDo:`Say why the code failed and leave it in the field.`,adviceDont:`“Invalid” doesn’t help, and clearing the field forces retyping.`,gain:`$8 off`,tooSmall:`Valid on orders of $75 or more. Add $11 to use it.`,vague:`Invalid code.`,code:`WINTER8`}},`redeem-code.texts`),g=()=>void 0;function _(){let e=s(h),[t,n]=(0,f.useState)(``),[r,i]=(0,f.useState)(`idle`);return(0,p.jsx)(d,{value:t,onValueChange:e=>{n(e),r!==`checking`&&i(`idle`)},state:r,onRedeem:e=>{i(`checking`),setTimeout(()=>i(e===`MHCK7K2P9XW4`?`done`:`missing`),900)},onRemove:()=>i(`idle`),rule:{alphabet:`123456789ABCDEFGHJKLMNPQRSTUVWXYZ`,groups:[4,4,4]},gain:e.gain,placeholder:`XXXX-XXXX-XXXX`,style:{width:400}})}function v(){let e=s(h),[t]=(0,f.useState)(Date.now);return(0,p.jsxs)(l,{by:`state`,wide:!0,children:[(0,p.jsx)(d,{state:`done`,value:`MHCK-7K2P`,gain:e.gain,onValueChange:g,onRedeem:g,onRemove:g,style:{minHeight:172}}),(0,p.jsx)(d,{state:`used`,value:`MHCK-7K2P`,onValueChange:g,onRedeem:g,style:{minHeight:172}}),(0,p.jsx)(d,{state:`expired`,value:`MHCK-7K2P`,onValueChange:g,onRedeem:g,style:{minHeight:172}}),(0,p.jsx)(d,{state:`unfit`,value:`MHCK-7K2P`,onValueChange:g,onRedeem:g,style:{minHeight:172}}),(0,p.jsx)(d,{state:`missing`,value:`MHCK-7K2P`,onValueChange:g,onRedeem:g,style:{minHeight:172}}),(0,p.jsx)(d,{state:`blocked`,value:`MHCK-7K2P`,blockedUntil:t+3e5,onValueChange:g,onRedeem:g,style:{minHeight:172}})]})}function y(){let e=s(h),[t,n]=(0,f.useState)(e.code);return(0,p.jsx)(d,{value:t,onValueChange:n,state:`unfit`,message:e.tooSmall,onRedeem:g,style:{width:400}})}function b(){let e=s(h),[t,n]=(0,f.useState)(e.code),[r,i]=(0,f.useState)(`unfit`);return(0,p.jsx)(d,{state:r,value:t,message:e.tooSmall,onValueChange:e=>{n(e),i(`idle`)},onRedeem:()=>i(`unfit`)})}function x(){let e=s(h),[t,n]=(0,f.useState)(``),[r,i]=(0,f.useState)(`missing`);return(0,p.jsx)(d,{state:r,value:t,message:e.vague,onValueChange:e=>{n(e),i(`idle`)},onRedeem:()=>{n(``),i(`missing`)}})}function S(){let e=s(h);return(0,p.jsxs)(o,{children:[(0,p.jsx)(u,{id:`basic`,code:{ja:`import { useState } from "react";
import { RedeemCode, type RedeemState } from "./ui/redeem-code";

export function Basic() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<RedeemState>("idle");
  const redeem = (read: string) => {
    setState("checking");
    setTimeout(
      () => setState(read === "MHCK7K2P9XW4" ? "done" : "missing"),
      900,
    );
  };
  return (
    <RedeemCode
      value={code}
      onValueChange={(next) => {
        setCode(next);
        if (state !== "checking") setState("idle");
      }}
      state={state}
      onRedeem={redeem}
      onRemove={() => setState("idle")}
      rule={{
        alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZ",
        groups: [4, 4, 4],
      }}
      gain="¥500引き"
      placeholder="XXXX-XXXX-XXXX"
      style={{ width: 400 }}
    />
  );
}`,zh:`import { useState } from "react";
import { RedeemCode, type RedeemState } from "./ui/redeem-code";

export function Basic() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<RedeemState>("idle");
  const redeem = (read: string) => {
    setState("checking");
    setTimeout(
      () => setState(read === "MHCK7K2P9XW4" ? "done" : "missing"),
      900,
    );
  };
  return (
    <RedeemCode
      value={code}
      onValueChange={(next) => {
        setCode(next);
        if (state !== "checking") setState("idle");
      }}
      state={state}
      onRedeem={redeem}
      onRemove={() => setState("idle")}
      rule={{
        alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZ",
        groups: [4, 4, 4],
      }}
      gain="立减 ¥15"
      placeholder="XXXX-XXXX-XXXX"
      style={{ width: 400 }}
    />
  );
}`,en:`import { useState } from "react";
import { RedeemCode, type RedeemState } from "./ui/redeem-code";

export function Basic() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<RedeemState>("idle");
  const redeem = (read: string) => {
    setState("checking");
    setTimeout(
      () => setState(read === "MHCK7K2P9XW4" ? "done" : "missing"),
      900,
    );
  };
  return (
    <RedeemCode
      value={code}
      onValueChange={(next) => {
        setCode(next);
        if (state !== "checking") setState("idle");
      }}
      state={state}
      onRedeem={redeem}
      onRemove={() => setState("idle")}
      rule={{
        alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZ",
        groups: [4, 4, 4],
      }}
      gain="$8 off"
      placeholder="XXXX-XXXX-XXXX"
      style={{ width: 400 }}
    />
  );
}`,key:`redeem-code.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:_}),(0,p.jsx)(u,{id:`results`,code:{ja:`import { useState } from "react";
import { RedeemCode } from "./ui/redeem-code";

const nothing = () => undefined;

export function Results() {
  const [since] = useState(Date.now);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <RedeemCode
        state="done"
        value="MHCK-7K2P"
        gain="¥500引き"
        onValueChange={nothing}
        onRedeem={nothing}
        onRemove={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="used"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="expired"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="unfit"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="missing"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="blocked"
        value="MHCK-7K2P"
        blockedUntil={since + 300_000}
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { RedeemCode } from "./ui/redeem-code";

const nothing = () => undefined;

export function Results() {
  const [since] = useState(Date.now);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <RedeemCode
        state="done"
        value="MHCK-7K2P"
        gain="立减 ¥15"
        onValueChange={nothing}
        onRedeem={nothing}
        onRemove={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="used"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="expired"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="unfit"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="missing"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="blocked"
        value="MHCK-7K2P"
        blockedUntil={since + 300_000}
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { RedeemCode } from "./ui/redeem-code";

const nothing = () => undefined;

export function Results() {
  const [since] = useState(Date.now);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <RedeemCode
        state="done"
        value="MHCK-7K2P"
        gain="$8 off"
        onValueChange={nothing}
        onRedeem={nothing}
        onRemove={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="used"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="expired"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="unfit"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="missing"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="blocked"
        value="MHCK-7K2P"
        blockedUntil={since + 300_000}
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
    </div>
  );
}`,key:`redeem-code.code.results`},needs:{parts:[],packages:[]},title:e.results,of:v}),(0,p.jsx)(u,{id:`own-message`,code:{ja:`import { useState } from "react";
import { RedeemCode } from "./ui/redeem-code";

const nothing = () => undefined;

export function OwnMessage() {
  const [code, setCode] = useState("WINTER500");
  return (
    <RedeemCode
      value={code}
      onValueChange={setCode}
      state="unfit"
      message="¥5,000以上のご注文で使えます。あと¥200で適用できます。"
      onRedeem={nothing}
      style={{ width: 400 }}
    />
  );
}`,zh:`import { useState } from "react";
import { RedeemCode } from "./ui/redeem-code";

const nothing = () => undefined;

export function OwnMessage() {
  const [code, setCode] = useState("MJ15K7P2");
  return (
    <RedeemCode
      value={code}
      onValueChange={setCode}
      state="unfit"
      message="满 ¥150 可用，还差 ¥22。"
      onRedeem={nothing}
      style={{ width: 400 }}
    />
  );
}`,en:`import { useState } from "react";
import { RedeemCode } from "./ui/redeem-code";

const nothing = () => undefined;

export function OwnMessage() {
  const [code, setCode] = useState("WINTER8");
  return (
    <RedeemCode
      value={code}
      onValueChange={setCode}
      state="unfit"
      message="Valid on orders of $75 or more. Add $11 to use it."
      onRedeem={nothing}
      style={{ width: 400 }}
    />
  );
}`,key:`redeem-code.code.own-message`},needs:{parts:[],packages:[]},title:e.ownMessage,note:e.ownMessageNote,of:y}),(0,p.jsxs)(c,{title:e.advice,children:[(0,p.jsx)(a,{note:e.adviceDo,children:(0,p.jsx)(b,{})}),(0,p.jsx)(n,{note:e.adviceDont,children:(0,p.jsx)(x,{})})]})]})}export{S as default,m as meta,h as texts};