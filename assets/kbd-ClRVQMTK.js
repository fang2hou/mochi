var e={texts:{basic:`기본`,combined:`키 조합`,one:`단일 키`,scene:`단축키 목록`,sceneNote:`mod를 지정하면 Apple 기기에서는 ⌘로, 그 외 환경에서는 Ctrl로 표시됩니다.`,open:`검색 열기`,undo:`실행 취소`,redo:`다시 실행`,up:`문단 위로 이동`,close:`닫기`},code:{basic:`import { Kbd } from "./ui/kbd";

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
      <Row name="검색 열기" keys={["mod", "K"]} />
      <Row name="실행 취소" keys={["mod", "Z"]} />
      <Row name="다시 실행" keys={["mod", "shift", "Z"]} />
      <Row name="문단 위로 이동" keys={["alt", "up"]} />
      <Row name="닫기" keys={["escape"]} />
    </dl>
  );
}`}};export{e as default};