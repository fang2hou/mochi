var e={texts:{basic:`基本用法`,centered:`單獨置中`,centeredNote:`單獨使用時請加上 centered，無論停止按鈕是否出現，都會保持置中。`,scene:`朗讀回覆`,sceneNote:`請將 ReadAloud 放在 MessageActions 的最後一個位置，避免出現停止按鈕時推擠旁邊的圖示。此示範不會播放聲音，6 秒後自動結束。`,answer:`會議室星期五 15:00 後都有空。如果需要幫你預約，請告訴我出席人數。`,states:`各種狀態`,disabled:`停用狀態`},code:{basic:`import { useState } from "react";
import { Message, MessageActions, MessageContent } from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        會議室星期五 15:00 後都有空。如果需要幫你預約，請告訴我出席人數。
      </MessageContent>
      <MessageActions>
        <ReadAloud state={state} onStateChange={setState} />
      </MessageActions>
    </Message>
  );
}`,centered:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Centered() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} centered />;
}`,states:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ReadAloud state={first} onStateChange={setFirst} centered />
      <ReadAloud state={second} onStateChange={setSecond} centered />
      <ReadAloud state={third} onStateChange={setThird} centered />
    </div>
  );
}`,disabled:`import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ReadAloud } from "./ui/read-aloud";

export function Disabled() {
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        會議室星期五 15:00 後都有空。如果需要幫你預約，請告訴我出席人數。
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud state="stopped" onStateChange={() => undefined} disabled />
      </MessageActions>
    </Message>
  );
}`,answer:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    // There is no sound here: a reading takes six seconds.
    const timer = window.setTimeout(() => {
      if (read < 59) setRead(read + 1);
      else {
        setState("stopped");
        setRead(0);
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>
        會議室星期五 15:00 後都有空。如果需要幫你預約，請告訴我出席人數。
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud
          state={state}
          onStateChange={(next) => {
            setState(next);
            if (next === "stopped") setRead(0);
          }}
        />
      </MessageActions>
    </Message>
  );
}`}};export{e as default};