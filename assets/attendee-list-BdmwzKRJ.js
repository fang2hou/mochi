var e={texts:{before:`Avant l’envoi de l’invitation`,beforeNote:`Les personnes disponibles restent discrètes ; seuls les états busy, off et night ressortent.`,answers:`Réponses au fil de l’eau`,answersNote:`Les changements d’état sont annoncés par le lecteur d’écran.`,note:`Réponse accompagnée d’un mot`,noteNote:`La prop note remplace la ville et l’heure locale.`,again:`Redemander`,priya:`Camille Laurent`,grace:`Sarah Benali`,daniel:`Thomas Moreau`,mateo:`Julien Pelletier`,here:`Paris`,london:`Nouméa`,tokyo:`Montréal`,hereTime:`mar. 13:00`,londonTime:`mar. 23:00`,tokyoTime:`mar. 07:00`,leaves:`Je devrai partir au bout d’une demi-heure`},code:{"before-sending":`import { AttendeeList } from "./ui/attendee-list";

export function BeforeSending() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        {
          id: "priya",
          name: "Camille Laurent",
          place: "Paris",
          time: "mar. 13:00",
          state: "free",
        },
        {
          id: "grace",
          name: "Sarah Benali",
          place: "Paris",
          time: "mar. 13:00",
          state: "busy",
        },
        {
          id: "daniel",
          name: "Thomas Moreau",
          place: "Montréal",
          time: "mar. 07:00",
          state: "off",
        },
        {
          id: "mateo",
          name: "Julien Pelletier",
          face: "yuzu",
          place: "Nouméa",
          time: "mar. 23:00",
          state: "night",
        },
      ]}
    />
  );
}`,answers:`import { useEffect, useState } from "react";
import { AttendeeList } from "./ui/attendee-list";
import { Button } from "./ui/button";

export function Answers() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count === 3) return undefined;
    const timer = window.setTimeout(() => setCount(count + 1), 1200);
    return () => window.clearTimeout(timer);
  }, [count]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <AttendeeList
        people={[
          {
            id: "priya",
            name: "Camille Laurent",
            state: count > 0 ? "accepted" : "waiting",
          },
          {
            id: "grace",
            name: "Sarah Benali",
            state: count > 1 ? "accepted" : "waiting",
          },
          {
            id: "mateo",
            name: "Julien Pelletier",
            face: "yuzu",
            state: count > 2 ? "accepted" : "waiting",
          },
        ]}
      />
      <Button
        tone="quiet"
        onClick={() => setCount(0)}
        style={{ justifySelf: "start" }}
      >
        Redemander
      </Button>
    </div>
  );
}`,"with-words":`import { AttendeeList } from "./ui/attendee-list";

export function WithWords() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        { id: "grace", name: "Sarah Benali", state: "accepted" },
        {
          id: "daniel",
          name: "Thomas Moreau",
          state: "declined",
          note: "Je devrai partir au bout d’une demi-heure",
        },
      ]}
    />
  );
}`}};export{e as default};