var e={texts:{current:`Avec ligne active`,currentNote:`Placez ListHighlight en premier dans le conteneur de liste pour animer à la fois le survol et la sélection.`,hover:`Survol uniquement`,hoverNote:`Omettez la sélection pour n’utiliser le fond qu’au survol du pointeur.`,periods:`Période`,today:`Aujourd’hui`,yesterday:`Hier`,week:`7 derniers jours`,month:`30 derniers jours`,all:`Depuis le début`},code:{"with-choice":`import { useState } from "react";
import { ListHighlight } from "./ui/list-highlight";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithChoice() {
  const periods = [
    "Aujourd’hui",
    "Hier",
    "7 derniers jours",
    "30 derniers jours",
    "Depuis le début",
  ];
  const [chosen, setChosen] = useState("Hier");
  return (
    <div
      role="group"
      aria-label="Période"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <ListHighlight />
      {periods.map((name) => (
        <button
          key={name}
          type="button"
          className={\`ui-highlight-row \${pressClass}\`}
          style={row}
          aria-current={name === chosen || undefined}
          onClick={() => setChosen(name)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}`,"without-choice":`import { ListHighlight } from "./ui/list-highlight";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithoutChoice() {
  return (
    <div
      role="group"
      aria-label="Période"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <ListHighlight />
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        Aujourd’hui
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        Hier
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        7 derniers jours
      </button>
    </div>
  );
}`}};export{e as default};