import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./minus-CTcjORtx.js";import{$l as n,Bl as r,Ji as i,S as a,Vl as o,Wd as s,Yi as c,b as l,eu as u,hd as d,lu as f,x as p,zo as m,zr as h}from"./index-CM4ERr-A.js";import{t as g}from"./plus-BkfdBuIx.js";var _=e(s(),1),v=f(),y={title:{ja:`テキストモーフィング`,zh:`字符过渡`,en:`Text morph`},group:`motion`},b=c({ja:{figures:`数値の更新`,figuresNote:`変わらない桁はその場に残し、変わった数字だけを入れ替えます。`,more:`増やす`,less:`減らす`,going:e=>`${e}人が参加`,price:`合計`,priceOf:e=>`${(e*1280).toLocaleString(`ja`)}円`,words:`文字列の更新`,wordsNote:`文字数が変わると、後ろのテキストやボタンも滑らかに動きます。`,next:`次へ`,states:[`3月12日までに返信`,`4月5日までに返信`,`返信を受け取りました`,`返信は不要です`],line:`コマンド文字列`,lineNote:``,tool:`ツール`,room:`幅を保つテキスト`,align:`揃え位置`,body:`本文`,heading:`見出し`,numbered:`番号付きリスト`,quote:`引用`,change:`切り替える`,pause:`一時停止`,resume:`録音を再開`,end:`会議を終了`,recording:`録音コントロール`,recordingNote:`ラベルが変わっても、隣のボタンは動きません。`,roomNote:`variants に全候補を渡すと最長の幅が保たれ、隣の要素がずれません。クリックで文言が切り替わります。`},zh:{figures:`数字`,figuresNote:`相同的数字保持不动，只滚动变化的那几位，连点也很顺畅。`,more:`增加`,less:`减少`,going:e=>`${e} 人参加`,price:`合计`,priceOf:e=>`${(e*68).toLocaleString(`zh`)} 元`,words:`文字`,wordsNote:`字数变化时，后面的文字和按钮会跟着平滑移动。`,next:`下一个`,states:[`请在 3 月 12 日前回复`,`请在 4 月 5 日前回复`,`已收到回复`,`无需回复`],line:`命令`,lineNote:`相同的词组保留不重绘，平滑移到新位置。`,tool:`工具`,room:`宽度稳定文本`,align:`对齐方式`,body:`正文`,heading:`标题`,numbered:`编号列表`,quote:`引用`,change:`切换`,pause:`暂停`,resume:`继续录音`,end:`结束会议`,recording:`录音操作`,recordingNote:`按钮文字长短变化时，旁边的按钮不会被挤动。`,roomNote:`将全部文案传入 variants 即可保持最长项宽度，不挤动相邻元素。点击可切换文案。`},en:{figures:`Numbers`,figuresNote:`Unchanged digits stay put while updated ones roll up or down.`,more:`More`,less:`Less`,going:e=>`${e} attending`,price:`Total`,priceOf:e=>`$${(e*24).toLocaleString(`en`)}`,words:`Text`,wordsNote:`Surrounding text and buttons slide smoothly when the label changes length.`,next:`Next`,states:[`Reply by March 12`,`Reply by April 5`,`Reply received`,`No reply needed`],line:`Command`,lineNote:``,tool:`Tool`,room:`Stable-width text`,align:`Alignment`,body:`Body`,heading:`Heading`,numbered:`Numbered list`,quote:`Quote`,change:`Change`,pause:`Pause`,resume:`Resume recording`,end:`End meeting`,recording:`Recording controls`,recordingNote:`Switching between Pause and Resume recording never shifts the End meeting button beside it.`,roomNote:`Pass all strings to variants to keep the longest width so adjacent items stay put. Click to change the text.`}},`text-morph.texts`),x={color:`var(--color-text-strong)`,fontSize:`var(--text-lead)`,fontWeight:700},S={display:`flex`,alignItems:`center`,gap:`var(--space-6)`};function C(){let e=i(b),[n,a]=(0,_.useState)(12);return(0,v.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,v.jsxs)(`div`,{style:S,children:[(0,v.jsx)(u,{label:e.less,tone:`secondary`,disabled:n===0,onClick:()=>a(n-1),children:(0,v.jsx)(r,{icon:t})}),(0,v.jsx)(u,{label:e.more,tone:`secondary`,onClick:()=>a(n+1),children:(0,v.jsx)(r,{icon:g})}),(0,v.jsx)(h,{style:x,text:e.going(n)})]}),(0,v.jsxs)(`div`,{style:S,children:[(0,v.jsx)(`span`,{children:e.price}),(0,v.jsx)(h,{style:x,text:e.priceOf(n)})]})]})}function w(){let e=i(b),t=e.states,[r,a]=(0,_.useState)(0);return(0,v.jsxs)(`div`,{style:{...S,justifyContent:`space-between`,width:280},children:[(0,v.jsx)(h,{text:t[r%t.length]??``}),(0,v.jsx)(n,{tone:`secondary`,onClick:()=>a(r+1),children:e.next})]})}function T(){let e=i(b),t={bun:`bun add --dev typescript`,pnpm:`pnpm add --save-dev typescript`,npm:`npm install --save-dev typescript`},[n,r]=(0,_.useState)(`bun`);return(0,v.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,v.jsx)(m,{label:e.tool,options:[{value:`bun`,label:`Bun`},{value:`pnpm`,label:`pnpm`},{value:`npm`,label:`npm`}],value:n,onValueChange:r}),(0,v.jsx)(h,{render:(0,v.jsx)(`code`,{}),text:t[n]})]})}function E(){let e=i(b),t=[e.body,e.heading,e.numbered,e.quote],[r,a]=(0,_.useState)(0);return(0,v.jsx)(n,{tone:`ghost`,onClick:()=>a((r+1)%t.length),children:(0,v.jsx)(h,{text:t[r]??``,variants:t})})}function D(){let e=i(b),t=[e.body,e.heading,e.numbered,e.quote],[r,o]=(0,_.useState)(0);return(0,v.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`,width:`100%`},children:[(0,v.jsxs)(a,{by:`align`,children:[(0,v.jsx)(h,{text:t[r]??``,variants:t,align:`start`}),(0,v.jsx)(h,{text:t[r]??``,variants:t,align:`center`}),(0,v.jsx)(h,{text:t[r]??``,variants:t,align:`end`})]}),(0,v.jsx)(n,{tone:`ghost`,onClick:()=>o((r+1)%t.length),children:e.change})]})}function O(){let e=i(b),[t,a]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,v.jsx)(n,{tone:`primary`,leading:t?(0,v.jsx)(o,{size:16}):(0,v.jsx)(r,{icon:d}),onClick:()=>a(!t),children:(0,v.jsx)(h,{text:t?e.pause:e.resume,variants:[e.pause,e.resume],align:`center`})}),(0,v.jsx)(n,{tone:`ghost`,children:e.end})]})}function k(){let e=i(b);return(0,v.jsxs)(p,{children:[(0,v.jsx)(l,{id:`figures`,code:{ja:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { TextMorph } from "./ui/text-morph";
import { Icon } from "./ui/icon";

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-lead)",
  fontWeight: 700,
} as const;

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Figures() {
  const [count, setCount] = useState(12);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <div style={row}>
        <IconButton
          label="減らす"
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label="増やす"
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <TextMorph style={figure} text={\`\${count}人が参加\`} />
      </div>
      <div style={row}>
        <span>合計</span>
        <TextMorph
          style={figure}
          text={\`\${(count * 1280).toLocaleString("ja")}円\`}
        />
      </div>
    </div>
  );
}`,zh:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { TextMorph } from "./ui/text-morph";
import { Icon } from "./ui/icon";

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-lead)",
  fontWeight: 700,
} as const;

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Figures() {
  const [count, setCount] = useState(12);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <div style={row}>
        <IconButton
          label="减少"
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label="增加"
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <TextMorph style={figure} text={\`\${count} 人参加\`} />
      </div>
      <div style={row}>
        <span>合计</span>
        <TextMorph
          style={figure}
          text={\`\${(count * 68).toLocaleString("zh")} 元\`}
        />
      </div>
    </div>
  );
}`,en:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { TextMorph } from "./ui/text-morph";
import { Icon } from "./ui/icon";

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-lead)",
  fontWeight: 700,
} as const;

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Figures() {
  const [count, setCount] = useState(12);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <div style={row}>
        <IconButton
          label="Less"
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label="More"
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <TextMorph style={figure} text={\`\${count} attending\`} />
      </div>
      <div style={row}>
        <span>Total</span>
        <TextMorph
          style={figure}
          text={\`$\${(count * 24).toLocaleString("en")}\`}
        />
      </div>
    </div>
  );
}`,key:`text-morph.code.figures`},needs:{parts:[`button`,`icon`],packages:[]},title:e.figures,note:e.figuresNote,of:C}),(0,v.jsx)(l,{id:`words`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Words() {
  const replies = [
    "3月12日までに返信",
    "4月5日までに返信",
    "返信を受け取りました",
    "返信は不要です",
  ];
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <TextMorph text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        次へ
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Words() {
  const replies = [
    "请在 3 月 12 日前回复",
    "请在 4 月 5 日前回复",
    "已收到回复",
    "无需回复",
  ];
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <TextMorph text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        下一个
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Words() {
  const replies = [
    "Reply by March 12",
    "Reply by April 5",
    "Reply received",
    "No reply needed",
  ];
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <TextMorph text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        Next
      </Button>
    </div>
  );
}`,key:`text-morph.code.words`},needs:{parts:[`button`],packages:[]},title:e.words,note:e.wordsNote,of:w}),(0,v.jsx)(l,{id:`stable-width`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function StableWidth() {
  const views = ["本文", "見出し", "番号付きリスト", "引用"];
  const [view, setView] = useState(0);
  return (
    <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
      <TextMorph text={views[view] ?? ""} variants={views} />
    </Button>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function StableWidth() {
  const views = ["正文", "标题", "编号列表", "引用"];
  const [view, setView] = useState(0);
  return (
    <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
      <TextMorph text={views[view] ?? ""} variants={views} />
    </Button>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function StableWidth() {
  const views = ["Body", "Heading", "Numbered list", "Quote"];
  const [view, setView] = useState(0);
  return (
    <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
      <TextMorph text={views[view] ?? ""} variants={views} />
    </Button>
  );
}`,key:`text-morph.code.stable-width`},needs:{parts:[`button`],packages:[]},title:e.room,note:e.roomNote,of:E}),(0,v.jsx)(l,{id:`alignment`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function Alignment() {
  const views = ["本文", "見出し", "番号付きリスト", "引用"];
  const [view, setView] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <TextMorph text={views[view] ?? ""} variants={views} align="start" />
        <TextMorph text={views[view] ?? ""} variants={views} align="center" />
        <TextMorph text={views[view] ?? ""} variants={views} align="end" />
      </div>
      <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
        切り替える
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function Alignment() {
  const views = ["正文", "标题", "编号列表", "引用"];
  const [view, setView] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <TextMorph text={views[view] ?? ""} variants={views} align="start" />
        <TextMorph text={views[view] ?? ""} variants={views} align="center" />
        <TextMorph text={views[view] ?? ""} variants={views} align="end" />
      </div>
      <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
        切换
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function Alignment() {
  const views = ["Body", "Heading", "Numbered list", "Quote"];
  const [view, setView] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <TextMorph text={views[view] ?? ""} variants={views} align="start" />
        <TextMorph text={views[view] ?? ""} variants={views} align="center" />
        <TextMorph text={views[view] ?? ""} variants={views} align="end" />
      </div>
      <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
        Change
      </Button>
    </div>
  );
}`,key:`text-morph.code.alignment`},needs:{parts:[`button`],packages:[]},title:e.align,of:D}),(0,v.jsx)(l,{id:`command`,code:{ja:`import { useState } from "react";
import { TextMorph } from "./ui/text-morph";
import { SegmentedControl } from "./ui/segmented-control";

export function Command() {
  const commands = {
    bun: "bun add --dev typescript",
    pnpm: "pnpm add --save-dev typescript",
    npm: "npm install --save-dev typescript",
  };
  const [tool, setTool] = useState<keyof typeof commands>("bun");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <SegmentedControl
        label="ツール"
        options={[
          { value: "bun", label: "Bun" },
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
        ]}
        value={tool}
        onValueChange={setTool}
      />
      <TextMorph render={<code />} text={commands[tool]} />
    </div>
  );
}`,zh:`import { useState } from "react";
import { TextMorph } from "./ui/text-morph";
import { SegmentedControl } from "./ui/segmented-control";

export function Command() {
  const commands = {
    bun: "bun add --dev typescript",
    pnpm: "pnpm add --save-dev typescript",
    npm: "npm install --save-dev typescript",
  };
  const [tool, setTool] = useState<keyof typeof commands>("bun");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <SegmentedControl
        label="工具"
        options={[
          { value: "bun", label: "Bun" },
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
        ]}
        value={tool}
        onValueChange={setTool}
      />
      <TextMorph render={<code />} text={commands[tool]} />
    </div>
  );
}`,en:`import { useState } from "react";
import { TextMorph } from "./ui/text-morph";
import { SegmentedControl } from "./ui/segmented-control";

export function Command() {
  const commands = {
    bun: "bun add --dev typescript",
    pnpm: "pnpm add --save-dev typescript",
    npm: "npm install --save-dev typescript",
  };
  const [tool, setTool] = useState<keyof typeof commands>("bun");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <SegmentedControl
        label="Tool"
        options={[
          { value: "bun", label: "Bun" },
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
        ]}
        value={tool}
        onValueChange={setTool}
      />
      <TextMorph render={<code />} text={commands[tool]} />
    </div>
  );
}`,key:`text-morph.code.command`},needs:{parts:[`segmented-control`],packages:[]},title:e.line,note:e.lineNote,of:T}),(0,v.jsx)(l,{id:`recording`,code:{ja:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";
import { Icon, PauseGlyph } from "./ui/icon";

export function Recording() {
  const [running, setRunning] = useState(false);
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Button
        tone="primary"
        leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
        onClick={() => setRunning(!running)}
      >
        <TextMorph
          text={running ? "一時停止" : "録音を再開"}
          variants={["一時停止", "録音を再開"]}
          align="center"
        />
      </Button>
      <Button tone="ghost">会議を終了</Button>
    </div>
  );
}`,zh:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";
import { Icon, PauseGlyph } from "./ui/icon";

export function Recording() {
  const [running, setRunning] = useState(false);
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Button
        tone="primary"
        leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
        onClick={() => setRunning(!running)}
      >
        <TextMorph
          text={running ? "暂停" : "继续录音"}
          variants={["暂停", "继续录音"]}
          align="center"
        />
      </Button>
      <Button tone="ghost">结束会议</Button>
    </div>
  );
}`,en:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";
import { Icon, PauseGlyph } from "./ui/icon";

export function Recording() {
  const [running, setRunning] = useState(false);
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Button
        tone="primary"
        leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
        onClick={() => setRunning(!running)}
      >
        <TextMorph
          text={running ? "Pause" : "Resume recording"}
          variants={["Pause", "Resume recording"]}
          align="center"
        />
      </Button>
      <Button tone="ghost">End meeting</Button>
    </div>
  );
}`,key:`text-morph.code.recording`},needs:{parts:[`button`,`icon`],packages:[]},title:e.recording,note:e.recordingNote,of:O})]})}export{k as default,y as meta,b as texts};