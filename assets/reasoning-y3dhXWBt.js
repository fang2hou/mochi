var e={texts:{basic:`Terminé`,basicNote:`Une fois terminé, le bloc se replie sur une ligne qu’un clic déplie.`,nothing:`En attente du flux`,thinking:`En cours`,scene:`Flux en direct`,sceneNote:`Le bloc reste ouvert pendant la génération et défile au fil des lignes.`,again:`Rejouer`,begun:`Cherchons une salle pour huit personnes mardi ou mercredi prochain après-midi.

Mardi : la grande salle est prise par la formation commerciale jusqu’à 15 h. L’autre salle est libre, mais elle n’a que six places.`,thought:`Cherchons une salle pour huit personnes mardi ou mercredi prochain après-midi.

Mardi : la grande salle est prise par la formation commerciale jusqu’à 15 h. L’autre salle est libre, mais elle n’a que six places.

Mercredi se présente mieux : la grande salle est libre de 13 h à 17 h. Côté agendas, Thomas est en rendez-vous client jusqu’à 14 h.

Un début à 14 h 30 mercredi lui laisse trente minutes pour rentrer et convient à tout le monde.

Je vais proposer mercredi à 14 h 30, avec jeudi matin en solution de repli.`},code:{basic:`import { Reasoning } from "./ui/reasoning";

export function Basic() {
  return (
    <Reasoning durationMs={11_800} style={{ width: 560 }}>
      {
        "Cherchons une salle pour huit personnes mardi ou mercredi prochain après-midi.\\n\\nMardi : la grande salle est prise par la formation commerciale jusqu’à 15 h. L’autre salle est libre, mais elle n’a que six places.\\n\\nMercredi se présente mieux : la grande salle est libre de 13 h à 17 h. Côté agendas, Thomas est en rendez-vous client jusqu’à 14 h.\\n\\nUn début à 14 h 30 mercredi lui laisse trente minutes pour rentrer et convient à tout le monde.\\n\\nJe vais proposer mercredi à 14 h 30, avec jeudi matin en solution de repli."
      }
    </Reasoning>
  );
}`,nothing:`import { Reasoning } from "./ui/reasoning";

export function Nothing() {
  return <Reasoning thinking />;
}`,thinking:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

export function Thinking() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <Reasoning thinking since={since} style={{ width: 560 }}>
      {
        "Cherchons une salle pour huit personnes mardi ou mercredi prochain après-midi.\\n\\nMardi : la grande salle est prise par la formation commerciale jusqu’à 15 h. L’autre salle est libre, mais elle n’a que six places."
      }
    </Reasoning>
  );
}`,"as-it-comes":`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Reasoning } from "./ui/reasoning";

function Stream({ text }: { readonly text: string }) {
  const [length, setLength] = useState(0);
  const [since] = useState(Date.now);
  const thinking = length < text.length;
  useEffect(() => {
    if (!thinking) return undefined;
    const timer = window.setTimeout(() => setLength(length + 4), 60);
    return () => window.clearTimeout(timer);
  }, [length, thinking]);
  return (
    <Reasoning
      thinking={thinking}
      since={since}
      durationMs={thinking ? undefined : text.length * 15}
    >
      {text.slice(0, length)}
    </Reasoning>
  );
}

export function AsItComes() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        Rejouer
      </Button>
      <div key={round} style={{ justifySelf: "stretch" }}>
        <Stream
          text={
            "Cherchons une salle pour huit personnes mardi ou mercredi prochain après-midi.\\n\\nMardi : la grande salle est prise par la formation commerciale jusqu’à 15 h. L’autre salle est libre, mais elle n’a que six places.\\n\\nMercredi se présente mieux : la grande salle est libre de 13 h à 17 h. Côté agendas, Thomas est en rendez-vous client jusqu’à 14 h.\\n\\nUn début à 14 h 30 mercredi lui laisse trente minutes pour rentrer et convient à tout le monde.\\n\\nJe vais proposer mercredi à 14 h 30, avec jeudi matin en solution de repli."
          }
        />
      </div>
    </div>
  );
}`}};export{e as default};