var e={texts:{basic:`Modification sur place`,basicNote:`Cliquez sur Modifier sous un message pour le reprendre. Entrée renvoie le message, Échap annule.`,versions:`Navigation entre versions`,scene:`Modifier et renvoyer`,sceneNote:`On peut parcourir les versions précédentes d’un message pour comparer les réponses obtenues.`,first:`Les frais de déplacement sont-ils remboursés ?`,firstAnswer:`Oui, les transports et l’hôtel sont remboursés aux frais réels.`,second:`Y a-t-il un plafond par nuit d’hôtel ?`,secondAnswer:`Oui, 110 € par nuit.`,other:`La nouvelle réponse s’affiche ici.`},code:{basic:`import { useState } from "react";
import { Conversation, Message } from "./ui/message";
import { EditableContent } from "./ui/message-editor";

export function Basic() {
  const [text, setText] = useState(
    "Les frais de déplacement sont-ils remboursés ?",
  );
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
      question: "Les frais de déplacement sont-ils remboursés ?",
      answer: "Oui, les transports et l’hôtel sont remboursés aux frais réels.",
    },
    {
      question: "Y a-t-il un plafond par nuit d’hôtel ?",
      answer: "Oui, 110 € par nuit.",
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
              { question, answer: "La nouvelle réponse s’affiche ici." },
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