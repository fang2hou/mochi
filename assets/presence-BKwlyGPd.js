var e={texts:{own:`Panneau personnalisé`,ownNote:`Entourez un élément hors Base UI avec Presence pour animer son montage et son démontage.`,panel:`Panneau personnalisé`,stays:`Ce panneau reste dans le DOM jusqu’à la fin de son animation de sortie.`,below:`Ouvrir en bas`,above:`Ouvrir en haut`,right:`Ouvrir à droite`},code:{panels:`import { useRef, useState } from "react";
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
          <strong>Panneau personnalisé</strong>
          <span
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
            }}
          >
            Ce panneau reste dans le DOM jusqu’à la fin de son animation de
            sortie.
          </span>
        </Surface>
      )}
    </span>
  );
}

export function Panels() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label="Ouvrir en bas" />
      <OwnPanel placement="top-start" label="Ouvrir en haut" />
      <OwnPanel placement="right-start" label="Ouvrir à droite" />
    </div>
  );
}`}};export{e as default};