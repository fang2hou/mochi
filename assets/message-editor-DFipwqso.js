var e={texts:{basic:`原地編輯`,basicNote:`點擊訊息旁的編輯按鈕即可修改內容，按 Enter 重新送出，按 Esc 取消。`,versions:`切換歷史版本`,scene:`修改並重新送出`,sceneNote:`修改後可前後切換訊息的舊版本，對照不同提問下的回覆。`,first:`出差旅費可以報帳嗎？`,firstAnswer:`可以，交通與住宿費用皆依實際支出實報實銷。`,second:`住宿費每晚有上限嗎？`,secondAnswer:`有，每晚上限為 3,500 元。`,other:`更新後的回覆會顯示在這裡。`},code:{basic:`import { useState } from "react";
import { Conversation, Message } from "./ui/message";
import { EditableContent } from "./ui/message-editor";

export function Basic() {
  const [text, setText] = useState("出差旅費可以報帳嗎？");
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent text={text} onSend={setText} />
      </Message>
    </Conversation>
  );
}`,versions:`import { useState } from "react";
import { MessageVersions } from "./ui/message-editor";

export function Versions() {
  const [current, setCurrent] = useState(2);
  return (
    <MessageVersions current={current} count={3} onCurrentChange={setCurrent} />
  );
}`,"send-again":`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { EditableContent, MessageVersions } from "./ui/message-editor";

export function SendAgain() {
  const [versions, setVersions] = useState([
    {
      question: "出差旅費可以報帳嗎？",
      answer: "可以，交通與住宿費用皆依實際支出實報實銷。",
    },
    { question: "住宿費每晚有上限嗎？", answer: "有，每晚上限為 3,500 元。" },
  ]);
  const [current, setCurrent] = useState(2);
  const shown = versions[current - 1];
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent
          text={shown?.question ?? ""}
          onSend={(question) => {
            setVersions([
              ...versions,
              { question, answer: "更新後的回覆會顯示在這裡。" },
            ]);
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
}`}};export{e as default};