import{Al as e,Au as t,E as n,Gu as r,Hu as i,Ji as a,Ku as o,Pd as s,T as c,Ul as l,Uu as u,Wu as d,b as f,qi as p,v as m,x as h,y as g}from"./index-CdqvBSHy.js";var _={name:`bot`,size:24,node:[[`path`,{d:`M12 8V4H8`,key:`hb8ula`}],[`rect`,{width:`16`,height:`12`,x:`4`,y:`8`,rx:`2`,key:`enze0r`}],[`path`,{d:`M2 14h2`,key:`vft8re`}],[`path`,{d:`M20 14h2`,key:`4cs60a`}],[`path`,{d:`M15 13v2`,key:`1xurst`}],[`path`,{d:`M9 13v2`,key:`rq6x2g`}]]};_.node;var v=s(_),y={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]};y.node;var b=s(y),x=t(),S={title:{ja:`エージェントアイコン`,zh:`Agent 图标`,en:`Agent icons`},group:`agents`},C=a({ja:{basic:`基本`,agent:`エージェント`,subAgent:`サブエージェント`,thinking:`思考`,voice:`音声`,sizes:`サイズ`,other:`ロゴのないエージェント`,otherNote:`製品ロゴが並ぶ一覧で、ロゴのないエージェントに AgentFilledIcon を使います。`,scene:`依頼方法の選択`,write:`文章を整える`,split:`手分けして調べる`,think:`じっくり考える`,talk:`声で話す`,advice:`良い例と避けたい例`,adviceDo:`AI が生成した内容には、常に同じエージェントアイコンを使います。`,adviceDont:`キラキラやロボットのアイコンを場所ごとに混在させないでください。`},zh:{basic:`基本用法`,agent:`Agent`,subAgent:`子 Agent`,thinking:`思考`,voice:`语音`,sizes:`尺寸`,other:`其他 Agent`,otherNote:`与其他品牌图标并排展示时，用 AgentFilledIcon 代表没有专属标志的 Agent。`,scene:`切换处理方式`,write:`润色`,split:`分头调研`,think:`深入思考`,talk:`语音对话`,advice:`使用建议`,adviceDo:`表示 AI 功能或 AI 生成的内容时，统一使用 Agent 图标。`,adviceDont:`不要混用星星、大脑或机器人图标来表示 AI。`},en:{basic:`Basic`,agent:`Agent`,subAgent:`Subagent`,thinking:`Thinking`,voice:`Voice`,sizes:`Sizes`,other:`Unbranded agent`,otherNote:`Use for an agent without its own logo alongside product logos.`,scene:`Agent modes`,write:`Polish`,split:`Delegate`,think:`Reason`,talk:`Talk`,advice:`Guidelines`,adviceDo:`Use the same agent icon everywhere for AI-generated content.`,adviceDont:`Don’t mix sparkles, robots, and brain icons across different AI features.`}},`agent-icons.texts`);function w(){let t=p(C),n={display:`flex`,alignItems:`center`,gap:`var(--space-5)`};return(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`},children:[(0,x.jsxs)(`div`,{style:n,children:[(0,x.jsx)(e,{icon:u,size:20}),(0,x.jsx)(`span`,{children:t.agent})]}),(0,x.jsxs)(`div`,{style:n,children:[(0,x.jsx)(e,{icon:d,size:20}),(0,x.jsx)(`span`,{children:t.subAgent})]}),(0,x.jsxs)(`div`,{style:n,children:[(0,x.jsx)(e,{icon:r,size:20}),(0,x.jsx)(`span`,{children:t.thinking})]}),(0,x.jsxs)(`div`,{style:n,children:[(0,x.jsx)(e,{icon:o,size:20}),(0,x.jsx)(`span`,{children:t.voice})]})]})}function T(){return(0,x.jsxs)(h,{by:`size`,children:[(0,x.jsx)(e,{icon:u,size:12}),(0,x.jsx)(e,{icon:u,size:14}),(0,x.jsx)(e,{icon:u,size:16}),(0,x.jsx)(e,{icon:u,size:20}),(0,x.jsx)(e,{icon:u,size:24})]})}function E(){return(0,x.jsx)(e,{icon:i,size:20})}function D(){let t=p(C);return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--group-gap)`},children:[(0,x.jsx)(l,{tone:`ai`,leading:(0,x.jsx)(e,{icon:u}),children:t.write}),(0,x.jsx)(l,{tone:`ghost`,leading:(0,x.jsx)(e,{icon:d}),children:t.split}),(0,x.jsx)(l,{tone:`ghost`,leading:(0,x.jsx)(e,{icon:r}),children:t.think}),(0,x.jsx)(l,{tone:`ghost`,leading:(0,x.jsx)(e,{icon:o}),children:t.talk})]})}var O={display:`flex`,gap:`var(--group-gap)`};function k(){let t=p(C);return(0,x.jsxs)(f,{children:[(0,x.jsx)(g,{id:`basic`,code:{ja:`import {
  AgentIcon,
  SubagentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Basic() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-5)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <Icon icon={AgentIcon} size={20} />
        <span>エージェント</span>
      </div>
      <div style={row}>
        <Icon icon={SubagentIcon} size={20} />
        <span>サブエージェント</span>
      </div>
      <div style={row}>
        <Icon icon={ThinkingIcon} size={20} />
        <span>思考</span>
      </div>
      <div style={row}>
        <Icon icon={VoiceIcon} size={20} />
        <span>音声</span>
      </div>
    </div>
  );
}`,zh:`import {
  AgentIcon,
  SubagentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Basic() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-5)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <Icon icon={AgentIcon} size={20} />
        <span>Agent</span>
      </div>
      <div style={row}>
        <Icon icon={SubagentIcon} size={20} />
        <span>子 Agent</span>
      </div>
      <div style={row}>
        <Icon icon={ThinkingIcon} size={20} />
        <span>思考</span>
      </div>
      <div style={row}>
        <Icon icon={VoiceIcon} size={20} />
        <span>语音</span>
      </div>
    </div>
  );
}`,en:`import {
  AgentIcon,
  SubagentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Basic() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-5)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <Icon icon={AgentIcon} size={20} />
        <span>Agent</span>
      </div>
      <div style={row}>
        <Icon icon={SubagentIcon} size={20} />
        <span>Subagent</span>
      </div>
      <div style={row}>
        <Icon icon={ThinkingIcon} size={20} />
        <span>Thinking</span>
      </div>
      <div style={row}>
        <Icon icon={VoiceIcon} size={20} />
        <span>Voice</span>
      </div>
    </div>
  );
}`,key:`agent-icons.code.basic`},needs:{parts:[`icon`],packages:[]},title:t.basic,of:w}),(0,x.jsx)(g,{id:`sizes`,code:{ja:`import { AgentIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={AgentIcon} size={12} />
      <Icon icon={AgentIcon} size={14} />
      <Icon icon={AgentIcon} size={16} />
      <Icon icon={AgentIcon} size={20} />
      <Icon icon={AgentIcon} size={24} />
    </div>
  );
}`,zh:`import { AgentIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={AgentIcon} size={12} />
      <Icon icon={AgentIcon} size={14} />
      <Icon icon={AgentIcon} size={16} />
      <Icon icon={AgentIcon} size={20} />
      <Icon icon={AgentIcon} size={24} />
    </div>
  );
}`,en:`import { AgentIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={AgentIcon} size={12} />
      <Icon icon={AgentIcon} size={14} />
      <Icon icon={AgentIcon} size={16} />
      <Icon icon={AgentIcon} size={20} />
      <Icon icon={AgentIcon} size={24} />
    </div>
  );
}`,key:`agent-icons.code.sizes`},needs:{parts:[`icon`],packages:[]},title:t.sizes,of:T}),(0,x.jsx)(g,{id:`other-agent`,code:{ja:`import { AgentFilledIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function OtherAgent() {
  return <Icon icon={AgentFilledIcon} size={20} />;
}`,zh:`import { AgentFilledIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function OtherAgent() {
  return <Icon icon={AgentFilledIcon} size={20} />;
}`,en:`import { AgentFilledIcon } from "./ui/agent-icons";
import { Icon } from "./ui/icon";

export function OtherAgent() {
  return <Icon icon={AgentFilledIcon} size={20} />;
}`,key:`agent-icons.code.other-agent`},needs:{parts:[`icon`],packages:[]},title:t.other,note:t.otherNote,of:E}),(0,x.jsx)(g,{id:`ways-to-ask`,code:{ja:`import {
  AgentIcon,
  SubagentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function WaysToAsk() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--group-gap)",
      }}
    >
      <Button tone="ai" leading={<Icon icon={AgentIcon} />}>
        文章を整える
      </Button>
      <Button tone="ghost" leading={<Icon icon={SubagentIcon} />}>
        手分けして調べる
      </Button>
      <Button tone="ghost" leading={<Icon icon={ThinkingIcon} />}>
        じっくり考える
      </Button>
      <Button tone="ghost" leading={<Icon icon={VoiceIcon} />}>
        声で話す
      </Button>
    </div>
  );
}`,zh:`import {
  AgentIcon,
  SubagentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function WaysToAsk() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--group-gap)",
      }}
    >
      <Button tone="ai" leading={<Icon icon={AgentIcon} />}>
        润色
      </Button>
      <Button tone="ghost" leading={<Icon icon={SubagentIcon} />}>
        分头调研
      </Button>
      <Button tone="ghost" leading={<Icon icon={ThinkingIcon} />}>
        深入思考
      </Button>
      <Button tone="ghost" leading={<Icon icon={VoiceIcon} />}>
        语音对话
      </Button>
    </div>
  );
}`,en:`import {
  AgentIcon,
  SubagentIcon,
  ThinkingIcon,
  VoiceIcon,
} from "./ui/agent-icons";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function WaysToAsk() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--group-gap)",
      }}
    >
      <Button tone="ai" leading={<Icon icon={AgentIcon} />}>
        Polish
      </Button>
      <Button tone="ghost" leading={<Icon icon={SubagentIcon} />}>
        Delegate
      </Button>
      <Button tone="ghost" leading={<Icon icon={ThinkingIcon} />}>
        Reason
      </Button>
      <Button tone="ghost" leading={<Icon icon={VoiceIcon} />}>
        Talk
      </Button>
    </div>
  );
}`,key:`agent-icons.code.ways-to-ask`},needs:{parts:[`button`,`icon`],packages:[]},title:t.scene,of:D}),(0,x.jsxs)(m,{title:t.advice,children:[(0,x.jsx)(c,{note:t.adviceDo,children:(0,x.jsxs)(`div`,{style:O,children:[(0,x.jsx)(l,{tone:`ai`,leading:(0,x.jsx)(e,{icon:u}),children:t.write}),(0,x.jsx)(l,{tone:`ghost`,leading:(0,x.jsx)(e,{icon:u}),children:t.agent})]})}),(0,x.jsx)(n,{note:t.adviceDont,children:(0,x.jsxs)(`div`,{style:O,children:[(0,x.jsx)(l,{tone:`ai`,leading:(0,x.jsx)(e,{icon:b}),children:t.write}),(0,x.jsx)(l,{tone:`ghost`,leading:(0,x.jsx)(e,{icon:v}),children:t.agent})]})})]})]})}export{k as default,S as meta,C as texts};