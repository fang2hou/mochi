var e={texts:{basic:`基本用法`,basicNote:`排隊中的訊息可隨時編輯、移除或立即送出。`,scene:`搭配訊息輸入框`,sceneNote:`將 onQueue 傳入 Composer 後，Agent 忙碌時送出的訊息會先排在輸入框上方等候。`,first:`金額全部以千元為單位顯示。`,second:`跑完之後幫我補一段簡短摘要，我要轉寄給冠宇。`,draft:`旁邊順便放去年的數字對照。`,sent:`已送出：`},code:{basic:`import { useState } from "react";
import { MessageQueue } from "./ui/message-queue";

export function Basic() {
  const [queue, setQueue] = useState([
    { id: "1", text: "金額全部以千元為單位顯示。" },
    { id: "2", text: "跑完之後幫我補一段簡短摘要，我要轉寄給冠宇。" },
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
    { id: "0", text: "金額全部以千元為單位顯示。" },
    { id: "1", text: "跑完之後幫我補一段簡短摘要，我要轉寄給冠宇。" },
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
        defaultValue="旁邊順便放去年的數字對照。"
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
        {sent !== undefined && "已送出：" + sent}
      </p>
    </div>
  );
}`}};export{e as default};