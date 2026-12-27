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

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "送信待ちのメッセージを編集、取り消し、今すぐ送信できます。",
    scene: "回答中に続けて送る",
    sceneNote:
      "Composer に onQueue を渡すと、回答中に送ったメッセージが入力欄の上に並びます。",
    first: "表の単位は万円に揃えてもらえますか？",
    second: "終わったら、田村さんに送る短い説明もお願いします。",
    draft: "去年の数字も追加でお願いします。",
    sent: "送信しました：",
  },
  zh: {
    basic: "基本用法",
    basicNote: "排队中的消息可以随时修改、移除或插队立即发送。",
    scene: "配合消息输入框",
    sceneNote: "Agent 回复期间，新发送的消息会暂存在输入框上方排队。",
    first: "表格单位统一用万元。",
    second: "整理完再写几句简短说明，我直接发给陈立群。",
    draft: "把去年的数字也列出来。",
    sent: "已发送：",
  },
  en: {
    basic: "Basic",
    basicNote: "Queued messages can be edited, removed, or sent immediately.",
    scene: "With composer",
    sceneNote:
      "Pass onQueue to Composer so messages sent while the agent is busy wait above the input.",
    first: "Show all amounts in thousands.",
    second: "After that, draft a short summary I can forward to James.",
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
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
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
