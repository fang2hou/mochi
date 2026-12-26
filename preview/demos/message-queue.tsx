import { useRef, useState } from "react";
import { Composer } from "../../registry/ui/composer";
import { MessageQueue } from "../../registry/ui/message-queue";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メッセージキュー", zh: "待发队列", en: "Message queue" },
  group: "agents",
  order: 25,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "送信待ちのメッセージは、編集、キャンセル、即時送信ができます。",
    scene: "応答中の追加入力",
    sceneNote:
      "応答中に送信するとメッセージ入力欄の上で送信待ちになり、編集、キャンセル、即時送信ができます。",
    first: "表の単位は万円にそろえてください。",
    second: "終わったら、田村さんに送る短い説明も書いてください。",
    draft: "去年の数字も並べてください。",
    sent: "送信しました：",
  },
  zh: {
    basic: "基本用法",
    basicNote: "待发队列中的消息可编辑、移除或立即发送。",
    scene: "配合消息输入框",
    sceneNote:
      "执行期间发送的消息会进入输入框上方的待发队列，可编辑、移除或立即发送。",
    first: "表格的单位请统一用万元。",
    second: "做完以后，再写一段发给陈立群的简短说明。",
    draft: "请把去年的数字也列出来。",
    sent: "已发送：",
  },
  en: {
    basic: "Basic",
    basicNote: "Queued messages can be edited, removed, or sent immediately.",
    scene: "With composer",
    sceneNote:
      "Messages submitted while the agent is responding queue above the composer to edit, remove, or send immediately.",
    first: "Please show all amounts in thousands.",
    second: "Then add a short note I can send to James.",
    draft: "Put last year’s numbers next to them.",
    sent: "Sent: ",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [queue, setQueue] = useState([
    { id: "1", text: t.first },
    { id: "2", text: t.second },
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
}

function WithComposer() {
  const t = useTexts(texts);
  const nextId = useRef(2);
  const [queue, setQueue] = useState([
    { id: "0", text: t.first },
    { id: "1", text: t.second },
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
        defaultValue={t.draft}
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
          fontSize: "var(--text-sm)",
          lineHeight: "20px",
        }}
      >
        {sent !== undefined && t.sent + sent}
      </p>
    </div>
  );
}

export default function MessageQueueDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.scene} note={t.sceneNote} of={WithComposer} />
    </Examples>
  );
}
