var e={texts:{basic:`제자리 편집`,basicNote:`메시지의 편집 버튼을 눌러 내용을 고친 뒤 Enter로 다시 보내거나 Esc로 취소합니다.`,versions:`버전 전환`,scene:`수정 후 다시 전송`,sceneNote:`이전에 보냈던 메시지 버전을 넘겨 가며 각 답변을 비교할 수 있습니다.`,first:`출장 경비도 실비로 정산되나요?`,firstAnswer:`네, 교통비와 숙박비 모두 실비로 정산돼요.`,second:`숙박비는 1박 한도가 따로 있나요?`,secondAnswer:`네, 1박당 150,000원까지 가능해요.`,other:`수정된 질문에 맞춘 새 답변이 여기에 표시돼요.`},code:{basic:`import { useState } from "react";
import { Conversation, Message } from "./ui/message";
import { EditableContent } from "./ui/message-editor";

export function Basic() {
  const [text, setText] = useState("출장 경비도 실비로 정산되나요?");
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
      question: "출장 경비도 실비로 정산되나요?",
      answer: "네, 교통비와 숙박비 모두 실비로 정산돼요.",
    },
    {
      question: "숙박비는 1박 한도가 따로 있나요?",
      answer: "네, 1박당 150,000원까지 가능해요.",
    },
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
              {
                question,
                answer: "수정된 질문에 맞춘 새 답변이 여기에 표시돼요.",
              },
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