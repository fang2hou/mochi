var e={texts:{own:`커스텀 패널`,ownNote:`Base UI 바깥에서 직접 만든 요소를 Presence로 감싸면 마운트와 언마운트 시 애니메이션이 적용됩니다.`,panel:`커스텀 패널`,stays:`퇴장 애니메이션이 끝날 때까지 DOM에 유지됩니다.`,below:`아래로 열기`,above:`위로 열기`,right:`오른쪽으로 열기`},code:{panels:`import { useRef, useState } from "react";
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
          <strong>커스텀 패널</strong>
          <span
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
            }}
          >
            퇴장 애니메이션이 끝날 때까지 DOM에 유지됩니다.
          </span>
        </Surface>
      )}
    </span>
  );
}

export function Panels() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label="아래로 열기" />
      <OwnPanel placement="top-start" label="위로 열기" />
      <OwnPanel placement="right-start" label="오른쪽으로 열기" />
    </div>
  );
}`}};export{e as default};