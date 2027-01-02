import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{n as t,r as n,t as r}from"./star-filled-CLfHGYGG.js";import{t as i}from"./pin-filled-DSs0_hOK.js";import{Al as a,Au as o,Id as s,Ji as c,b as l,ed as u,kd as d,qi as f,x as p,y as m}from"./index-CdqvBSHy.js";import{t as h}from"./letter-b-CmcbLUDJ.js";import{t as g}from"./bookmark-DtjG9ETV.js";import{n as _,t as v}from"./strikethrough-C_EvFCF6.js";import{t as y}from"./pin-B4BXitXz.js";import{t as b}from"./underline-BsO0Z2zX.js";import{n as x,t as S}from"./toggle-CZnTqU-7.js";var C=e(s(),1),w=o(),T={title:{ja:`トグルボタン`,zh:`切换按钮`,en:`Toggle`},group:`actions`},E=c({ja:{basic:`基本`,pressed:`オンの状態`,pressedTones:`オンのときのトーン`,iconOnly:`アイコンのみ`,pressedIcons:`オンのときのアイコン`,counted:`件数付き`,iconSizes:`アイコンボタンのサイズ`,iconNote:`label に操作名を渡します。`,tones:`トーン`,tonesNote:`オンにすると太字になりますが、幅は変わりません。`,unread:`未読のみ`,pin:`ピン留め`,disabled:`無効`,sizes:`サイズ`,star:`お気に入り`,filled:`塗りつぶしアイコンへの切り替え`,filledNote:`pressedIcon にオン用の塗りつぶしアイコンを渡します。`,bookmark:`ブックマーク`,notify:`通知`,mine:`自分の担当`,bold:`太字`,scene:`更新の通知`,follow:`更新を受け取る`,group:`トグルグループ`,several:`複数選択`,joined:`ボタンをつなげる`,joinedNote:`joined を指定すると、ボタンを隙間なく1つにつなげて表示します。`,kind:`種類`,customer:`お客様`,product:`製品`,person:`人物`,term:`用語`,format:`文字の書式`,italic:`斜体`,underline:`下線`,strike:`取り消し線`,sentence:`選んだ書式がこのテキストに反映されます。`,groupNote:`選べるのは1つだけで、もう一度クリックすると選択が外れます。`,styled:`文字の書式`},zh:{basic:`基本用法`,pressed:`已按下`,pressedTones:`按下时的色调`,iconOnly:`纯图标`,pressedIcons:`已按下的纯图标`,counted:`带数量`,iconSizes:`纯图标尺寸`,iconNote:`用 label 设置无障碍名称。`,tones:`色调`,tonesNote:`按下后文字加粗，按钮宽度保持不变。`,unread:`只看未读`,pin:`置顶`,disabled:`禁用`,sizes:`尺寸`,star:`收藏`,filled:`按下时换用填充图标`,filledNote:`用 pressedIcon 指定按下后显示的填充图标。`,bookmark:`书签`,notify:`通知`,mine:`我负责的`,bold:`粗体`,scene:`订阅更新`,follow:`订阅更新`,group:`切换按钮组`,several:`多选`,joined:`紧凑相连`,joinedNote:`设置 joined 后，整组按钮合在同一个背景框里。`,kind:`种类`,customer:`客户`,product:`产品`,person:`人物`,term:`术语`,format:`文字格式`,italic:`斜体`,underline:`下划线`,strike:`删除线`,sentence:`选中的格式会直接应用到这句话上。`,groupNote:`默认单选，再次点击取消选中。`,styled:`文字格式工具栏`},en:{basic:`Basic`,pressed:`Pressed`,pressedTones:`Pressed tones`,iconOnly:`Icon only`,pressedIcons:`Pressed icons`,counted:`With count`,iconSizes:`Icon sizes`,iconNote:`Pass label to give icon-only toggles an accessible name.`,tones:`Tones`,tonesNote:`Labels turn bold when active without changing the button’s width.`,unread:`Unread only`,pin:`Pin`,disabled:`Disabled`,sizes:`Sizes`,star:`Favorite`,filled:`Filled when pressed`,filledNote:`Use pressedIcon to swap in a filled icon when the toggle is active.`,bookmark:`Bookmark`,notify:`Notifications`,mine:`Mine`,bold:`Bold`,scene:`Follow button`,follow:`Follow updates`,group:`Toggle group`,several:`Multiple selection`,joined:`Joined`,joinedNote:`Pass joined so the toggles share a single connected bar.`,kind:`Type`,customer:`Customers`,product:`Products`,person:`People`,term:`Terms`,format:`Text style`,italic:`Italic`,underline:`Underline`,strike:`Strikethrough`,sentence:`This sentence reflects the selected styles.`,groupNote:`By default, users can select one item and click it again to clear the selection.`,styled:`Text formatting`}},`toggle.texts`);function D(){let e=f(E);return(0,w.jsx)(S,{children:e.unread})}function O(){let e=f(E);return(0,w.jsx)(S,{defaultPressed:!0,children:e.unread})}function k(){let e=f(E);return(0,w.jsxs)(x,{label:e.kind,defaultValue:[`customer`],children:[(0,w.jsx)(S,{value:`customer`,children:e.customer}),(0,w.jsx)(S,{value:`product`,children:e.product}),(0,w.jsx)(S,{value:`person`,children:e.person})]})}function A(){let e=f(E),[t,n]=(0,C.useState)([`customer`,`person`]);return(0,w.jsxs)(x,{label:e.kind,multiple:!0,value:t,onValueChange:n,children:[(0,w.jsx)(S,{value:`customer`,children:e.customer}),(0,w.jsx)(S,{value:`product`,children:e.product}),(0,w.jsx)(S,{value:`person`,children:e.person}),(0,w.jsx)(S,{value:`term`,children:e.term})]})}function j(){let e=f(E);return(0,w.jsxs)(p,{by:`tone`,children:[(0,w.jsx)(S,{tone:`outline`,children:e.unread}),(0,w.jsx)(S,{tone:`quiet`,children:e.unread}),(0,w.jsx)(S,{tone:`plain`,children:e.unread})]})}function M(){let e=f(E);return(0,w.jsxs)(p,{by:`tone`,children:[(0,w.jsx)(S,{tone:`outline`,defaultPressed:!0,children:e.unread}),(0,w.jsx)(S,{tone:`quiet`,defaultPressed:!0,children:e.unread}),(0,w.jsx)(S,{tone:`plain`,defaultPressed:!0,children:e.unread})]})}function N(){let e=f(E);return(0,w.jsxs)(p,{by:`tone`,children:[(0,w.jsx)(S,{tone:`outline`,label:e.pin,pressedIcon:(0,w.jsx)(a,{icon:i}),children:(0,w.jsx)(a,{icon:y})}),(0,w.jsx)(S,{tone:`quiet`,label:e.pin,pressedIcon:(0,w.jsx)(a,{icon:i}),children:(0,w.jsx)(a,{icon:y})}),(0,w.jsx)(S,{tone:`plain`,label:e.pin,pressedIcon:(0,w.jsx)(a,{icon:i}),children:(0,w.jsx)(a,{icon:y})})]})}function P(){let e=f(E);return(0,w.jsxs)(p,{by:`tone`,children:[(0,w.jsx)(S,{tone:`outline`,label:e.pin,pressedIcon:(0,w.jsx)(a,{icon:i}),defaultPressed:!0,children:(0,w.jsx)(a,{icon:y})}),(0,w.jsx)(S,{tone:`quiet`,label:e.pin,pressedIcon:(0,w.jsx)(a,{icon:i}),defaultPressed:!0,children:(0,w.jsx)(a,{icon:y})}),(0,w.jsx)(S,{tone:`plain`,label:e.pin,pressedIcon:(0,w.jsx)(a,{icon:i}),defaultPressed:!0,children:(0,w.jsx)(a,{icon:y})})]})}function F(){let e=f(E);return(0,w.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`},children:[(0,w.jsx)(S,{label:e.pin,pressedIcon:(0,w.jsx)(a,{icon:i}),defaultPressed:!0,children:(0,w.jsx)(a,{icon:y})}),(0,w.jsx)(S,{label:e.star,pressedIcon:(0,w.jsx)(a,{icon:r}),defaultPressed:!0,children:(0,w.jsx)(a,{icon:u})}),(0,w.jsx)(S,{label:e.bookmark,pressedIcon:(0,w.jsx)(a,{icon:t}),children:(0,w.jsx)(a,{icon:g})}),(0,w.jsx)(S,{label:e.notify,pressedIcon:(0,w.jsx)(a,{icon:n}),children:(0,w.jsx)(a,{icon:d})})]})}function I(){let e=f(E);return(0,w.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`},children:[(0,w.jsx)(S,{disabled:!0,children:e.unread}),(0,w.jsx)(S,{disabled:!0,defaultPressed:!0,children:e.unread})]})}function L(){let e=f(E);return(0,w.jsxs)(p,{by:`size`,children:[(0,w.jsx)(S,{size:`regular`,leading:(0,w.jsx)(a,{icon:u}),pressedIcon:(0,w.jsx)(a,{icon:r}),children:e.star}),(0,w.jsx)(S,{size:`small`,leading:(0,w.jsx)(a,{icon:u}),pressedIcon:(0,w.jsx)(a,{icon:r}),children:e.star}),(0,w.jsx)(S,{size:`compact`,leading:(0,w.jsx)(a,{icon:u}),pressedIcon:(0,w.jsx)(a,{icon:r}),children:e.star}),(0,w.jsx)(S,{size:`tiny`,leading:(0,w.jsx)(a,{icon:u,size:14}),pressedIcon:(0,w.jsx)(a,{icon:r,size:14}),children:e.star})]})}function R(){let e=f(E);return(0,w.jsxs)(p,{by:`size`,children:[(0,w.jsx)(S,{size:`regular`,count:12,defaultPressed:!0,children:e.mine}),(0,w.jsx)(S,{size:`small`,count:12,defaultPressed:!0,children:e.mine}),(0,w.jsx)(S,{size:`compact`,count:12,defaultPressed:!0,children:e.mine}),(0,w.jsx)(S,{size:`tiny`,count:12,defaultPressed:!0,children:e.mine})]})}function z(){let e=f(E);return(0,w.jsxs)(p,{by:`size`,children:[(0,w.jsx)(S,{size:`regular`,label:e.bold,tone:`plain`,children:(0,w.jsx)(a,{icon:h})}),(0,w.jsx)(S,{size:`small`,label:e.bold,tone:`plain`,children:(0,w.jsx)(a,{icon:h})}),(0,w.jsx)(S,{size:`compact`,label:e.bold,tone:`plain`,children:(0,w.jsx)(a,{icon:h})}),(0,w.jsx)(S,{size:`tiny`,label:e.bold,tone:`plain`,children:(0,w.jsx)(a,{icon:h,size:14})})]})}function B(){let e=f(E);return(0,w.jsxs)(x,{label:e.format,joined:!0,multiple:!0,defaultValue:[`bold`],children:[(0,w.jsx)(S,{value:`bold`,label:e.bold,tone:`plain`,size:`compact`,children:(0,w.jsx)(a,{icon:h})}),(0,w.jsx)(S,{value:`italic`,label:e.italic,tone:`plain`,size:`compact`,children:(0,w.jsx)(a,{icon:_})}),(0,w.jsx)(S,{value:`underline`,label:e.underline,tone:`plain`,size:`compact`,children:(0,w.jsx)(a,{icon:b})})]})}function V(){let e=f(E),[t,r]=(0,C.useState)(!1);return(0,w.jsx)(S,{pressed:t,onPressedChange:r,leading:(0,w.jsx)(a,{icon:d}),pressedIcon:(0,w.jsx)(a,{icon:n}),children:e.follow})}function H(){let e=f(E),[t,n]=(0,C.useState)([`bold`]),r=[t.includes(`underline`)&&`underline`,t.includes(`strike`)&&`line-through`].filter(Boolean);return(0,w.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`,justifyItems:`center`},children:[(0,w.jsxs)(x,{label:e.format,joined:!0,multiple:!0,value:t,onValueChange:n,children:[(0,w.jsx)(S,{value:`bold`,label:e.bold,tone:`plain`,size:`compact`,children:(0,w.jsx)(a,{icon:h})}),(0,w.jsx)(S,{value:`italic`,label:e.italic,tone:`plain`,size:`compact`,children:(0,w.jsx)(a,{icon:_})}),(0,w.jsx)(S,{value:`underline`,label:e.underline,tone:`plain`,size:`compact`,children:(0,w.jsx)(a,{icon:b})}),(0,w.jsx)(S,{value:`strike`,label:e.strike,tone:`plain`,size:`compact`,children:(0,w.jsx)(a,{icon:v})})]}),(0,w.jsx)(`p`,{style:{margin:0,fontWeight:t.includes(`bold`)?700:void 0,fontStyle:t.includes(`italic`)?`italic`:void 0,textDecoration:r.join(` `)||void 0},children:e.sentence})]})}function U(){let e=f(E);return(0,w.jsxs)(l,{children:[(0,w.jsx)(m,{id:`basic`,code:{ja:`import { Toggle } from "./ui/toggle";

export function Basic() {
  return <Toggle>未読のみ</Toggle>;
}`,zh:`import { Toggle } from "./ui/toggle";

export function Basic() {
  return <Toggle>只看未读</Toggle>;
}`,en:`import { Toggle } from "./ui/toggle";

export function Basic() {
  return <Toggle>Unread only</Toggle>;
}`,key:`toggle.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.tonesNote,of:D}),(0,w.jsx)(m,{id:`group`,code:{ja:`import { Toggle, ToggleGroup } from "./ui/toggle";

export function Group() {
  return (
    <ToggleGroup label="種類" defaultValue={["customer"]}>
      <Toggle value="customer">お客様</Toggle>
      <Toggle value="product">製品</Toggle>
      <Toggle value="person">人物</Toggle>
    </ToggleGroup>
  );
}`,zh:`import { Toggle, ToggleGroup } from "./ui/toggle";

export function Group() {
  return (
    <ToggleGroup label="种类" defaultValue={["customer"]}>
      <Toggle value="customer">客户</Toggle>
      <Toggle value="product">产品</Toggle>
      <Toggle value="person">人物</Toggle>
    </ToggleGroup>
  );
}`,en:`import { Toggle, ToggleGroup } from "./ui/toggle";

export function Group() {
  return (
    <ToggleGroup label="Type" defaultValue={["customer"]}>
      <Toggle value="customer">Customers</Toggle>
      <Toggle value="product">Products</Toggle>
      <Toggle value="person">People</Toggle>
    </ToggleGroup>
  );
}`,key:`toggle.code.group`},needs:{parts:[],packages:[]},title:e.group,note:e.groupNote,of:k}),(0,w.jsx)(m,{id:`several`,code:{ja:`import { useState } from "react";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Several() {
  const [kinds, setKinds] = useState(["customer", "person"]);
  return (
    <ToggleGroup label="種類" multiple value={kinds} onValueChange={setKinds}>
      <Toggle value="customer">お客様</Toggle>
      <Toggle value="product">製品</Toggle>
      <Toggle value="person">人物</Toggle>
      <Toggle value="term">用語</Toggle>
    </ToggleGroup>
  );
}`,zh:`import { useState } from "react";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Several() {
  const [kinds, setKinds] = useState(["customer", "person"]);
  return (
    <ToggleGroup label="种类" multiple value={kinds} onValueChange={setKinds}>
      <Toggle value="customer">客户</Toggle>
      <Toggle value="product">产品</Toggle>
      <Toggle value="person">人物</Toggle>
      <Toggle value="term">术语</Toggle>
    </ToggleGroup>
  );
}`,en:`import { useState } from "react";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Several() {
  const [kinds, setKinds] = useState(["customer", "person"]);
  return (
    <ToggleGroup label="Type" multiple value={kinds} onValueChange={setKinds}>
      <Toggle value="customer">Customers</Toggle>
      <Toggle value="product">Products</Toggle>
      <Toggle value="person">People</Toggle>
      <Toggle value="term">Terms</Toggle>
    </ToggleGroup>
  );
}`,key:`toggle.code.several`},needs:{parts:[],packages:[]},title:e.several,of:A}),(0,w.jsx)(m,{id:`pressed`,code:{ja:`import { Toggle } from "./ui/toggle";

export function Pressed() {
  return <Toggle defaultPressed>未読のみ</Toggle>;
}`,zh:`import { Toggle } from "./ui/toggle";

export function Pressed() {
  return <Toggle defaultPressed>只看未读</Toggle>;
}`,en:`import { Toggle } from "./ui/toggle";

export function Pressed() {
  return <Toggle defaultPressed>Unread only</Toggle>;
}`,key:`toggle.code.pressed`},needs:{parts:[],packages:[]},title:e.pressed,of:O}),(0,w.jsx)(m,{id:`tones`,code:{ja:`import { Toggle } from "./ui/toggle";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline">未読のみ</Toggle>
      <Toggle tone="quiet">未読のみ</Toggle>
      <Toggle tone="plain">未読のみ</Toggle>
    </div>
  );
}`,zh:`import { Toggle } from "./ui/toggle";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline">只看未读</Toggle>
      <Toggle tone="quiet">只看未读</Toggle>
      <Toggle tone="plain">只看未读</Toggle>
    </div>
  );
}`,en:`import { Toggle } from "./ui/toggle";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline">Unread only</Toggle>
      <Toggle tone="quiet">Unread only</Toggle>
      <Toggle tone="plain">Unread only</Toggle>
    </div>
  );
}`,key:`toggle.code.tones`},needs:{parts:[],packages:[]},title:e.tones,of:j}),(0,w.jsx)(m,{id:`pressed-tones`,code:{ja:`import { Toggle } from "./ui/toggle";

export function PressedTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" defaultPressed>
        未読のみ
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        未読のみ
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        未読のみ
      </Toggle>
    </div>
  );
}`,zh:`import { Toggle } from "./ui/toggle";

export function PressedTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" defaultPressed>
        只看未读
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        只看未读
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        只看未读
      </Toggle>
    </div>
  );
}`,en:`import { Toggle } from "./ui/toggle";

export function PressedTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" defaultPressed>
        Unread only
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        Unread only
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        Unread only
      </Toggle>
    </div>
  );
}`,key:`toggle.code.pressed-tones`},needs:{parts:[],packages:[]},title:e.pressedTones,of:M}),(0,w.jsx)(m,{id:`icon-only`,code:{ja:`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconOnly() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="ピン留め"
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label="ピン留め"
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label="ピン留め"
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,zh:`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconOnly() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="置顶"
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="quiet" label="置顶" pressedIcon={<Icon icon={PinFilled} />}>
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="plain" label="置顶" pressedIcon={<Icon icon={PinFilled} />}>
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,en:`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconOnly() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="Pin"
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="quiet" label="Pin" pressedIcon={<Icon icon={PinFilled} />}>
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="plain" label="Pin" pressedIcon={<Icon icon={PinFilled} />}>
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,key:`toggle.code.icon-only`},needs:{parts:[`icon`],packages:[`lucide-extended-react`]},title:e.iconOnly,note:e.iconNote,of:N}),(0,w.jsx)(m,{id:`pressed-icons`,code:{ja:`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function PressedIcons() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="ピン留め"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label="ピン留め"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label="ピン留め"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,zh:`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function PressedIcons() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="置顶"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label="置顶"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label="置顶"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,en:`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function PressedIcons() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="Pin"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label="Pin"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label="Pin"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,key:`toggle.code.pressed-icons`},needs:{parts:[`icon`],packages:[`lucide-extended-react`]},title:e.pressedIcons,of:P}),(0,w.jsx)(m,{id:`filled-when-on`,code:{ja:`import {
  BellFilled,
  BookmarkFilled,
  PinFilled,
  StarFilled,
} from "lucide-extended-react";
import { Bell, Bookmark, Pin, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function FilledWhenOn() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle
        label="ピン留め"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        label="お気に入り"
        pressedIcon={<Icon icon={StarFilled} />}
        defaultPressed
      >
        <Icon icon={Star} />
      </Toggle>
      <Toggle label="ブックマーク" pressedIcon={<Icon icon={BookmarkFilled} />}>
        <Icon icon={Bookmark} />
      </Toggle>
      <Toggle label="通知" pressedIcon={<Icon icon={BellFilled} />}>
        <Icon icon={Bell} />
      </Toggle>
    </div>
  );
}`,zh:`import {
  BellFilled,
  BookmarkFilled,
  PinFilled,
  StarFilled,
} from "lucide-extended-react";
import { Bell, Bookmark, Pin, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function FilledWhenOn() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle
        label="置顶"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        label="收藏"
        pressedIcon={<Icon icon={StarFilled} />}
        defaultPressed
      >
        <Icon icon={Star} />
      </Toggle>
      <Toggle label="书签" pressedIcon={<Icon icon={BookmarkFilled} />}>
        <Icon icon={Bookmark} />
      </Toggle>
      <Toggle label="通知" pressedIcon={<Icon icon={BellFilled} />}>
        <Icon icon={Bell} />
      </Toggle>
    </div>
  );
}`,en:`import {
  BellFilled,
  BookmarkFilled,
  PinFilled,
  StarFilled,
} from "lucide-extended-react";
import { Bell, Bookmark, Pin, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function FilledWhenOn() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle
        label="Pin"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        label="Favorite"
        pressedIcon={<Icon icon={StarFilled} />}
        defaultPressed
      >
        <Icon icon={Star} />
      </Toggle>
      <Toggle label="Bookmark" pressedIcon={<Icon icon={BookmarkFilled} />}>
        <Icon icon={Bookmark} />
      </Toggle>
      <Toggle label="Notifications" pressedIcon={<Icon icon={BellFilled} />}>
        <Icon icon={Bell} />
      </Toggle>
    </div>
  );
}`,key:`toggle.code.filled-when-on`},needs:{parts:[`icon`],packages:[`lucide-extended-react`]},title:e.filled,note:e.filledNote,of:F}),(0,w.jsx)(m,{id:`joined`,code:{ja:`import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Joined() {
  return (
    <ToggleGroup label="文字の書式" joined multiple defaultValue={["bold"]}>
      <Toggle value="bold" label="太字" tone="plain" size="compact">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle value="italic" label="斜体" tone="plain" size="compact">
        <Icon icon={Italic} />
      </Toggle>
      <Toggle value="underline" label="下線" tone="plain" size="compact">
        <Icon icon={Underline} />
      </Toggle>
    </ToggleGroup>
  );
}`,zh:`import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Joined() {
  return (
    <ToggleGroup label="文字格式" joined multiple defaultValue={["bold"]}>
      <Toggle value="bold" label="粗体" tone="plain" size="compact">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle value="italic" label="斜体" tone="plain" size="compact">
        <Icon icon={Italic} />
      </Toggle>
      <Toggle value="underline" label="下划线" tone="plain" size="compact">
        <Icon icon={Underline} />
      </Toggle>
    </ToggleGroup>
  );
}`,en:`import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Joined() {
  return (
    <ToggleGroup label="Text style" joined multiple defaultValue={["bold"]}>
      <Toggle value="bold" label="Bold" tone="plain" size="compact">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle value="italic" label="Italic" tone="plain" size="compact">
        <Icon icon={Italic} />
      </Toggle>
      <Toggle value="underline" label="Underline" tone="plain" size="compact">
        <Icon icon={Underline} />
      </Toggle>
    </ToggleGroup>
  );
}`,key:`toggle.code.joined`},needs:{parts:[`icon`],packages:[]},title:e.joined,note:e.joinedNote,of:B}),(0,w.jsx)(m,{id:`disabled`,code:{ja:`import { Toggle } from "./ui/toggle";

export function Disabled() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>未読のみ</Toggle>
      <Toggle disabled defaultPressed>
        未読のみ
      </Toggle>
    </div>
  );
}`,zh:`import { Toggle } from "./ui/toggle";

export function Disabled() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>只看未读</Toggle>
      <Toggle disabled defaultPressed>
        只看未读
      </Toggle>
    </div>
  );
}`,en:`import { Toggle } from "./ui/toggle";

export function Disabled() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>Unread only</Toggle>
      <Toggle disabled defaultPressed>
        Unread only
      </Toggle>
    </div>
  );
}`,key:`toggle.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:I}),(0,w.jsx)(m,{id:`sizes`,code:{ja:`import { StarFilled } from "lucide-extended-react";
import { Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        size="regular"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        お気に入り
      </Toggle>
      <Toggle
        size="small"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        お気に入り
      </Toggle>
      <Toggle
        size="compact"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        お気に入り
      </Toggle>
      <Toggle
        size="tiny"
        leading={<Icon icon={Star} size={14} />}
        pressedIcon={<Icon icon={StarFilled} size={14} />}
      >
        お気に入り
      </Toggle>
    </div>
  );
}`,zh:`import { StarFilled } from "lucide-extended-react";
import { Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        size="regular"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        收藏
      </Toggle>
      <Toggle
        size="small"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        收藏
      </Toggle>
      <Toggle
        size="compact"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        收藏
      </Toggle>
      <Toggle
        size="tiny"
        leading={<Icon icon={Star} size={14} />}
        pressedIcon={<Icon icon={StarFilled} size={14} />}
      >
        收藏
      </Toggle>
    </div>
  );
}`,en:`import { StarFilled } from "lucide-extended-react";
import { Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        size="regular"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        Favorite
      </Toggle>
      <Toggle
        size="small"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        Favorite
      </Toggle>
      <Toggle
        size="compact"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        Favorite
      </Toggle>
      <Toggle
        size="tiny"
        leading={<Icon icon={Star} size={14} />}
        pressedIcon={<Icon icon={StarFilled} size={14} />}
      >
        Favorite
      </Toggle>
    </div>
  );
}`,key:`toggle.code.sizes`},needs:{parts:[`icon`],packages:[`lucide-extended-react`]},title:e.sizes,of:L}),(0,w.jsx)(m,{id:`with-count`,code:{ja:`import { Toggle } from "./ui/toggle";

export function WithCount() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" count={12} defaultPressed>
        自分の担当
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        自分の担当
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        自分の担当
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        自分の担当
      </Toggle>
    </div>
  );
}`,zh:`import { Toggle } from "./ui/toggle";

export function WithCount() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" count={12} defaultPressed>
        我负责的
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        我负责的
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        我负责的
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        我负责的
      </Toggle>
    </div>
  );
}`,en:`import { Toggle } from "./ui/toggle";

export function WithCount() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" count={12} defaultPressed>
        Mine
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        Mine
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        Mine
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        Mine
      </Toggle>
    </div>
  );
}`,key:`toggle.code.with-count`},needs:{parts:[],packages:[]},title:e.counted,of:R}),(0,w.jsx)(m,{id:`icon-sizes`,code:{ja:`import { Bold } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" label="太字" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label="太字" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label="太字" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label="太字" tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </div>
  );
}`,zh:`import { Bold } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" label="粗体" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label="粗体" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label="粗体" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label="粗体" tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </div>
  );
}`,en:`import { Bold } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" label="Bold" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label="Bold" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label="Bold" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label="Bold" tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </div>
  );
}`,key:`toggle.code.icon-sizes`},needs:{parts:[`icon`],packages:[]},title:e.iconSizes,of:z}),(0,w.jsx)(m,{id:`following`,code:{ja:`import { BellFilled } from "lucide-extended-react";
import { Bell } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Following() {
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={Bell} />}
      pressedIcon={<Icon icon={BellFilled} />}
    >
      更新を受け取る
    </Toggle>
  );
}`,zh:`import { BellFilled } from "lucide-extended-react";
import { Bell } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Following() {
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={Bell} />}
      pressedIcon={<Icon icon={BellFilled} />}
    >
      订阅更新
    </Toggle>
  );
}`,en:`import { BellFilled } from "lucide-extended-react";
import { Bell } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Following() {
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={Bell} />}
      pressedIcon={<Icon icon={BellFilled} />}
    >
      Follow updates
    </Toggle>
  );
}`,key:`toggle.code.following`},needs:{parts:[`icon`],packages:[`lucide-extended-react`]},title:e.scene,of:V}),(0,w.jsx)(m,{id:`styled-sentence`,code:{ja:`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function StyledSentence() {
  const [styles, setStyles] = useState(["bold"]);
  const lines = [
    styles.includes("underline") && "underline",
    styles.includes("strike") && "line-through",
  ].filter(Boolean);
  return (
    <div
      style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="文字の書式"
        joined
        multiple
        value={styles}
        onValueChange={setStyles}
      >
        <Toggle value="bold" label="太字" tone="plain" size="compact">
          <Icon icon={Bold} />
        </Toggle>
        <Toggle value="italic" label="斜体" tone="plain" size="compact">
          <Icon icon={Italic} />
        </Toggle>
        <Toggle value="underline" label="下線" tone="plain" size="compact">
          <Icon icon={Underline} />
        </Toggle>
        <Toggle value="strike" label="取り消し線" tone="plain" size="compact">
          <Icon icon={Strikethrough} />
        </Toggle>
      </ToggleGroup>
      <p
        style={{
          margin: 0,
          fontWeight: styles.includes("bold") ? 700 : undefined,
          fontStyle: styles.includes("italic") ? "italic" : undefined,
          textDecoration: lines.join(" ") || undefined,
        }}
      >
        選んだ書式がこのテキストに反映されます。
      </p>
    </div>
  );
}`,zh:`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function StyledSentence() {
  const [styles, setStyles] = useState(["bold"]);
  const lines = [
    styles.includes("underline") && "underline",
    styles.includes("strike") && "line-through",
  ].filter(Boolean);
  return (
    <div
      style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="文字格式"
        joined
        multiple
        value={styles}
        onValueChange={setStyles}
      >
        <Toggle value="bold" label="粗体" tone="plain" size="compact">
          <Icon icon={Bold} />
        </Toggle>
        <Toggle value="italic" label="斜体" tone="plain" size="compact">
          <Icon icon={Italic} />
        </Toggle>
        <Toggle value="underline" label="下划线" tone="plain" size="compact">
          <Icon icon={Underline} />
        </Toggle>
        <Toggle value="strike" label="删除线" tone="plain" size="compact">
          <Icon icon={Strikethrough} />
        </Toggle>
      </ToggleGroup>
      <p
        style={{
          margin: 0,
          fontWeight: styles.includes("bold") ? 700 : undefined,
          fontStyle: styles.includes("italic") ? "italic" : undefined,
          textDecoration: lines.join(" ") || undefined,
        }}
      >
        选中的格式会直接应用到这句话上。
      </p>
    </div>
  );
}`,en:`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function StyledSentence() {
  const [styles, setStyles] = useState(["bold"]);
  const lines = [
    styles.includes("underline") && "underline",
    styles.includes("strike") && "line-through",
  ].filter(Boolean);
  return (
    <div
      style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="Text style"
        joined
        multiple
        value={styles}
        onValueChange={setStyles}
      >
        <Toggle value="bold" label="Bold" tone="plain" size="compact">
          <Icon icon={Bold} />
        </Toggle>
        <Toggle value="italic" label="Italic" tone="plain" size="compact">
          <Icon icon={Italic} />
        </Toggle>
        <Toggle value="underline" label="Underline" tone="plain" size="compact">
          <Icon icon={Underline} />
        </Toggle>
        <Toggle
          value="strike"
          label="Strikethrough"
          tone="plain"
          size="compact"
        >
          <Icon icon={Strikethrough} />
        </Toggle>
      </ToggleGroup>
      <p
        style={{
          margin: 0,
          fontWeight: styles.includes("bold") ? 700 : undefined,
          fontStyle: styles.includes("italic") ? "italic" : undefined,
          textDecoration: lines.join(" ") || undefined,
        }}
      >
        This sentence reflects the selected styles.
      </p>
    </div>
  );
}`,key:`toggle.code.styled-sentence`},needs:{parts:[`icon`],packages:[]},title:e.styled,of:H})]})}export{U as default,T as meta,E as texts};