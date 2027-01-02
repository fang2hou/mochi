import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Cr as t,Gl as n,Jd as r,Qi as i,Rd as a,S as o,Ul as s,Zi as c,Zr as l,b as u,fu as d,nu as f,vd as p,wr as m,x as h,zr as g}from"./index-DU5dCm-t.js";var _=e(r(),1),v=d(),y={title:{ja:`シマーテキスト`,zh:`流光文本`,en:`Shimmer text`},group:`status`},b=i({ja:{basic:`基本`,basicNote:`テキストの上を白いハイライトが流れます。`,grounds:`背景ごとの見え方`,groundsNote:`背景や文字の色に合わせて、ハイライトの明るさが自動で調整されます。`,quiet:`控えめな文字色`,dark:`濃い背景色の上`,thinking:`考えています`,reading:`資料を読んでいます`,writing:`返信を書いています`,checking:`数字を確認しています`,lines:`複数行のテキスト`,linesNote:`複数行でもハイライトの位置が揃って流れます。`,paragraph:`先週の会議の議事録と、営業部から届いた3つの見積書を読み比べています。金額の差が大きい項目を先にまとめ、残りは一覧にします。`,large:`大きな見出し`,heading:`来期の予算案を準備しています`,slow:`時間の変更`,wide:`ハイライト幅の変更`,colour:`ハイライト色の変更`,cssNote:`CSS 変数は要素自身または親要素に指定します。`,end:`完了時のフェードアウト`,endNote:`完了するとハイライトだけが消えて通常の文字に戻ります。OS で動きを減らす設定にしている場合は静止します。`,comparing:`見積書を比べています`,compared:`見積書を比べました`,start:`もう一度再生`,stop:`停止`},zh:{basic:`基本用法`,basicNote:`用柔和的扫光动效表示后台正在处理。`,grounds:`适配不同背景`,groundsNote:`自动适配深浅背景，浅底上扫过亮光，深底上扫过白光。`,quiet:`次要文字`,dark:`深色背景`,thinking:`正在思考`,reading:`正在阅读资料`,writing:`正在撰写回复`,checking:`正在核对数字`,lines:`多行文字`,linesNote:``,paragraph:`正在核对上周的会议纪要和销售部发来的三份报价单，先挑出差价较大的项目，其余列成清单方便逐一确认。`,large:`大标题`,heading:`正在准备下一季度的预算方案`,slow:`调整速度`,wide:`调整流光宽度`,colour:`调整流光颜色`,cssNote:`在元素自身或外层容器上设置 CSS 变量即可。`,end:`结束过渡`,endNote:`任务结束后光效柔和淡出；系统开启“减弱动态效果”时保持静止。`,comparing:`正在比较报价单`,compared:`报价单已比较完`,start:`重新播放`,stop:`停止`},en:{basic:`Basic`,basicNote:``,grounds:`Surfaces`,groundsNote:`The highlight adapts to light and dark surfaces automatically.`,quiet:`Muted text`,dark:`Dark background`,thinking:`Thinking`,reading:`Reading the files`,writing:`Writing the reply`,checking:`Checking the numbers`,lines:`Multiline`,linesNote:`A single shimmer sweeps across all lines together.`,paragraph:`Comparing last week’s meeting notes with the three quotes from the sales team. The biggest differences come first, followed by the full list.`,large:`Large heading`,heading:`Preparing next quarter’s budget`,slow:`Custom speed`,wide:`Wider shimmer`,colour:`Custom color`,cssNote:`Set the CSS variable on the component or a container.`,end:`Completion`,endNote:`The shimmer fades out when work finishes, and stays off when reduced motion is enabled.`,comparing:`Comparing the quotes`,compared:`Compared the quotes`,start:`Play again`,stop:`Stop`}},`shimmer-text.texts`);function x(){let e=c(b);return(0,v.jsx)(m,{children:e.thinking})}var S={display:`grid`,placeItems:`center`,width:180,minHeight:72,padding:`var(--space-6)`,fontWeight:700};function C(){let e=c(b);return(0,v.jsxs)(o,{by:`tone`,wide:!0,children:[(0,v.jsx)(l,{tone:`surface`,radius:`control`,outlined:!0,style:S,children:(0,v.jsx)(m,{children:e.thinking})}),(0,v.jsx)(l,{tone:`subtle`,radius:`control`,style:S,children:(0,v.jsx)(m,{children:e.reading})}),(0,v.jsx)(l,{tone:`sunken`,radius:`control`,style:S,children:(0,v.jsx)(m,{children:e.checking})}),(0,v.jsx)(l,{tone:`accent`,radius:`control`,style:S,children:(0,v.jsx)(m,{children:e.writing})}),(0,v.jsx)(l,{tone:`ai`,radius:`control`,style:{...S,color:`var(--color-ai)`},children:(0,v.jsx)(m,{children:e.thinking})}),(0,v.jsx)(l,{tone:`success`,radius:`control`,style:{...S,color:`var(--color-success)`},children:(0,v.jsx)(m,{children:e.checking})}),(0,v.jsx)(l,{tone:`danger`,radius:`control`,style:{...S,color:`var(--color-danger)`},children:(0,v.jsx)(m,{children:e.reading})})]})}function w(){let e=c(b);return(0,v.jsx)(`span`,{style:{color:`var(--color-text-3)`},children:(0,v.jsx)(m,{children:e.reading})})}function T(){let e=c(b);return(0,v.jsx)(`div`,{style:{padding:`var(--space-8) var(--space-12)`,borderRadius:`var(--surface-radius-control)`,background:`var(--color-accent-ink)`,color:`var(--color-on-solid)`,fontWeight:700},children:(0,v.jsx)(m,{children:e.writing})})}function E(){let e=c(b);return(0,v.jsx)(`p`,{style:{width:460,margin:0,color:`var(--color-text-2)`,lineHeight:`var(--leading-heading)`},children:(0,v.jsx)(m,{children:e.paragraph})})}function D(){let e=c(b);return(0,v.jsx)(`span`,{style:{fontSize:`var(--text-page)`,fontWeight:700,lineHeight:`var(--leading-page)`},children:(0,v.jsx)(m,{children:e.heading})})}function O(){let e=c(b);return(0,v.jsx)(m,{style:{"--shimmer-duration":`5s`},children:e.checking})}function k(){let e=c(b);return(0,v.jsx)(m,{style:{"--shimmer-spread":`120px`},children:e.checking})}function A(){let e=c(b);return(0,v.jsx)(m,{style:{"--shimmer-color":`var(--color-ai-strong)`},children:e.checking})}function j(){let e=c(b),[r,i]=(0,_.useState)(!0);return(0,_.useEffect)(()=>{if(!r)return;let e=window.setTimeout(()=>i(!1),5200);return()=>window.clearTimeout(e)},[r]),(0,v.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-8)`,width:420},children:[(0,v.jsxs)(`span`,{role:`status`,style:{display:`inline-flex`,alignItems:`center`,gap:`var(--space-4)`,color:`var(--color-text-2)`},children:[r?(0,v.jsx)(t,{}):(0,v.jsx)(s,{icon:a}),(0,v.jsx)(m,{active:r,children:r?e.comparing:e.compared})]}),(0,v.jsx)(f,{tone:`secondary`,size:`small`,leading:r?(0,v.jsx)(n,{size:14}):(0,v.jsx)(s,{icon:p,size:14}),onClick:()=>i(!r),children:(0,v.jsx)(g,{text:r?e.stop:e.start,variants:[e.stop,e.start],align:`center`})})]})}function M(){let e=c(b);return(0,v.jsxs)(h,{children:[(0,v.jsx)(u,{id:`basic`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

export function Basic() {
  return <ShimmerText>考えています</ShimmerText>;
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";

export function Basic() {
  return <ShimmerText>正在思考</ShimmerText>;
}`,en:`import { ShimmerText } from "./ui/shimmer-text";

export function Basic() {
  return <ShimmerText>Thinking</ShimmerText>;
}`,key:`shimmer-text.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:x}),(0,v.jsx)(u,{id:`grounds`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  minHeight: 72,
  padding: "var(--space-6)",
  fontWeight: 700,
} as const;

export function Grounds() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" outlined style={tile}>
        <ShimmerText>考えています</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>資料を読んでいます</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>数字を確認しています</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>返信を書いています</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>考えています</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>数字を確認しています</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>資料を読んでいます</ShimmerText>
      </Surface>
    </div>
  );
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  minHeight: 72,
  padding: "var(--space-6)",
  fontWeight: 700,
} as const;

export function Grounds() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" outlined style={tile}>
        <ShimmerText>正在思考</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>正在阅读资料</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>正在核对数字</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>正在撰写回复</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>正在思考</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>正在核对数字</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>正在阅读资料</ShimmerText>
      </Surface>
    </div>
  );
}`,en:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  minHeight: 72,
  padding: "var(--space-6)",
  fontWeight: 700,
} as const;

export function Grounds() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" outlined style={tile}>
        <ShimmerText>Thinking</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>Reading the files</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>Checking the numbers</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>Writing the reply</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>Thinking</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>Checking the numbers</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>Reading the files</ShimmerText>
      </Surface>
    </div>
  );
}`,key:`shimmer-text.code.grounds`},needs:{parts:[`surface`],packages:[]},title:e.grounds,note:e.groundsNote,of:C}),(0,v.jsx)(u,{id:`quiet`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

export function Quiet() {
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>資料を読んでいます</ShimmerText>
    </span>
  );
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";

export function Quiet() {
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>正在阅读资料</ShimmerText>
    </span>
  );
}`,en:`import { ShimmerText } from "./ui/shimmer-text";

export function Quiet() {
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>Reading the files</ShimmerText>
    </span>
  );
}`,key:`shimmer-text.code.quiet`},needs:{parts:[],packages:[]},title:e.quiet,of:w}),(0,v.jsx)(u,{id:`on-dark`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

export function OnDark() {
  return (
    <div
      style={{
        padding: "var(--space-8) var(--space-12)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-accent-ink)",
        color: "var(--color-on-solid)",
        fontWeight: 700,
      }}
    >
      <ShimmerText>返信を書いています</ShimmerText>
    </div>
  );
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";

export function OnDark() {
  return (
    <div
      style={{
        padding: "var(--space-8) var(--space-12)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-accent-ink)",
        color: "var(--color-on-solid)",
        fontWeight: 700,
      }}
    >
      <ShimmerText>正在撰写回复</ShimmerText>
    </div>
  );
}`,en:`import { ShimmerText } from "./ui/shimmer-text";

export function OnDark() {
  return (
    <div
      style={{
        padding: "var(--space-8) var(--space-12)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-accent-ink)",
        color: "var(--color-on-solid)",
        fontWeight: 700,
      }}
    >
      <ShimmerText>Writing the reply</ShimmerText>
    </div>
  );
}`,key:`shimmer-text.code.on-dark`},needs:{parts:[],packages:[]},title:e.dark,of:T}),(0,v.jsx)(u,{id:`several-lines`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

export function SeveralLines() {
  return (
    <p
      style={{
        width: 460,
        margin: 0,
        color: "var(--color-text-2)",
        lineHeight: "var(--leading-heading)",
      }}
    >
      <ShimmerText>
        先週の会議の議事録と、営業部から届いた3つの見積書を読み比べています。金額の差が大きい項目を先にまとめ、残りは一覧にします。
      </ShimmerText>
    </p>
  );
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";

export function SeveralLines() {
  return (
    <p
      style={{
        width: 460,
        margin: 0,
        color: "var(--color-text-2)",
        lineHeight: "var(--leading-heading)",
      }}
    >
      <ShimmerText>
        正在核对上周的会议纪要和销售部发来的三份报价单，先挑出差价较大的项目，其余列成清单方便逐一确认。
      </ShimmerText>
    </p>
  );
}`,en:`import { ShimmerText } from "./ui/shimmer-text";

export function SeveralLines() {
  return (
    <p
      style={{
        width: 460,
        margin: 0,
        color: "var(--color-text-2)",
        lineHeight: "var(--leading-heading)",
      }}
    >
      <ShimmerText>
        Comparing last week’s meeting notes with the three quotes from the sales
        team. The biggest differences come first, followed by the full list.
      </ShimmerText>
    </p>
  );
}`,key:`shimmer-text.code.several-lines`},needs:{parts:[],packages:[]},title:e.lines,note:e.linesNote,of:E}),(0,v.jsx)(u,{id:`large`,code:{ja:`import { ShimmerText } from "./ui/shimmer-text";

export function Large() {
  return (
    <span
      style={{
        fontSize: "var(--text-page)",
        fontWeight: 700,
        lineHeight: "var(--leading-page)",
      }}
    >
      <ShimmerText>来期の予算案を準備しています</ShimmerText>
    </span>
  );
}`,zh:`import { ShimmerText } from "./ui/shimmer-text";

export function Large() {
  return (
    <span
      style={{
        fontSize: "var(--text-page)",
        fontWeight: 700,
        lineHeight: "var(--leading-page)",
      }}
    >
      <ShimmerText>正在准备下一季度的预算方案</ShimmerText>
    </span>
  );
}`,en:`import { ShimmerText } from "./ui/shimmer-text";

export function Large() {
  return (
    <span
      style={{
        fontSize: "var(--text-page)",
        fontWeight: 700,
        lineHeight: "var(--leading-page)",
      }}
    >
      <ShimmerText>Preparing next quarter’s budget</ShimmerText>
    </span>
  );
}`,key:`shimmer-text.code.large`},needs:{parts:[],packages:[]},title:e.large,of:D}),(0,v.jsx)(u,{id:`slower`,code:{ja:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Slower() {
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      数字を確認しています
    </ShimmerText>
  );
}`,zh:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Slower() {
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      正在核对数字
    </ShimmerText>
  );
}`,en:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Slower() {
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      Checking the numbers
    </ShimmerText>
  );
}`,key:`shimmer-text.code.slower`},needs:{parts:[],packages:[]},title:e.slow,note:e.cssNote,of:O}),(0,v.jsx)(u,{id:`wider`,code:{ja:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Wider() {
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      数字を確認しています
    </ShimmerText>
  );
}`,zh:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Wider() {
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      正在核对数字
    </ShimmerText>
  );
}`,en:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Wider() {
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      Checking the numbers
    </ShimmerText>
  );
}`,key:`shimmer-text.code.wider`},needs:{parts:[],packages:[]},title:e.wide,of:k}),(0,v.jsx)(u,{id:`coloured`,code:{ja:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Coloured() {
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      数字を確認しています
    </ShimmerText>
  );
}`,zh:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Coloured() {
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      正在核对数字
    </ShimmerText>
  );
}`,en:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Coloured() {
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      Checking the numbers
    </ShimmerText>
  );
}`,key:`shimmer-text.code.coloured`},needs:{parts:[],packages:[]},title:e.colour,of:A}),(0,v.jsx)(u,{id:`ending`,code:{ja:`import { Check, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon, StopGlyph } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { TextMorph } from "./ui/text-morph";

export function Ending() {
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), 5200);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <span
        role="status"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-4)",
          color: "var(--color-text-2)",
        }}
      >
        {working ? <Spinner /> : <Icon icon={Check} />}
        <ShimmerText active={working}>
          {working ? "見積書を比べています" : "見積書を比べました"}
        </ShimmerText>
      </span>
      <Button
        tone="secondary"
        size="small"
        leading={
          working ? <StopGlyph size={14} /> : <Icon icon={Play} size={14} />
        }
        onClick={() => setWorking(!working)}
      >
        <TextMorph
          text={working ? "停止" : "もう一度再生"}
          variants={["停止", "もう一度再生"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,zh:`import { Check, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon, StopGlyph } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { TextMorph } from "./ui/text-morph";

export function Ending() {
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), 5200);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <span
        role="status"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-4)",
          color: "var(--color-text-2)",
        }}
      >
        {working ? <Spinner /> : <Icon icon={Check} />}
        <ShimmerText active={working}>
          {working ? "正在比较报价单" : "报价单已比较完"}
        </ShimmerText>
      </span>
      <Button
        tone="secondary"
        size="small"
        leading={
          working ? <StopGlyph size={14} /> : <Icon icon={Play} size={14} />
        }
        onClick={() => setWorking(!working)}
      >
        <TextMorph
          text={working ? "停止" : "重新播放"}
          variants={["停止", "重新播放"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,en:`import { Check, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon, StopGlyph } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { TextMorph } from "./ui/text-morph";

export function Ending() {
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), 5200);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <span
        role="status"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-4)",
          color: "var(--color-text-2)",
        }}
      >
        {working ? <Spinner /> : <Icon icon={Check} />}
        <ShimmerText active={working}>
          {working ? "Comparing the quotes" : "Compared the quotes"}
        </ShimmerText>
      </span>
      <Button
        tone="secondary"
        size="small"
        leading={
          working ? <StopGlyph size={14} /> : <Icon icon={Play} size={14} />
        }
        onClick={() => setWorking(!working)}
      >
        <TextMorph
          text={working ? "Stop" : "Play again"}
          variants={["Stop", "Play again"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,key:`shimmer-text.code.ending`},needs:{parts:[`button`,`icon`,`spinner`,`text-morph`],packages:[]},title:e.end,note:e.endNote,of:j})]})}export{M as default,y as meta,b as texts};