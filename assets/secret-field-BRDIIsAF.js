import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$l as t,Ji as n,S as r,Sn as i,T as a,Wd as o,Yi as s,b as c,bn as l,lu as u,w as d,x as f,xn as p,y as m}from"./index-CdAl2mnB.js";import{t as h}from"./secret-field-Rd6RHXQR.js";var g=e(o(),1),_=u(),v={title:{ja:`シークレット入力`,zh:`密钥输入框`,en:`Secret field`},group:`fields`},y=s({ja:{basic:`基本`,saved:`保存済み`,invalid:`拒否されたキー`,disabled:`無効`,sizes:`サイズ`,key:`API キー`,save:`保存`,refused:`このキーはサーバーに拒否されました`,doNote:`末尾4文字だけ表示すれば、どのキーか見分けられます。`,dontNote:`一度保存したキーの全文は二度と返しません。`,advice:`使い方の指針`},zh:{basic:`基础用法`,saved:`已保存状态`,invalid:`验证未通过`,disabled:`禁用状态`,sizes:`尺寸`,key:`API 密钥`,save:`保存`,refused:`服务器拒绝了此密钥`,doNote:`仅显示末尾四位字符，就足以辨认是哪把密钥。`,dontNote:`密钥保存后，绝不再返回完整明文。`,advice:`设计建议`},en:{basic:`Basic`,saved:`Already saved`,invalid:`Rejected`,disabled:`Disabled`,sizes:`Sizes`,key:`API key`,save:`Save`,refused:`The server rejected this key`,doNote:`The last four characters are enough to tell keys apart.`,dontNote:`Once saved, a key is never sent back in full.`,advice:`Do and don’t`}},`secret-field.texts`);function b(){let e=n(y);return(0,_.jsxs)(l,{style:{width:320},children:[(0,_.jsx)(p,{children:e.key}),(0,_.jsx)(h,{defaultValue:`sample-key-7d1c`})]})}function x(){let e=n(y),[r,i]=(0,g.useState)(`4f2a`),[a,o]=(0,g.useState)(``);return(0,_.jsxs)(`form`,{style:{display:`flex`,flexDirection:`column`,alignItems:`end`,gap:`var(--space-8)`,width:320},onSubmit:e=>{e.preventDefault(),i(a.slice(-4)),o(``)},children:[(0,_.jsxs)(l,{style:{width:`100%`},children:[(0,_.jsx)(p,{children:e.key}),(0,_.jsx)(h,{saved:r,value:a,onValueChange:o})]}),(0,_.jsx)(t,{type:`submit`,tone:`primary`,disabled:a.length<8,children:e.save})]})}function S(){let e=n(y);return(0,_.jsxs)(l,{invalid:!0,style:{width:320},children:[(0,_.jsx)(p,{children:e.key}),(0,_.jsx)(h,{defaultValue:`sample-key-7d1c`}),(0,_.jsx)(i,{error:e.refused})]})}function C(){let e=n(y);return(0,_.jsxs)(l,{disabled:!0,style:{width:320},children:[(0,_.jsx)(p,{children:e.key}),(0,_.jsx)(h,{disabled:!0,saved:`4f2a`})]})}function w(){let e=n(y);return(0,_.jsxs)(r,{by:`size`,wide:!0,children:[(0,_.jsx)(h,{"aria-label":e.key,size:`large`,saved:`4f2a`}),(0,_.jsx)(h,{"aria-label":e.key,size:`regular`,saved:`4f2a`}),(0,_.jsx)(h,{"aria-label":e.key,size:`small`,saved:`4f2a`}),(0,_.jsx)(h,{"aria-label":e.key,size:`compact`,saved:`4f2a`})]})}function T(){let e=n(y);return(0,_.jsxs)(f,{children:[(0,_.jsx)(c,{id:`basic`,code:{ja:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Basic() {
  return (
    <Field style={{ width: 320 }}>
      <FieldLabel>API キー</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
    </Field>
  );
}`,zh:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Basic() {
  return (
    <Field style={{ width: 320 }}>
      <FieldLabel>API 密钥</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
    </Field>
  );
}`,en:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Basic() {
  return (
    <Field style={{ width: 320 }}>
      <FieldLabel>API key</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
    </Field>
  );
}`,key:`secret-field.code.basic`},needs:{parts:[`field`],packages:[]},title:e.basic,of:b}),(0,_.jsx)(c,{id:`saved`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Saved() {
  const [saved, setSaved] = useState("4f2a");
  const [key, setKey] = useState("");
  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "end",
        gap: "var(--space-8)",
        width: 320,
      }}
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(key.slice(-4));
        setKey("");
      }}
    >
      <Field style={{ width: "100%" }}>
        <FieldLabel>API キー</FieldLabel>
        <SecretField saved={saved} value={key} onValueChange={setKey} />
      </Field>
      <Button type="submit" tone="primary" disabled={key.length < 8}>
        保存
      </Button>
    </form>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Saved() {
  const [saved, setSaved] = useState("4f2a");
  const [key, setKey] = useState("");
  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "end",
        gap: "var(--space-8)",
        width: 320,
      }}
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(key.slice(-4));
        setKey("");
      }}
    >
      <Field style={{ width: "100%" }}>
        <FieldLabel>API 密钥</FieldLabel>
        <SecretField saved={saved} value={key} onValueChange={setKey} />
      </Field>
      <Button type="submit" tone="primary" disabled={key.length < 8}>
        保存
      </Button>
    </form>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Saved() {
  const [saved, setSaved] = useState("4f2a");
  const [key, setKey] = useState("");
  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "end",
        gap: "var(--space-8)",
        width: 320,
      }}
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(key.slice(-4));
        setKey("");
      }}
    >
      <Field style={{ width: "100%" }}>
        <FieldLabel>API key</FieldLabel>
        <SecretField saved={saved} value={key} onValueChange={setKey} />
      </Field>
      <Button type="submit" tone="primary" disabled={key.length < 8}>
        Save
      </Button>
    </form>
  );
}`,key:`secret-field.code.saved`},needs:{parts:[`field`],packages:[]},title:e.saved,of:x}),(0,_.jsx)(c,{id:`invalid`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 320 }}>
      <FieldLabel>API キー</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
      <FieldMessage error="このキーはサーバーに拒否されました" />
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 320 }}>
      <FieldLabel>API 密钥</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
      <FieldMessage error="服务器拒绝了此密钥" />
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 320 }}>
      <FieldLabel>API key</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
      <FieldMessage error="The server rejected this key" />
    </Field>
  );
}`,key:`secret-field.code.invalid`},needs:{parts:[`field`],packages:[]},title:e.invalid,of:S}),(0,_.jsx)(c,{id:`disabled`,code:{ja:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Disabled() {
  return (
    <Field disabled style={{ width: 320 }}>
      <FieldLabel>API キー</FieldLabel>
      <SecretField disabled saved="4f2a" />
    </Field>
  );
}`,zh:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Disabled() {
  return (
    <Field disabled style={{ width: 320 }}>
      <FieldLabel>API 密钥</FieldLabel>
      <SecretField disabled saved="4f2a" />
    </Field>
  );
}`,en:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Disabled() {
  return (
    <Field disabled style={{ width: 320 }}>
      <FieldLabel>API key</FieldLabel>
      <SecretField disabled saved="4f2a" />
    </Field>
  );
}`,key:`secret-field.code.disabled`},needs:{parts:[`field`],packages:[]},title:e.disabled,of:C}),(0,_.jsx)(c,{id:`sizes`,code:{ja:`import { SecretField } from "./ui/secret-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SecretField aria-label="API キー" size="large" saved="4f2a" />
      <SecretField aria-label="API キー" size="regular" saved="4f2a" />
      <SecretField aria-label="API キー" size="small" saved="4f2a" />
      <SecretField aria-label="API キー" size="compact" saved="4f2a" />
    </div>
  );
}`,zh:`import { SecretField } from "./ui/secret-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SecretField aria-label="API 密钥" size="large" saved="4f2a" />
      <SecretField aria-label="API 密钥" size="regular" saved="4f2a" />
      <SecretField aria-label="API 密钥" size="small" saved="4f2a" />
      <SecretField aria-label="API 密钥" size="compact" saved="4f2a" />
    </div>
  );
}`,en:`import { SecretField } from "./ui/secret-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SecretField aria-label="API key" size="large" saved="4f2a" />
      <SecretField aria-label="API key" size="regular" saved="4f2a" />
      <SecretField aria-label="API key" size="small" saved="4f2a" />
      <SecretField aria-label="API key" size="compact" saved="4f2a" />
    </div>
  );
}`,key:`secret-field.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:w}),(0,_.jsxs)(m,{title:e.advice,children:[(0,_.jsx)(d,{note:e.doNote,children:(0,_.jsx)(h,{"aria-label":e.key,saved:`4f2a`})}),(0,_.jsx)(a,{note:e.dontNote,children:(0,_.jsx)(h,{"aria-label":e.key,saved:`sample-key-4f2a`})})]})]})}export{T as default,v as meta,y as texts};