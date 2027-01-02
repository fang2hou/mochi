var e={texts:{own:`Boutons personnalisés`,ownNote:`Placez SelectionIndicator en premier dans la piste et ajoutez data-selected sur le bouton actif.`,across:`Entre plusieurs conteneurs`,acrossNote:`Donnez la même prop group aux indicateurs de conteneurs distincts pour faire glisser le fond de l’ancien emplacement au nouveau.`,none:`Aucune sélection`,switch:`Changer de vue`,meetings:`Réunions`,knowledge:`Docs`,settings:`Paramètres`,clear:`Effacer la sélection`},code:{"own-row":`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionIndicator } from "./ui/selection-indicator";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

export function OwnRow() {
  const [place, setPlace] = useState("meetings");
  return (
    <nav className="ui-holder" style={track} aria-label="Changer de vue">
      <SelectionIndicator />
      <Item
        icon={Calendar}
        name="Réunions"
        selected={place === "meetings"}
        onSelect={() => setPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="Docs"
        selected={place === "knowledge"}
        onSelect={() => setPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="Paramètres"
        selected={place === "settings"}
        onSelect={() => setPlace("settings")}
      />
    </nav>
  );
}`,"across-pages":`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionIndicator } from "./ui/selection-indicator";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

function Screen({
  place,
  onPlace,
}: {
  readonly place: string;
  readonly onPlace: (place: string) => void;
}) {
  return (
    <nav className="ui-holder" style={track} aria-label="Changer de vue">
      <SelectionIndicator group="pages" />
      <Item
        icon={Calendar}
        name="Réunions"
        selected={place === "meetings"}
        onSelect={() => onPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="Docs"
        selected={place === "knowledge"}
        onSelect={() => onPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="Paramètres"
        selected={place === "settings"}
        onSelect={() => onPlace("settings")}
      />
    </nav>
  );
}

export function AcrossPages() {
  const [place, setPlace] = useState("meetings");
  // Every screen has a row of its own, so a new key stands for going to another one.
  return <Screen key={place} place={place} onPlace={setPlace} />;
}`,"nothing-chosen":`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionIndicator } from "./ui/selection-indicator";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

export function NothingChosen() {
  const [place, setPlace] = useState<string>();
  return (
    <div
      style={{ display: "grid", justifyItems: "start", gap: "var(--space-5)" }}
    >
      <nav className="ui-holder" style={track} aria-label="Changer de vue">
        <SelectionIndicator />
        <Item
          icon={Calendar}
          name="Réunions"
          selected={place === "meetings"}
          onSelect={() => setPlace("meetings")}
        />
        <Item
          icon={BookOpen}
          name="Docs"
          selected={place === "knowledge"}
          onSelect={() => setPlace("knowledge")}
        />
        <Item
          icon={Settings}
          name="Paramètres"
          selected={place === "settings"}
          onSelect={() => setPlace("settings")}
        />
      </nav>
      <Button tone="ghost" size="small" onClick={() => setPlace(undefined)}>
        Effacer la sélection
      </Button>
    </div>
  );
}`}};export{e as default};