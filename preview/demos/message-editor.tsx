import { useState } from "react";
import {
  Conversation,
  Message,
  MessageContent,
} from "../../registry/ui/message";
import {
  EditableContent,
  MessageVersions,
} from "../../registry/ui/message-editor";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メッセージ編集", zh: "消息编辑", en: "Message editor" },
  group: "agents",
  order: 26,
};

export const texts = defineTexts({
  ja: {
    basic: "インライン編集",
    basicNote: "Enter で再送信、Esc でキャンセルします。",
    versions: "バージョンの切り替え",
    scene: "編集して再送信",
    sceneNote: "前のバージョンと、そのときの回答にも戻れます。",
    first: "出張の費用を教えてください。",
    firstAnswer: "交通費と宿泊費は、実費を支給します。",
    second: "出張の宿泊費に上限はありますか？",
    secondAnswer: "はい。1泊につき12,000円までです。",
    other: "編集したメッセージへの回答がここに表示されます。",
  },
  zh: {
    basic: "消息编辑",
    basicNote: "点击编辑按钮即可修改，按 Enter 发送，Esc 取消。",
    versions: "切换版本",
    scene: "编辑后重新发送",
    sceneNote: "重新发送后仍可切换回之前的版本，查看当时的回复。",
    first: "出差费用怎么报销？",
    firstAnswer: "交通费和住宿费按实际金额报销。",
    second: "出差住宿有金额上限吗？",
    secondAnswer: "有，每晚最多 500 元。",
    other: "修改后的新回复会显示在这里。",
  },
  en: {
    basic: "Edit in place",
    basicNote:
      "Click the edit button on a message to revise it. Press Enter to resubmit or Esc to cancel.",
    versions: "Version switcher",
    scene: "Edit and resubmit",
    sceneNote:
      "Users can step through earlier versions of a message and compare the replies.",
    first: "Are travel expenses reimbursed?",
    firstAnswer: "Yes, transportation and hotels are reimbursed at cost.",
    second: "Is there a nightly hotel limit?",
    secondAnswer: "Yes, $110 per night.",
    other: "The updated reply appears here.",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [text, setText] = useState(t.first);
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent text={text} onSend={setText} />
      </Message>
    </Conversation>
  );
}

function Versions() {
  const [current, setCurrent] = useState(2);
  return (
    <MessageVersions current={current} count={3} onCurrentChange={setCurrent} />
  );
}

function SendAgain() {
  const t = useTexts(texts);
  const [versions, setVersions] = useState([
    { question: t.first, answer: t.firstAnswer },
    { question: t.second, answer: t.secondAnswer },
  ]);
  const [current, setCurrent] = useState(2);
  const shown = versions[current - 1];
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent
          text={shown?.question ?? ""}
          onSend={(question) => {
            setVersions([...versions, { question, answer: t.other }]);
            setCurrent(versions.length + 1);
          }}
        />
        <MessageVersions
          current={current}
          count={versions.length}
          onCurrentChange={setCurrent}
        />
      </Message>
      <Message from="agent">
        <MessageContent>{shown?.answer}</MessageContent>
      </Message>
    </Conversation>
  );
}

export default function MessageEditorDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.versions} of={Versions} />
      <Example title={t.scene} note={t.sceneNote} of={SendAgain} />
    </Examples>
  );
}
