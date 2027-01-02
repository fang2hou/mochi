import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Al as t,Au as n,Dd as r,Id as i,Ji as a,Kl as o,Od as s,Ul as c,b as l,qi as u,y as d,zo as f}from"./index-CiOPeR9O.js";import{t as p}from"./settings-BlWb8h0p.js";var m=e(i(),1),h=n(),g={title:{ja:`選択インジケーター`,zh:`选中高亮`,en:`Selection indicator`},group:`motion`},_=a({ja:{own:`基本`,ownNote:`選択中の要素に data-selected を付けると、インジケーターがそこへスライドします。`,across:`コンポーネントをまたぐ移動`,acrossNote:`別々の要素に分かれていても、同じ group を指定すれば前の位置からスライドします。`,none:`未選択`,switch:`画面の切り替え`,meetings:`会議`,knowledge:`ナレッジ`,settings:`設定`,clear:`選択を解除`},zh:{own:`自定义按钮组`,ownNote:`给当前项加上 data-selected，高亮背景会自动滑动到位。`,across:`跨页面`,acrossNote:`给不同页面的按钮组设置相同的 group，切换页面时高亮会从原位置滑到新位置。`,none:`无选中项`,switch:`切换页面`,meetings:`会议`,knowledge:`知识库`,settings:`设置`,clear:`取消选择`},en:{own:`Custom buttons`,ownNote:`Place SelectionIndicator first in the track and set data-selected on the active button.`,across:`Across pages`,acrossNote:`Give indicators in separate containers the same group prop so a single highlight slides from the old spot to the new one.`,none:`No selection`,switch:`Switch view`,meetings:`Meetings`,knowledge:`Docs`,settings:`Settings`,clear:`Clear selection`}},`selection-indicator.texts`),v={"--holder-height":`40px`,"--holder-radius":`var(--radius-button-group)`,"--segment-radius":`var(--inner-radius)`,position:`relative`,isolation:`isolate`,display:`flex`,flexWrap:`wrap`,gap:`var(--control-gap)`,padding:`var(--space-2)`,borderRadius:`var(--holder-corner)`,cornerShape:`squircle`,background:`var(--color-track)`};function y({icon:e,name:n,selected:r,onSelect:i}){return(0,h.jsxs)(`button`,{type:`button`,className:`ui-hover-fade ${o}`,"data-selected":r||void 0,"aria-current":r?`page`:void 0,onClick:i,style:{position:`relative`,display:`flex`,alignItems:`center`,gap:`var(--space-3)`,height:32,padding:`0 var(--space-7)`,border:0,borderRadius:`var(--inner-radius)`,cornerShape:`squircle`,background:`none`,color:`var(--ground-ink, var(--color-text-2))`,fontWeight:r?700:500,cursor:`pointer`},children:[(0,h.jsx)(t,{icon:e}),(0,h.jsx)(`span`,{className:`ui-bold-room`,"data-text":n,children:n})]})}function b(){let e=u(_),[t,n]=(0,m.useState)(`meetings`);return(0,h.jsxs)(`nav`,{className:`ui-holder`,style:v,"aria-label":e.switch,children:[(0,h.jsx)(f,{}),(0,h.jsx)(y,{icon:r,name:e.meetings,selected:t===`meetings`,onSelect:()=>n(`meetings`)}),(0,h.jsx)(y,{icon:s,name:e.knowledge,selected:t===`knowledge`,onSelect:()=>n(`knowledge`)}),(0,h.jsx)(y,{icon:p,name:e.settings,selected:t===`settings`,onSelect:()=>n(`settings`)})]})}function x({place:e,onPlace:t}){let n=u(_);return(0,h.jsxs)(`nav`,{className:`ui-holder`,style:v,"aria-label":n.switch,children:[(0,h.jsx)(f,{group:`pages`}),(0,h.jsx)(y,{icon:r,name:n.meetings,selected:e===`meetings`,onSelect:()=>t(`meetings`)}),(0,h.jsx)(y,{icon:s,name:n.knowledge,selected:e===`knowledge`,onSelect:()=>t(`knowledge`)}),(0,h.jsx)(y,{icon:p,name:n.settings,selected:e===`settings`,onSelect:()=>t(`settings`)})]})}function S(){let[e,t]=(0,m.useState)(`meetings`);return(0,h.jsx)(x,{place:e,onPlace:t},e)}function C(){let e=u(_),[t,n]=(0,m.useState)();return(0,h.jsxs)(`div`,{style:{display:`grid`,justifyItems:`start`,gap:`var(--space-5)`},children:[(0,h.jsxs)(`nav`,{className:`ui-holder`,style:v,"aria-label":e.switch,children:[(0,h.jsx)(f,{}),(0,h.jsx)(y,{icon:r,name:e.meetings,selected:t===`meetings`,onSelect:()=>n(`meetings`)}),(0,h.jsx)(y,{icon:s,name:e.knowledge,selected:t===`knowledge`,onSelect:()=>n(`knowledge`)}),(0,h.jsx)(y,{icon:p,name:e.settings,selected:t===`settings`,onSelect:()=>n(`settings`)})]}),(0,h.jsx)(c,{tone:`ghost`,size:`small`,onClick:()=>n(void 0),children:e.clear})]})}function w(){let e=u(_);return(0,h.jsxs)(l,{children:[(0,h.jsx)(d,{id:`own-row`,code:{ja:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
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
    <nav className="ui-holder" style={track} aria-label="画面の切り替え">
      <SelectionIndicator />
      <Item
        icon={Calendar}
        name="会議"
        selected={place === "meetings"}
        onSelect={() => setPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="ナレッジ"
        selected={place === "knowledge"}
        onSelect={() => setPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="設定"
        selected={place === "settings"}
        onSelect={() => setPlace("settings")}
      />
    </nav>
  );
}`,zh:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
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
    <nav className="ui-holder" style={track} aria-label="切换页面">
      <SelectionIndicator />
      <Item
        icon={Calendar}
        name="会议"
        selected={place === "meetings"}
        onSelect={() => setPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="知识库"
        selected={place === "knowledge"}
        onSelect={() => setPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="设置"
        selected={place === "settings"}
        onSelect={() => setPlace("settings")}
      />
    </nav>
  );
}`,en:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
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
    <nav className="ui-holder" style={track} aria-label="Switch view">
      <SelectionIndicator />
      <Item
        icon={Calendar}
        name="Meetings"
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
        name="Settings"
        selected={place === "settings"}
        onSelect={() => setPlace("settings")}
      />
    </nav>
  );
}`,key:`selection-indicator.code.own-row`},needs:{parts:[`icon`],packages:[]},title:e.own,note:e.ownNote,of:b}),(0,h.jsx)(d,{id:`across-pages`,code:{ja:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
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
    <nav className="ui-holder" style={track} aria-label="画面の切り替え">
      <SelectionIndicator group="pages" />
      <Item
        icon={Calendar}
        name="会議"
        selected={place === "meetings"}
        onSelect={() => onPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="ナレッジ"
        selected={place === "knowledge"}
        onSelect={() => onPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="設定"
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
}`,zh:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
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
    <nav className="ui-holder" style={track} aria-label="切换页面">
      <SelectionIndicator group="pages" />
      <Item
        icon={Calendar}
        name="会议"
        selected={place === "meetings"}
        onSelect={() => onPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="知识库"
        selected={place === "knowledge"}
        onSelect={() => onPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="设置"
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
}`,en:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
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
    <nav className="ui-holder" style={track} aria-label="Switch view">
      <SelectionIndicator group="pages" />
      <Item
        icon={Calendar}
        name="Meetings"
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
        name="Settings"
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
}`,key:`selection-indicator.code.across-pages`},needs:{parts:[`icon`],packages:[]},title:e.across,note:e.acrossNote,of:S}),(0,h.jsx)(d,{id:`nothing-chosen`,code:{ja:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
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
      <nav className="ui-holder" style={track} aria-label="画面の切り替え">
        <SelectionIndicator />
        <Item
          icon={Calendar}
          name="会議"
          selected={place === "meetings"}
          onSelect={() => setPlace("meetings")}
        />
        <Item
          icon={BookOpen}
          name="ナレッジ"
          selected={place === "knowledge"}
          onSelect={() => setPlace("knowledge")}
        />
        <Item
          icon={Settings}
          name="設定"
          selected={place === "settings"}
          onSelect={() => setPlace("settings")}
        />
      </nav>
      <Button tone="ghost" size="small" onClick={() => setPlace(undefined)}>
        選択を解除
      </Button>
    </div>
  );
}`,zh:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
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
      <nav className="ui-holder" style={track} aria-label="切换页面">
        <SelectionIndicator />
        <Item
          icon={Calendar}
          name="会议"
          selected={place === "meetings"}
          onSelect={() => setPlace("meetings")}
        />
        <Item
          icon={BookOpen}
          name="知识库"
          selected={place === "knowledge"}
          onSelect={() => setPlace("knowledge")}
        />
        <Item
          icon={Settings}
          name="设置"
          selected={place === "settings"}
          onSelect={() => setPlace("settings")}
        />
      </nav>
      <Button tone="ghost" size="small" onClick={() => setPlace(undefined)}>
        取消选择
      </Button>
    </div>
  );
}`,en:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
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
      <nav className="ui-holder" style={track} aria-label="Switch view">
        <SelectionIndicator />
        <Item
          icon={Calendar}
          name="Meetings"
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
          name="Settings"
          selected={place === "settings"}
          onSelect={() => setPlace("settings")}
        />
      </nav>
      <Button tone="ghost" size="small" onClick={() => setPlace(undefined)}>
        Clear selection
      </Button>
    </div>
  );
}`,key:`selection-indicator.code.nothing-chosen`},needs:{parts:[`button`,`icon`],packages:[]},title:e.none,of:C})]})}export{w as default,g as meta,_ as texts};