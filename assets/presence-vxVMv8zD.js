import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Gs as t,Kd as n,Xi as r,Yi as i,Yl as a,Yr as o,Zl as s,b as c,eu as l,uu as u,x as d}from"./index-BuHgqjt0.js";var f=e(n(),1),p=u(),m={title:{ja:`表示アニメーション`,zh:`出入场过渡`,en:`Presence`},group:`motion`},h=r({ja:{own:`カスタムパネルの開閉`,ownNote:`Base UI を使わない独自の要素にも、開閉時のアニメーションを付けられます。`,panel:`カスタムパネル`,stays:`閉じるときも、アニメーションが終わるまで画面に残ります。`,below:`下に開く`,above:`上に開く`,right:`右に開く`},zh:{own:`自定义面板`,ownNote:`给自定义元素加上与内置浮层一致的出入场动画。`,panel:`自定义面板`,stays:`关闭后会等退场动画播完再卸载节点。`,below:`向下打开`,above:`向上打开`,right:`向右打开`},en:{own:`Custom panel`,ownNote:`Wrap custom elements outside Base UI in Presence to animate them on mount and unmount.`,panel:`Custom panel`,stays:`This panel stays mounted until its exit animation finishes.`,below:`Open below`,above:`Open above`,right:`Open to the right`}},`presence.texts`);function g({placement:e,label:n}){let r=i(h),[c,u]=(0,f.useState)(!1),d=(0,f.useRef)(null),m=(0,f.useRef)(null),g=s(c);return t(d,m,g.mounted,{placement:e}),(0,p.jsxs)(`span`,{style:{position:`relative`},children:[(0,p.jsx)(l,{ref:d,tone:`secondary`,"aria-expanded":c,onClick:()=>u(!c),children:n}),g.mounted&&(0,p.jsxs)(o,{ref:m,outlined:!0,radius:`control`,className:`ui-pop`,...a(g.closing),style:{display:`grid`,gap:`var(--space-2)`,width:240,padding:`var(--space-6)`,boxShadow:`var(--shadow-popover)`,zIndex:`var(--layer-panel)`},children:[(0,p.jsx)(`strong`,{children:r.panel}),(0,p.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-note)`},children:r.stays})]})]})}function _(){let e=i(h);return(0,p.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:[(0,p.jsx)(g,{placement:`bottom-start`,label:e.below}),(0,p.jsx)(g,{placement:`top-start`,label:e.above}),(0,p.jsx)(g,{placement:`right-start`,label:e.right})]})}function v(){let e=i(h);return(0,p.jsx)(d,{children:(0,p.jsx)(c,{id:`panels`,code:{ja:`import { useRef, useState } from "react";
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
          <strong>カスタムパネル</strong>
          <span
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
            }}
          >
            閉じるときも、アニメーションが終わるまで画面に残ります。
          </span>
        </Surface>
      )}
    </span>
  );
}

export function Panels() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label="下に開く" />
      <OwnPanel placement="top-start" label="上に開く" />
      <OwnPanel placement="right-start" label="右に開く" />
    </div>
  );
}`,zh:`import { useRef, useState } from "react";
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
          <strong>自定义面板</strong>
          <span
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
            }}
          >
            关闭后会等退场动画播完再卸载节点。
          </span>
        </Surface>
      )}
    </span>
  );
}

export function Panels() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label="向下打开" />
      <OwnPanel placement="top-start" label="向上打开" />
      <OwnPanel placement="right-start" label="向右打开" />
    </div>
  );
}`,en:`import { useRef, useState } from "react";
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
          <strong>Custom panel</strong>
          <span
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
            }}
          >
            This panel stays mounted until its exit animation finishes.
          </span>
        </Surface>
      )}
    </span>
  );
}

export function Panels() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <OwnPanel placement="bottom-start" label="Open below" />
      <OwnPanel placement="top-start" label="Open above" />
      <OwnPanel placement="right-start" label="Open to the right" />
    </div>
  );
}`,key:`presence.code.panels`},needs:{parts:[`button`,`floating-placement`,`surface`],packages:[]},title:e.own,note:e.ownNote,of:_})})}export{v as default,m as meta,h as texts};