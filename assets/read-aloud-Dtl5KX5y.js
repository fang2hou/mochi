var e={texts:{basic:`Exemple de base`,centered:`Seul et centré`,centeredNote:`Ajoutez centered lorsqu’il est utilisé seul : il reste au centre, avec ou sans le bouton d’arrêt.`,scene:`Lecture vocale`,sceneNote:`Placez ReadAloud en dernier dans MessageActions pour que l’apparition du bouton d’arrêt ne décale pas les icônes voisines. Cette démo ne joue aucun son et s’arrête au bout de six secondes.`,answer:`La salle de réunion est libre vendredi à partir de 15 h. Indiquez-moi le nombre de participants si vous souhaitez que je la réserve.`,states:`États`,disabled:`Désactivé`},code:{basic:`import { useState } from "react";
import { Message, MessageActions, MessageContent } from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        La salle de réunion est libre vendredi à partir de 15 h. Indiquez-moi le
        nombre de participants si vous souhaitez que je la réserve.
      </MessageContent>
      <MessageActions>
        <ReadAloud state={state} onStateChange={setState} />
      </MessageActions>
    </Message>
  );
}`,centered:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Centered() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} centered />;
}`,states:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ReadAloud state={first} onStateChange={setFirst} centered />
      <ReadAloud state={second} onStateChange={setSecond} centered />
      <ReadAloud state={third} onStateChange={setThird} centered />
    </div>
  );
}`,disabled:`import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ReadAloud } from "./ui/read-aloud";

export function Disabled() {
  return (
    <Message from="agent" style={{ width: 360 }}>
      <MessageContent>
        La salle de réunion est libre vendredi à partir de 15 h. Indiquez-moi le
        nombre de participants si vous souhaitez que je la réserve.
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud state="stopped" onStateChange={() => undefined} disabled />
      </MessageActions>
    </Message>
  );
}`,answer:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    // There is no sound here: a reading takes six seconds.
    const timer = window.setTimeout(() => {
      if (read < 59) setRead(read + 1);
      else {
        setState("stopped");
        setRead(0);
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>
        La salle de réunion est libre vendredi à partir de 15 h. Indiquez-moi le
        nombre de participants si vous souhaitez que je la réserve.
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <ReadAloud
          state={state}
          onStateChange={(next) => {
            setState(next);
            if (next === "stopped") setRead(0);
          }}
        />
      </MessageActions>
    </Message>
  );
}`}};export{e as default};