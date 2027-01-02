var e={texts:{basic:`Exemple de base`,basicNote:`Chaque message en attente peut être modifié, retiré ou envoyé tout de suite.`,scene:`Avec la zone de message`,sceneNote:`Passez onQueue à Composer pour que les messages envoyés pendant une réponse patientent au-dessus du champ.`,first:`Affiche tous les montants en milliers d’euros.`,second:`Prépare ensuite un court résumé que je pourrai transférer à Thomas.`,draft:`Ajoute les chiffres de l’an dernier en face.`,sent:`Envoyé : `},code:{basic:`import { useState } from "react";
import { MessageQueue } from "./ui/message-queue";

export function Basic() {
  const [queue, setQueue] = useState([
    { id: "1", text: "Affiche tous les montants en milliers d’euros." },
    {
      id: "2",
      text: "Prépare ensuite un court résumé que je pourrai transférer à Thomas.",
    },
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
    { id: "0", text: "Affiche tous les montants en milliers d’euros." },
    {
      id: "1",
      text: "Prépare ensuite un court résumé que je pourrai transférer à Thomas.",
    },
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
        defaultValue="Ajoute les chiffres de l’an dernier en face."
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
        {sent !== undefined && "Envoyé : " + sent}
      </p>
    </div>
  );
}`}};export{e as default};