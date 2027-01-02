var e={texts:{basic:`기본`,basicNote:`대기 중인 메시지는 내용을 고치거나 지울 수 있고 즉시 보낼 수도 있습니다.`,scene:`메시지 입력창과 연동`,sceneNote:`Composer에 onQueue를 전달하면 에이전트가 응답하는 동안 보낸 메시지가 입력창 위에 대기합니다.`,first:`금액 단위는 모두 천 원 단위로 맞춰 주세요.`,second:`끝나면 박지훈 님께 전달할 짧은 요약도 덧붙여 주세요.`,draft:`옆에 작년 수치도 나란히 넣어 주세요.`,sent:`전송됨: `},code:{basic:`import { useState } from "react";
import { MessageQueue } from "./ui/message-queue";

export function Basic() {
  const [queue, setQueue] = useState([
    { id: "1", text: "금액 단위는 모두 천 원 단위로 맞춰 주세요." },
    { id: "2", text: "끝나면 박지훈 님께 전달할 짧은 요약도 덧붙여 주세요." },
  ]);
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  return (
    <MessageQueue
      messages={queue}
      onEdit={(id, text) =>
        setQueue((all) =>
          all.map((each) => (each.id === id ? { id, text } : each)),
        )
      }
      onRemove={remove}
      onSendNow={remove}
      style={{ width: 640 }}
    />
  );
}`,"with-composer":`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue } from "./ui/message-queue";

export function WithComposer() {
  const nextId = useRef(2);
  const [queue, setQueue] = useState([
    { id: "0", text: "금액 단위는 모두 천 원 단위로 맞춰 주세요." },
    { id: "1", text: "끝나면 박지훈 님께 전달할 짧은 요약도 덧붙여 주세요." },
  ]);
  const [sent, setSent] = useState<string>();
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  const add = (text: string) =>
    setQueue((all) => [...all, { id: String(nextId.current++), text }]);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        minHeight: 254,
      }}
    >
      <MessageQueue
        messages={queue}
        onEdit={(id, text) =>
          setQueue((all) =>
            all.map((each) => (each.id === id ? { id, text } : each)),
          )
        }
        onRemove={remove}
        onSendNow={(id) => {
          setSent(queue.find((each) => each.id === id)?.text);
          remove(id);
        }}
      />
      <Composer
        working
        defaultValue="옆에 작년 수치도 나란히 넣어 주세요."
        onSend={add}
        onQueue={add}
        onStop={() => console.log("stop")}
      />
      <p
        aria-live="polite"
        style={{
          minHeight: 20,
          margin: "var(--space-6) 0 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {sent !== undefined && "전송됨: " + sent}
      </p>
    </div>
  );
}`}};export{e as default};