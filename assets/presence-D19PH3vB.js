var e={texts:{own:`自訂面板動畫`,ownNote:`將非 Base UI 的自訂元素包在 Presence 內，即可在掛載與卸載時套用進退場動畫。`,panel:`自訂面板`,stays:`面板會等到退場動畫播畢後才從 DOM 移除。`,below:`向下展開`,above:`向上展開`,right:`向右展開`},code:{panels:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { useAnchoredPopover } from "./ui/floating-placement";
import { popMotion, presenceProps, usePresence } from "./ui/presence";
import { Surface } from "./ui/surface";

function OwnPanel({
  placement,
  label,
}: {
  readonly placement: "bottom-start" | "top-start" | "right-start";
  readonly label: string;
}) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const presence = usePresence(open);
  useAnchoredPopover(anchor, panel, presence.mounted, { placement });
  return (
    <span style={{ position: "relative" }}>
      <Button
        ref={anchor}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {label}
      </Button>
      {presence.mounted && (
        <Surface
          ref={panel}
          outlined
          radius="control"
          className={popMotion}
          {...presenceProps(presence.closing)}
          style={{
            display: "grid",
            gap: "var(--space-2)",
            width: 240,
            padding: "var(--space-6)",
            boxShadow: "var(--shadow-popover)",
            zIndex: "var(--layer-panel)",
          }}
        >
          <strong>自訂面板</strong>
          <span
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
            }}
          >
            面板會等到退場動畫播畢後才從 DOM 移除。
          </span>
        </Surface>
      )}
    </span>
  );
}

export function Panels() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label="向下展開" />
      <OwnPanel placement="top-start" label="向上展開" />
      <OwnPanel placement="right-start" label="向右展開" />
    </div>
  );
}`}};export{e as default};