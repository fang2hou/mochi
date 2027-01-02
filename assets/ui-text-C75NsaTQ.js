import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Ji as n,Ld as r,Ul as i,b as a,io as o,no as s,qi as c,to as l,y as u}from"./index-IO3qBKBs.js";import{n as d,t as f}from"./toggle-AYkxSAlM.js";var p=e(r(),1),m=t(),h={title:{ja:`内蔵テキスト`,zh:`组件文案`,en:`Localization`},group:`setup`},g=n({ja:{reload:`再読み込み`,each:`対応言語`,eachNote:`コンポーネント内の標準ラベルや日付の書式を、日本語・中国語・韓国語・英語・フランス語で切り替えます。`,change:`言語の切り替え`,changeNote:`UiTextProvider で全体の言語を指定し、必要な文言だけ prop で変更できます。`,language:`言語`,one:`文言の個別変更`,without:`Provider なし`},zh:{reload:`重新加载`,each:`五种语言`,eachNote:`组件自带的五种语言文案都按母语习惯编写，不是逐字翻译。`,change:`切换组件语言`,changeNote:`用 UiTextProvider 设置组件语言，也可以按需覆盖个别文案。`,language:`语言`,one:`覆盖单条文案`,without:`不使用 Provider`},en:{reload:`Reload`,each:`Built-in locales`,eachNote:`Built-in component labels come in English, Japanese, Chinese, Korean, and French, with matching date formats.`,change:`Setting the locale`,changeNote:`Wrap your app in UiTextProvider to set the language globally, or override individual labels via props.`,language:`Language`,one:`Overriding a single label`,without:`Without a provider`}},`ui-text.texts`),_={ja:{close:`閉じる`,previousMonth:`前の月`,retry:`もう一度試す`},zh:{close:`关闭`,previousMonth:`上个月`,retry:`重试`},"zh-Hant":{close:`關閉`,previousMonth:`上個月`,retry:`再試一次`},ko:{close:`닫기`,previousMonth:`이전 달`,retry:`다시 시도`},fr:{close:`Fermer`,previousMonth:`Mois précédent`,retry:`Réessayer`},en:{close:`Close`,previousMonth:`Previous month`,retry:`Try again`}};function v({retryLabel:e}){let t=o(_,{retry:e});return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(i,{tone:`ghost`,children:t.close}),(0,m.jsx)(i,{tone:`ghost`,children:t.previousMonth}),(0,m.jsx)(i,{tone:`secondary`,children:t.retry})]})}function y(){return(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`auto minmax(0, 1fr)`,alignItems:`center`,gap:`var(--space-5) var(--space-8)`},children:[(0,m.jsx)(`span`,{children:`日本語`}),(0,m.jsx)(l,{language:`ja`,children:(0,m.jsx)(`div`,{lang:`ja`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})}),(0,m.jsx)(`span`,{children:`中文`}),(0,m.jsx)(l,{language:`zh`,children:(0,m.jsx)(`div`,{lang:`zh`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})}),(0,m.jsx)(`span`,{children:`繁體中文`}),(0,m.jsx)(l,{language:`zh-Hant`,children:(0,m.jsx)(`div`,{lang:`zh-Hant`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})}),(0,m.jsx)(`span`,{children:`한국어`}),(0,m.jsx)(l,{language:`ko`,children:(0,m.jsx)(`div`,{lang:`ko`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})}),(0,m.jsx)(`span`,{children:`Français`}),(0,m.jsx)(l,{language:`fr`,children:(0,m.jsx)(`div`,{lang:`fr`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})}),(0,m.jsx)(`span`,{children:`English`}),(0,m.jsx)(l,{language:`en`,children:(0,m.jsx)(`div`,{lang:`en`,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})})]})}function b(){let e=c(g),[t,n]=(0,p.useState)(`ja`);return(0,m.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,justifyItems:`center`},children:[(0,m.jsxs)(d,{label:e.language,value:[t],onValueChange:([e])=>e&&n(e),children:[(0,m.jsx)(f,{value:`ja`,children:`日本語`}),(0,m.jsx)(f,{value:`zh`,children:`中文`}),(0,m.jsx)(f,{value:`zh-Hant`,children:`繁體中文`}),(0,m.jsx)(f,{value:`ko`,children:`한국어`}),(0,m.jsx)(f,{value:`fr`,children:`Français`}),(0,m.jsx)(f,{value:`en`,children:`English`})]}),(0,m.jsx)(l,{language:t,children:(0,m.jsx)(`div`,{lang:t,style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{})})})]})}function x(){let e=c(g);return(0,m.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:(0,m.jsx)(v,{retryLabel:e.reload})})}function S(){return s()}function C(){return(0,m.jsxs)(`p`,{style:{margin:0},children:[(0,m.jsx)(`code`,{children:`html lang`}),` `,(0,m.jsx)(`code`,{children:(0,m.jsx)(S,{})})]})}function w(){let e=c(g);return(0,m.jsxs)(a,{children:[(0,m.jsx)(u,{id:`four-languages`,code:{ja:`import { Button } from "./ui/button";
import { UiTextProvider, useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  "zh-Hant": { close: "關閉", previousMonth: "上個月", retry: "再試一次" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  fr: {
    close: "Fermer",
    previousMonth: "Mois précédent",
    retry: "Réessayer",
  },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

export function FourLanguages() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto minmax(0, 1fr)",
        alignItems: "center",
        gap: "var(--space-5) var(--space-8)",
      }}
    >
      <span>日本語</span>
      <UiTextProvider language="ja">
        <div
          lang="ja"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>中文</span>
      <UiTextProvider language="zh">
        <div
          lang="zh"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>繁體中文</span>
      <UiTextProvider language="zh-Hant">
        <div
          lang="zh-Hant"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>한국어</span>
      <UiTextProvider language="ko">
        <div
          lang="ko"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>Français</span>
      <UiTextProvider language="fr">
        <div
          lang="fr"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>English</span>
      <UiTextProvider language="en">
        <div
          lang="en"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import { UiTextProvider, useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  "zh-Hant": { close: "關閉", previousMonth: "上個月", retry: "再試一次" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  fr: {
    close: "Fermer",
    previousMonth: "Mois précédent",
    retry: "Réessayer",
  },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

export function FourLanguages() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto minmax(0, 1fr)",
        alignItems: "center",
        gap: "var(--space-5) var(--space-8)",
      }}
    >
      <span>日本語</span>
      <UiTextProvider language="ja">
        <div
          lang="ja"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>中文</span>
      <UiTextProvider language="zh">
        <div
          lang="zh"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>繁體中文</span>
      <UiTextProvider language="zh-Hant">
        <div
          lang="zh-Hant"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>한국어</span>
      <UiTextProvider language="ko">
        <div
          lang="ko"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>Français</span>
      <UiTextProvider language="fr">
        <div
          lang="fr"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>English</span>
      <UiTextProvider language="en">
        <div
          lang="en"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import { UiTextProvider, useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  "zh-Hant": { close: "關閉", previousMonth: "上個月", retry: "再試一次" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  fr: {
    close: "Fermer",
    previousMonth: "Mois précédent",
    retry: "Réessayer",
  },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

export function FourLanguages() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto minmax(0, 1fr)",
        alignItems: "center",
        gap: "var(--space-5) var(--space-8)",
      }}
    >
      <span>日本語</span>
      <UiTextProvider language="ja">
        <div
          lang="ja"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>中文</span>
      <UiTextProvider language="zh">
        <div
          lang="zh"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>繁體中文</span>
      <UiTextProvider language="zh-Hant">
        <div
          lang="zh-Hant"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>한국어</span>
      <UiTextProvider language="ko">
        <div
          lang="ko"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>Français</span>
      <UiTextProvider language="fr">
        <div
          lang="fr"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>English</span>
      <UiTextProvider language="en">
        <div
          lang="en"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`,key:`ui-text.code.four-languages`},needs:{parts:[`button`],packages:[]},title:e.each,note:e.eachNote,of:y}),(0,m.jsx)(u,{id:`switching`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toggle, ToggleGroup } from "./ui/toggle";
import { UiTextProvider, useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  "zh-Hant": { close: "關閉", previousMonth: "上個月", retry: "再試一次" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  fr: {
    close: "Fermer",
    previousMonth: "Mois précédent",
    retry: "Réessayer",
  },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

export function Switching() {
  const [language, setLanguage] = useState("ja");
  return (
    <div
      style={{ display: "grid", gap: "var(--space-8)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="言語"
        value={[language]}
        onValueChange={([next]) => next && setLanguage(next)}
      >
        <Toggle value="ja">日本語</Toggle>
        <Toggle value="zh">中文</Toggle>
        <Toggle value="zh-Hant">繁體中文</Toggle>
        <Toggle value="ko">한국어</Toggle>
        <Toggle value="fr">Français</Toggle>
        <Toggle value="en">English</Toggle>
      </ToggleGroup>
      <UiTextProvider language={language}>
        <div
          lang={language}
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toggle, ToggleGroup } from "./ui/toggle";
import { UiTextProvider, useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  "zh-Hant": { close: "關閉", previousMonth: "上個月", retry: "再試一次" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  fr: {
    close: "Fermer",
    previousMonth: "Mois précédent",
    retry: "Réessayer",
  },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

export function Switching() {
  const [language, setLanguage] = useState("ja");
  return (
    <div
      style={{ display: "grid", gap: "var(--space-8)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="语言"
        value={[language]}
        onValueChange={([next]) => next && setLanguage(next)}
      >
        <Toggle value="ja">日本語</Toggle>
        <Toggle value="zh">中文</Toggle>
        <Toggle value="zh-Hant">繁體中文</Toggle>
        <Toggle value="ko">한국어</Toggle>
        <Toggle value="fr">Français</Toggle>
        <Toggle value="en">English</Toggle>
      </ToggleGroup>
      <UiTextProvider language={language}>
        <div
          lang={language}
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toggle, ToggleGroup } from "./ui/toggle";
import { UiTextProvider, useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  "zh-Hant": { close: "關閉", previousMonth: "上個月", retry: "再試一次" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  fr: {
    close: "Fermer",
    previousMonth: "Mois précédent",
    retry: "Réessayer",
  },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

export function Switching() {
  const [language, setLanguage] = useState("ja");
  return (
    <div
      style={{ display: "grid", gap: "var(--space-8)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="Language"
        value={[language]}
        onValueChange={([next]) => next && setLanguage(next)}
      >
        <Toggle value="ja">日本語</Toggle>
        <Toggle value="zh">中文</Toggle>
        <Toggle value="zh-Hant">繁體中文</Toggle>
        <Toggle value="ko">한국어</Toggle>
        <Toggle value="fr">Français</Toggle>
        <Toggle value="en">English</Toggle>
      </ToggleGroup>
      <UiTextProvider language={language}>
        <div
          lang={language}
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}`,key:`ui-text.code.switching`},needs:{parts:[`button`,`toggle`],packages:[]},title:e.change,note:e.changeNote,of:b}),(0,m.jsx)(u,{id:`replacing`,code:{ja:`import { Button } from "./ui/button";
import { useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  "zh-Hant": { close: "關閉", previousMonth: "上個月", retry: "再試一次" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  fr: {
    close: "Fermer",
    previousMonth: "Mois précédent",
    retry: "Réessayer",
  },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

export function Replacing() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sample retryLabel="再読み込み" />
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import { useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  "zh-Hant": { close: "關閉", previousMonth: "上個月", retry: "再試一次" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  fr: {
    close: "Fermer",
    previousMonth: "Mois précédent",
    retry: "Réessayer",
  },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

export function Replacing() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sample retryLabel="重新加载" />
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import { useUiText } from "./ui/ui-text";

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  "zh-Hant": { close: "關閉", previousMonth: "上個月", retry: "再試一次" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  fr: {
    close: "Fermer",
    previousMonth: "Mois précédent",
    retry: "Réessayer",
  },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

export function Replacing() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sample retryLabel="Reload" />
    </div>
  );
}`,key:`ui-text.code.replacing`},needs:{parts:[`button`],packages:[]},title:e.one,of:x}),(0,m.jsx)(u,{id:`without-provider`,code:{ja:`import { useUiLanguage } from "./ui/ui-text";

function CurrentLanguage() {
  return useUiLanguage();
}

export function WithoutProvider() {
  return (
    <p style={{ margin: 0 }}>
      <code>html lang</code>{" "}
      <code>
        <CurrentLanguage />
      </code>
    </p>
  );
}`,zh:`import { useUiLanguage } from "./ui/ui-text";

function CurrentLanguage() {
  return useUiLanguage();
}

export function WithoutProvider() {
  return (
    <p style={{ margin: 0 }}>
      <code>html lang</code>{" "}
      <code>
        <CurrentLanguage />
      </code>
    </p>
  );
}`,en:`import { useUiLanguage } from "./ui/ui-text";

function CurrentLanguage() {
  return useUiLanguage();
}

export function WithoutProvider() {
  return (
    <p style={{ margin: 0 }}>
      <code>html lang</code>{" "}
      <code>
        <CurrentLanguage />
      </code>
    </p>
  );
}`,key:`ui-text.code.without-provider`},needs:{parts:[],packages:[]},title:e.without,of:C})]})}export{w as default,h as meta,g as texts};