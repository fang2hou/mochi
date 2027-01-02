var e={texts:{basic:`Exemple de base`,combined:`Combinaisons`,one:`Touche seule`,scene:`Liste de raccourcis`,sceneNote:`Passez mod pour afficher ⌘ sur les appareils Apple et Ctrl partout ailleurs.`,open:`Ouvrir la recherche`,undo:`Annuler`,redo:`Rétablir`,up:`Monter le paragraphe`,close:`Fermer`},code:{basic:`import { Kbd } from "./ui/kbd";

export function Basic() {
  return <Kbd>Enter</Kbd>;
}`,"single-keys":`import { Kbd } from "./ui/kbd";

export function SingleKeys() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Kbd>A</Kbd>
      <Kbd>7</Kbd>
      <Kbd>/</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>Space</Kbd>
    </div>
  );
}`,combined:`import { Shortcut } from "./ui/kbd";

export function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}`,"shortcut-list":`import { Shortcut } from "./ui/kbd";

function Row({
  name,
  keys,
}: {
  readonly name: string;
  readonly keys: readonly string[];
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 36,
      }}
    >
      <dt>{name}</dt>
      <dd style={{ display: "flex", margin: 0 }}>
        <Shortcut keys={keys} />
      </dd>
    </div>
  );
}

export function ShortcutList() {
  return (
    <dl style={{ width: 320, margin: 0 }}>
      <Row name="Ouvrir la recherche" keys={["mod", "K"]} />
      <Row name="Annuler" keys={["mod", "Z"]} />
      <Row name="Rétablir" keys={["mod", "shift", "Z"]} />
      <Row name="Monter le paragraphe" keys={["alt", "up"]} />
      <Row name="Fermer" keys={["escape"]} />
    </dl>
  );
}`}};export{e as default};