var e={texts:{basic:`基本用法`,combined:`組合鍵`,one:`單一按鍵`,scene:`快捷鍵一覽`,sceneNote:`傳入 mod 時，在 Apple 裝置會顯示 ⌘，其他平台則顯示 Ctrl。`,open:`開啟搜尋`,undo:`復原`,redo:`重做`,up:`將段落上移`,close:`關閉`},code:{basic:`import { Kbd } from "./ui/kbd";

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
      <Row name="開啟搜尋" keys={["mod", "K"]} />
      <Row name="復原" keys={["mod", "Z"]} />
      <Row name="重做" keys={["mod", "shift", "Z"]} />
      <Row name="將段落上移" keys={["alt", "up"]} />
      <Row name="關閉" keys={["escape"]} />
    </dl>
  );
}`}};export{e as default};