import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Al as t,Au as n,Id as r,Ji as i,Ul as a,b as o,cd as s,jl as c,ku as l,qi as u,to as d,x as f,y as p,zr as m}from"./index-BQNLF7kw.js";import{t as h}from"./elapsed-time-DjVyMKKI.js";var g=e(r(),1),_=n(),v={title:{ja:`経過時間`,zh:`已用时间`,en:`Elapsed time`},group:`time`},y=i({ja:{basic:`基本`,basicNote:`秒が進んでも表示幅は変わりません。`,hours:`1時間以上`,stopped:`終了時刻の指定`,stoppedNote:`until を渡すと、その時刻で止まります。`,minutes:`分単位の表示`,minutesNote:`unit="minutes" を指定すると分単位の整数で表示され、1分ごとに更新されます。`,languages:`多言語表示`,scene:`録音タイマー`,sceneNote:``,paused:`停止中`,recording:`録音中`,resume:`再開`,pause:`一時停止`},zh:{basic:`已用时间`,basicNote:`使用等宽数字，读数跳动时整体宽度不变。`,hours:`超过一小时`,stopped:`已停止`,stoppedNote:`传入 until 后，计时会定格在结束时刻。`,minutes:`按分钟显示`,minutesNote:`设置 unit="minutes" 后仅显示整分钟数，并随每分钟推进更新。`,languages:`其他语言`,scene:`录音时长`,sceneNote:``,paused:`已暂停`,recording:`录音中`,resume:`继续`,pause:`暂停`},en:{basic:`Basic`,basicNote:`Uses tabular numerals so the width stays steady as seconds tick.`,hours:`Over an hour`,stopped:`Stopped`,stoppedNote:`Pass until to stop the timer at an end timestamp.`,minutes:`Elapsed minutes`,minutesNote:`Pass unit="minutes" to display whole minutes and update once per minute.`,languages:`Other languages`,scene:`Recording timer`,sceneNote:``,paused:`Paused`,recording:`Recording`,resume:`Resume`,pause:`Pause`}},`elapsed-time.texts`);function b(){let[e]=(0,g.useState)(Date.now);return(0,_.jsx)(h,{since:e})}function x(){let[e]=(0,g.useState)(()=>Date.now()-45e5);return(0,_.jsx)(h,{since:e})}function S(){let[e]=(0,g.useState)(()=>Date.now()-154e3),[t]=(0,g.useState)(Date.now);return(0,_.jsx)(h,{since:e,until:t})}function C(){let[e]=(0,g.useState)(()=>Date.now()-42e4);return(0,_.jsx)(h,{since:e,unit:`minutes`})}function w(){let[e]=(0,g.useState)(()=>Date.now()-252e4);return(0,_.jsxs)(f,{by:`language`,children:[(0,_.jsx)(d,{language:`ja`,children:(0,_.jsx)(`span`,{lang:`ja`,children:(0,_.jsx)(h,{since:e,unit:`minutes`})})}),(0,_.jsx)(d,{language:`zh`,children:(0,_.jsx)(`span`,{lang:`zh`,children:(0,_.jsx)(h,{since:e,unit:`minutes`})})}),(0,_.jsx)(d,{language:`ko`,children:(0,_.jsx)(`span`,{lang:`ko`,children:(0,_.jsx)(h,{since:e,unit:`minutes`})})}),(0,_.jsx)(d,{language:`en`,children:(0,_.jsx)(`span`,{lang:`en`,children:(0,_.jsx)(h,{since:e,unit:`minutes`})})})]})}function T(){let e=u(y),[n,r]=(0,g.useState)(()=>Date.now()-108e4),[i,o]=(0,g.useState)(),d=i!==void 0;return(0,_.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-5)`},children:[(0,_.jsxs)(l,{tone:d?`neutral`:`danger`,size:`row`,children:[(0,_.jsx)(m,{text:d?e.paused:e.recording,variants:[e.paused,e.recording]}),` `,(0,_.jsx)(h,{since:n,until:i})]}),(0,_.jsx)(a,{tone:`ghost`,size:`small`,leading:d?(0,_.jsx)(t,{icon:s}):(0,_.jsx)(c,{size:16}),onClick:()=>{i===void 0?o(Date.now()):(r(n+Date.now()-i),o(void 0))},children:(0,_.jsx)(m,{text:d?e.resume:e.pause,variants:[e.resume,e.pause],align:`center`})})]})}function E(){let e=u(y);return(0,_.jsxs)(o,{children:[(0,_.jsx)(p,{id:`basic`,code:{ja:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Basic() {
  const [since] = useState(Date.now);
  return <ElapsedTime since={since} />;
}`,zh:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Basic() {
  const [since] = useState(Date.now);
  return <ElapsedTime since={since} />;
}`,en:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Basic() {
  const [since] = useState(Date.now);
  return <ElapsedTime since={since} />;
}`,key:`elapsed-time.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:b}),(0,_.jsx)(p,{id:`hours`,code:{ja:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Hours() {
  const [since] = useState(() => Date.now() - 75 * 60_000);
  return <ElapsedTime since={since} />;
}`,zh:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Hours() {
  const [since] = useState(() => Date.now() - 75 * 60_000);
  return <ElapsedTime since={since} />;
}`,en:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Hours() {
  const [since] = useState(() => Date.now() - 75 * 60_000);
  return <ElapsedTime since={since} />;
}`,key:`elapsed-time.code.hours`},needs:{parts:[],packages:[]},title:e.hours,of:x}),(0,_.jsx)(p,{id:`stopped`,code:{ja:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Stopped() {
  const [since] = useState(() => Date.now() - 154_000);
  const [until] = useState(Date.now);
  return <ElapsedTime since={since} until={until} />;
}`,zh:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Stopped() {
  const [since] = useState(() => Date.now() - 154_000);
  const [until] = useState(Date.now);
  return <ElapsedTime since={since} until={until} />;
}`,en:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Stopped() {
  const [since] = useState(() => Date.now() - 154_000);
  const [until] = useState(Date.now);
  return <ElapsedTime since={since} until={until} />;
}`,key:`elapsed-time.code.stopped`},needs:{parts:[],packages:[]},title:e.stopped,note:e.stoppedNote,of:S}),(0,_.jsx)(p,{id:`minutes`,code:{ja:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Minutes() {
  const [since] = useState(() => Date.now() - 7 * 60_000);
  return <ElapsedTime since={since} unit="minutes" />;
}`,zh:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Minutes() {
  const [since] = useState(() => Date.now() - 7 * 60_000);
  return <ElapsedTime since={since} unit="minutes" />;
}`,en:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";

export function Minutes() {
  const [since] = useState(() => Date.now() - 7 * 60_000);
  return <ElapsedTime since={since} unit="minutes" />;
}`,key:`elapsed-time.code.minutes`},needs:{parts:[],packages:[]},title:e.minutes,note:e.minutesNote,of:C}),(0,_.jsx)(p,{id:`other-languages`,code:{ja:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";
import { UiTextProvider } from "./ui/ui-text";

export function OtherLanguages() {
  const [since] = useState(() => Date.now() - 42 * 60_000);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
    </div>
  );
}`,zh:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";
import { UiTextProvider } from "./ui/ui-text";

export function OtherLanguages() {
  const [since] = useState(() => Date.now() - 42 * 60_000);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
    </div>
  );
}`,en:`import { useState } from "react";
import { ElapsedTime } from "./ui/elapsed-time";
import { UiTextProvider } from "./ui/ui-text";

export function OtherLanguages() {
  const [since] = useState(() => Date.now() - 42 * 60_000);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <UiTextProvider language="ja">
        <span lang="ja">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="zh">
        <span lang="zh">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="ko">
        <span lang="ko">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
      <UiTextProvider language="en">
        <span lang="en">
          <ElapsedTime since={since} unit="minutes" />
        </span>
      </UiTextProvider>
    </div>
  );
}`,key:`elapsed-time.code.other-languages`},needs:{parts:[],packages:[]},title:e.languages,of:w}),(0,_.jsx)(p,{id:`recording`,code:{ja:`import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ElapsedTime } from "./ui/elapsed-time";
import { Icon, PauseGlyph } from "./ui/icon";
import { TextMorph } from "./ui/text-morph";

export function Recording() {
  const [since, setSince] = useState(() => Date.now() - 18 * 60_000);
  const [pausedAt, setPausedAt] = useState<number>();
  const paused = pausedAt !== undefined;
  const toggle = () => {
    if (pausedAt === undefined) {
      setPausedAt(Date.now());
      return;
    }
    setSince(since + Date.now() - pausedAt);
    setPausedAt(undefined);
  };
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-5)" }}
    >
      <Badge tone={paused ? "neutral" : "danger"} size="row">
        <TextMorph
          text={paused ? "停止中" : "録音中"}
          variants={["停止中", "録音中"]}
        />{" "}
        <ElapsedTime since={since} until={pausedAt} />
      </Badge>
      <Button
        tone="ghost"
        size="small"
        leading={paused ? <Icon icon={Play} /> : <PauseGlyph size={16} />}
        onClick={toggle}
      >
        <TextMorph
          text={paused ? "再開" : "一時停止"}
          variants={["再開", "一時停止"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,zh:`import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ElapsedTime } from "./ui/elapsed-time";
import { Icon, PauseGlyph } from "./ui/icon";
import { TextMorph } from "./ui/text-morph";

export function Recording() {
  const [since, setSince] = useState(() => Date.now() - 18 * 60_000);
  const [pausedAt, setPausedAt] = useState<number>();
  const paused = pausedAt !== undefined;
  const toggle = () => {
    if (pausedAt === undefined) {
      setPausedAt(Date.now());
      return;
    }
    setSince(since + Date.now() - pausedAt);
    setPausedAt(undefined);
  };
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-5)" }}
    >
      <Badge tone={paused ? "neutral" : "danger"} size="row">
        <TextMorph
          text={paused ? "已暂停" : "录音中"}
          variants={["已暂停", "录音中"]}
        />{" "}
        <ElapsedTime since={since} until={pausedAt} />
      </Badge>
      <Button
        tone="ghost"
        size="small"
        leading={paused ? <Icon icon={Play} /> : <PauseGlyph size={16} />}
        onClick={toggle}
      >
        <TextMorph
          text={paused ? "继续" : "暂停"}
          variants={["继续", "暂停"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,en:`import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ElapsedTime } from "./ui/elapsed-time";
import { Icon, PauseGlyph } from "./ui/icon";
import { TextMorph } from "./ui/text-morph";

export function Recording() {
  const [since, setSince] = useState(() => Date.now() - 18 * 60_000);
  const [pausedAt, setPausedAt] = useState<number>();
  const paused = pausedAt !== undefined;
  const toggle = () => {
    if (pausedAt === undefined) {
      setPausedAt(Date.now());
      return;
    }
    setSince(since + Date.now() - pausedAt);
    setPausedAt(undefined);
  };
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-5)" }}
    >
      <Badge tone={paused ? "neutral" : "danger"} size="row">
        <TextMorph
          text={paused ? "Paused" : "Recording"}
          variants={["Paused", "Recording"]}
        />{" "}
        <ElapsedTime since={since} until={pausedAt} />
      </Badge>
      <Button
        tone="ghost"
        size="small"
        leading={paused ? <Icon icon={Play} /> : <PauseGlyph size={16} />}
        onClick={toggle}
      >
        <TextMorph
          text={paused ? "Resume" : "Pause"}
          variants={["Resume", "Pause"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,key:`elapsed-time.code.recording`},needs:{parts:[`badge`,`button`,`icon`,`text-morph`],packages:[]},title:e.scene,note:e.sceneNote,of:T})]})}export{E as default,v as meta,y as texts};