var e={texts:{basic:`基本用法`,asking:`請求麥克風權限`,listening:`收音中`,refused:`權限遭拒`,silent:`未偵測到語音`,broken:`收音中斷`,sample:`幫我預約明天的會議室。`,scene:`即時語音輸入`,sceneNote:`尚未定稿的字詞會以較淡的顏色顯示，定稿後仍可在送出前修改。此示範不會實際錄音。`,pieces:[[`幫我看看`],[`會議室`,`會意室`],[`星期五`],[`下午`],[`有沒有空。`]],states:`各種狀態`,statesNote:`若聽寫中途斷線，已辨識出的文字仍會保留在輸入框內。`,heard:`收音中斷但保留文字`},code:{basic:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Dictation, DictationButton } from "./ui/dictation";

export function Basic() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      voice={<DictationButton onClick={() => setOpen(true)} />}
      row={
        open && (
          <Dictation
            phase="listening"
            level={0.5}
            onCancel={() => setOpen(false)}
            onRetry={() => setOpen(true)}
            onAccept={() => {
              setText(text + "幫我預約明天的會議室。");
              setOpen(false);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,asking:`import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Asking() {
  return (
    <div style={room}>
      <Dictation
        phase="asking"
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,listening:`import { useState } from "react";
import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Listening() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div style={room}>
      <Dictation
        phase="listening"
        since={since}
        level={0.5}
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,refused:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Refused() {
  const [phase, setPhase] = useState<DictationPhase>("refused");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("refused")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,silent:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Silent() {
  const [phase, setPhase] = useState<DictationPhase>("silent");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("silent")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,broken:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Broken() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,"broken-with-words":`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function BrokenWithWords() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        hasText
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,speaking:`import { useEffect, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

function heardAfter(
  pieces: readonly (readonly string[])[],
  count: number,
): { readonly text: string; readonly rest: string } {
  const words = pieces.map(([word = ""]) => word);
  if (count > pieces.length) return { text: words.join(""), rest: "" };
  const settled = Math.max(0, count - 2);
  const [word = "", guess = word] = pieces[count - 1] ?? [];
  return {
    text: words.slice(0, settled).join(""),
    rest: words.slice(settled, Math.max(0, count - 1)).join("") + guess,
  };
}

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= 5;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? 900 : 520,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(
    [["幫我看看"], ["會議室", "會意室"], ["星期五"], ["下午"], ["有沒有空。"]],
    count,
  );
  return (
    <Composer
      value={phase === undefined ? text : text + heard.text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={heard.rest}
      voice={<DictationButton onClick={start} />}
      row={
        phase !== undefined && (
          <Dictation
            phase={phase}
            since={since}
            level={() => (speaks && count > 0 ? murmur() : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`}};export{e as default};