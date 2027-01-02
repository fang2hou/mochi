var e={texts:{basic:`완료됨`,basicNote:`추론이 끝나면 한 줄로 접히며 클릭해서 전체 내용을 펼쳐 볼 수 있습니다.`,nothing:`출력 대기 중`,thinking:`진행 중`,scene:`스트리밍`,sceneNote:`스트리밍 중에는 블록이 열린 채로 새 줄을 따라 자동 스크롤됩니다.`,again:`다시 재생`,begun:`다음 주 화요일이나 수요일 오후에 8명이 들어갈 수 있는 회의실을 찾아보자.

화요일 일정부터 보면 대회의실은 오후 3시까지 영업 교육이 잡혀 있다. 다른 회의실은 비어 있지만 6인실이라 좁다.`,thought:`다음 주 화요일이나 수요일 오후에 8명이 들어갈 수 있는 회의실을 찾아보자.

화요일 일정부터 보면 대회의실은 오후 3시까지 영업 교육이 잡혀 있다. 다른 회의실은 비어 있지만 6인실이라 좁다.

수요일은 대회의실이 오후 1시부터 5시까지 비어 있다. 참석자 캘린더를 확인해 보니 박지훈 님이 오후 2시까지 외부 미팅이다.

수요일 오후 2시 30분에 시작하면 지훈 님도 복귀할 여유가 30분 생기고 다른 참석자 일정과도 겹치지 않는다.

수요일 오후 2시 30분을 우선 제안하고 예비 시간으로 목요일 오전을 함께 안내하자.`},code:{basic:`import { Reasoning } from "./ui/reasoning";

export function Basic() {
  return (
    <Reasoning durationMs={11_800} style={{ width: 560 }}>
      {
        "다음 주 화요일이나 수요일 오후에 8명이 들어갈 수 있는 회의실을 찾아보자.\\n\\n화요일 일정부터 보면 대회의실은 오후 3시까지 영업 교육이 잡혀 있다. 다른 회의실은 비어 있지만 6인실이라 좁다.\\n\\n수요일은 대회의실이 오후 1시부터 5시까지 비어 있다. 참석자 캘린더를 확인해 보니 박지훈 님이 오후 2시까지 외부 미팅이다.\\n\\n수요일 오후 2시 30분에 시작하면 지훈 님도 복귀할 여유가 30분 생기고 다른 참석자 일정과도 겹치지 않는다.\\n\\n수요일 오후 2시 30분을 우선 제안하고 예비 시간으로 목요일 오전을 함께 안내하자."
      }
    </Reasoning>
  );
}`,nothing:`import { Reasoning } from "./ui/reasoning";

export function Nothing() {
  return <Reasoning thinking />;
}`,thinking:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

export function Thinking() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <Reasoning thinking since={since} style={{ width: 560 }}>
      {
        "다음 주 화요일이나 수요일 오후에 8명이 들어갈 수 있는 회의실을 찾아보자.\\n\\n화요일 일정부터 보면 대회의실은 오후 3시까지 영업 교육이 잡혀 있다. 다른 회의실은 비어 있지만 6인실이라 좁다."
      }
    </Reasoning>
  );
}`,"as-it-comes":`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Reasoning } from "./ui/reasoning";

function Stream({ text }: { readonly text: string }) {
  const [length, setLength] = useState(0);
  const [since] = useState(Date.now);
  const thinking = length < text.length;
  useEffect(() => {
    if (!thinking) return undefined;
    const timer = window.setTimeout(() => setLength(length + 4), 60);
    return () => window.clearTimeout(timer);
  }, [length, thinking]);
  return (
    <Reasoning
      thinking={thinking}
      since={since}
      durationMs={thinking ? undefined : text.length * 15}
    >
      {text.slice(0, length)}
    </Reasoning>
  );
}

export function AsItComes() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        다시 재생
      </Button>
      <div key={round} style={{ justifySelf: "stretch" }}>
        <Stream
          text={
            "다음 주 화요일이나 수요일 오후에 8명이 들어갈 수 있는 회의실을 찾아보자.\\n\\n화요일 일정부터 보면 대회의실은 오후 3시까지 영업 교육이 잡혀 있다. 다른 회의실은 비어 있지만 6인실이라 좁다.\\n\\n수요일은 대회의실이 오후 1시부터 5시까지 비어 있다. 참석자 캘린더를 확인해 보니 박지훈 님이 오후 2시까지 외부 미팅이다.\\n\\n수요일 오후 2시 30분에 시작하면 지훈 님도 복귀할 여유가 30분 생기고 다른 참석자 일정과도 겹치지 않는다.\\n\\n수요일 오후 2시 30분을 우선 제안하고 예비 시간으로 목요일 오전을 함께 안내하자."
          }
        />
      </div>
    </div>
  );
}`}};export{e as default};