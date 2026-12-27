import { useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import { useAnchoredPopover } from "../../registry/ui/floating-placement";
import {
  popMotion,
  presenceProps,
  usePresence,
} from "../../registry/ui/presence";
import { Surface } from "../../registry/ui/surface";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "表示アニメーション", zh: "出入场过渡", en: "Presence" },
  group: "motion",
  order: 1,
};

export const texts = defineTexts({
  ja: {
    own: "カスタムパネルの開閉",
    ownNote:
      "Base UI を使わない独自の要素にも、開閉時のアニメーションを付けられます。",
    panel: "カスタムパネル",
    stays: "閉じるときも、アニメーションが終わるまで画面に残ります。",
    below: "下に開く",
    above: "上に開く",
    right: "右に開く",
  },
  zh: {
    own: "自定义面板",
    ownNote: "给自定义元素加上与内置浮层一致的出入场动画。",
    panel: "自定义面板",
    stays: "关闭后会等退场动画播完再卸载节点。",
    below: "向下打开",
    above: "向上打开",
    right: "向右打开",
  },
  en: {
    own: "Custom panel",
    ownNote:
      "Wrap custom elements outside Base UI in Presence to animate them on mount and unmount.",
    panel: "Custom panel",
    stays: "This panel stays mounted until its exit animation finishes.",
    below: "Open below",
    above: "Open above",
    right: "Open to the right",
  },
});

function OwnPanel({
  placement,
  label,
}: {
  readonly placement: "bottom-start" | "top-start" | "right-start";
  readonly label: string;
}) {
  const t = useTexts(texts);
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
          <strong>{t.panel}</strong>
          <span
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
            }}
          >
            {t.stays}
          </span>
        </Surface>
      )}
    </span>
  );
}

function Panels() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label={t.below} />
      <OwnPanel placement="top-start" label={t.above} />
      <OwnPanel placement="right-start" label={t.right} />
    </div>
  );
}

export default function PresenceDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.own} note={t.ownNote} of={Panels} />
    </Examples>
  );
}
