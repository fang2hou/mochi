var e={texts:{basic:`기본`,centered:`단독으로 가운데 배치`,centeredNote:`단독으로 쓸 때 centered를 지정하면 중지 버튼이 있든 없든 가운데에 맞춰집니다.`,scene:`소리 내어 읽기`,sceneNote:`중지 버튼이 생길 때 옆 아이콘이 밀리지 않도록 ReadAloud는 MessageActions의 맨 끝에 두세요. 이 데모는 실제 소리를 재생하지 않고 6초 뒤에 완료됩니다.`,answer:`금요일 오후 3시부터 대회의실이 비어 있어요. 참석 인원을 알려 주시면 바로 예약해 드릴게요.`,states:`상태`,disabled:`비활성화`},code:{basic:`import { useState } from "react";
import { Message, MessageActions, MessageContent } from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        금요일 오후 3시부터 대회의실이 비어 있어요. 참석 인원을 알려 주시면 바로
        예약해 드릴게요.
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
        금요일 오후 3시부터 대회의실이 비어 있어요. 참석 인원을 알려 주시면 바로
        예약해 드릴게요.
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
        금요일 오후 3시부터 대회의실이 비어 있어요. 참석 인원을 알려 주시면 바로
        예약해 드릴게요.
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