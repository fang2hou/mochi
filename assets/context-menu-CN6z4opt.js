import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Al as t,As as n,Au as r,Cd as i,Cl as a,Di as o,El as s,Gc as c,Hc as l,Id as u,Ii as d,Ji as f,Kc as p,Li as m,Ll as h,Mi as g,Ms as _,Ni as v,Ns as y,Pi as b,Pu as ee,Ri as x,Ti as te,Ul as S,Yu as C,ai as w,b as T,bd as E,bl as D,ci as O,d as k,di as A,fi as j,gu as M,hu as N,ii as P,js as F,ju as I,l as ne,md as L,mi as re,mu as R,o as ie,pi as ae,qi as z,ri as oe,si as se,ti as ce,tu as le,ui as ue,vl as B,y as V,zi as H}from"./index-BQNLF7kw.js";import{t as de}from"./folder-input-7S6aHfNl.js";import{t as U}from"./pencil-Cojp3NIc.js";import{t as W}from"./pin-DIHVbMmV.js";var G=e(u(),1),K=r();function fe(e){let[t,n]=G.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=G.useRef(null),i=G.useRef(null),a=G.useRef(null),s=G.useRef(null),c=G.useRef(!0),u=G.useRef(null),f=l(),p=G.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:a,backdropRef:r,internalBackdropRef:i,positionerRef:s,allowMouseUpTriggerRef:c,initialCursorPointRef:u,rootId:f}),[t,f]);return(0,K.jsx)(d.Provider,{value:p,children:(0,K.jsx)(x.Provider,{value:void 0,children:(0,K.jsx)(o,{...e})})})}var q=500,J=G.forwardRef(function(e,t){let{render:n,className:r,style:i,...o}=e,{setAnchor:l,actionsRef:u,internalBackdropRef:d,backdropRef:f,positionerRef:h,allowMouseUpTriggerRef:g,initialCursorPointRef:_,rootId:v}=m(!1),{store:y}=H(!1),b=y.useState(`open`),x=y.useState(`disabled`),S=G.useRef(null),C=G.useRef(null),w=a(),T=a(),E=G.useRef(!1),O=G.useRef(null);function k(e,t,n){let r=n.type.startsWith(`touch`);_.current={x:e,y:t},l({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),E.current=!1,u.current?.setOpen(!0,D(B,n)),T.start(q,()=>{E.current=!0})}function A(e){if(x)return;g.current=!0,c(e),k(e.clientX,e.clientY,e.nativeEvent);let t=M(S.current);O.current?.abort();let n=new AbortController;O.current=n,t.addEventListener(`mouseup`,e=>{if(g.current=!1,!E.current)return;T.clear(),E.current=!1;let t=N(e);R(h.current,t)||v&&t&&te(t)===v||u.current?.setOpen(!1,D(p,e))},{once:!0,signal:n.signal})}function j(){w.clear(),C.current=null}function P(e){if(x||(g.current=!1,e.touches.length!==1)){j();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};C.current=n,w.start(q,()=>{k(n.x,n.y,e.nativeEvent)})}function F(e){if(e.touches.length!==1)j();else if(w.isStarted()&&C.current){let t=e.touches[0],n=Math.abs(t.clientX-C.current.x),r=Math.abs(t.clientY-C.current.y);(n>10||r>10)&&j()}}return G.useEffect(()=>()=>{O.current?.abort()},[]),G.useEffect(()=>{function e(e){if(x)return;let t=N(e);(R(S.current,t)||R(d.current,t)||R(f.current,t))&&e.preventDefault()}let t=M(S.current);return s(t,`contextmenu`,e)},[f,x,d]),ee(`div`,e,{state:{open:b},ref:[S,t],props:[{onContextMenu:A,onTouchStart:P,onTouchMove:F,onTouchEnd:j,onTouchCancel:j,style:{WebkitTouchCallout:`none`}},o],stateAttributesMapping:le})}),pe=g;function Y({children:e,...t}){return(0,K.jsx)(fe,{...t,children:(0,K.jsx)(n,{children:e})})}function X({ref:e,...t}){return(0,K.jsx)(J,{ref:y(e),...t})}function Z({label:e,container:t,className:n,positionerClassName:r,side:i,align:a,sideOffset:o,alignOffset:s,anchor:c,collisionPadding:l=12,collisionBoundary:u,collisionAvoidance:d,...f}){let[p,m]=F(c);return(0,K.jsx)(v,{container:_(t),children:(0,K.jsx)(pe,{ref:m,className:I(`ui-menu__positioner`,r,p),side:i,align:a,sideOffset:o,alignOffset:s,anchor:c,collisionPadding:l,collisionBoundary:u,collisionAvoidance:d,children:(0,K.jsx)(b,{"aria-label":e,className:I(`ui-menu ui-chrome`,h,n),...f})})})}var me={title:{ja:`コンテキストメニュー`,zh:`上下文菜单`,en:`Context menu`},group:`actions`},Q=f({ja:{radio:`単一選択`,sort:`並び順`,byName:`名前順`,byDate:`日付順`,area:`基本`,areaNote:`右クリックか、タッチ端末の長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルリスト`,sceneNote:``,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{radio:`单选项`,sort:`排序方式`,byName:`按名称`,byDate:`按日期`,area:`基本用法`,areaNote:`在区域内点鼠标右键，或在触屏上长按打开。`,here:`在这里点击右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`在任意一行上点击右键，即可打开对应文件的操作菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`置顶`,remove:`删除`},en:{radio:`Radio items`,sort:`Sort by`,byName:`Name`,byDate:`Date`,area:`Basic`,areaNote:`Right-click, or long-press on a touch screen, to open the menu.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`File list`,sceneNote:``,file1:`Launch kickoff notes`,file2:`Q2 roadmap`,file3:`Customer interview takeaways`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to top`,remove:`Delete`}},`context-menu.texts`);function he(){let e=z(Q),[n,r]=(0,G.useState)(!1);return(0,K.jsxs)(Y,{onOpenChange:r,children:[(0,K.jsx)(X,{className:`ui-chrome`,style:{display:`grid`,placeItems:`center`,width:420,maxWidth:`100%`,height:140,border:`1px dashed var(--color-border-strong)`,borderColor:n?`var(--color-accent-ink)`:void 0,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`,color:`var(--color-text-3)`,fontSize:`var(--text-note)`},children:e.here}),(0,K.jsxs)(Z,{children:[(0,K.jsxs)(w,{children:[(0,K.jsx)(t,{icon:i}),e.copy,(0,K.jsx)(A,{children:`⌘C`})]}),(0,K.jsxs)(w,{children:[(0,K.jsx)(t,{icon:L}),e.copyLink]}),(0,K.jsxs)(w,{disabled:!0,children:[(0,K.jsx)(t,{icon:U}),e.edit]})]})]})}function ge(){let e=z(Q),[t,n]=(0,G.useState)(`name`);return(0,K.jsxs)(Y,{children:[(0,K.jsx)(X,{render:(0,K.jsx)(S,{tone:`ghost`}),children:e.here}),(0,K.jsx)(Z,{children:(0,K.jsxs)(oe,{children:[(0,K.jsx)(P,{children:e.sort}),(0,K.jsxs)(se,{value:t,onValueChange:n,children:[(0,K.jsx)(O,{value:`name`,children:e.byName}),(0,K.jsx)(O,{value:`date`,children:e.byDate})]})]})})]})}function _e(){let e=z(Q);return(0,K.jsxs)(ie,{size:`compact`,style:{width:420,maxWidth:`100%`,padding:`var(--space-2)`,border:`1px solid var(--color-border)`,borderRadius:`var(--radius-button-group)`,cornerShape:`squircle`},children:[(0,K.jsx)($,{title:e.file1}),(0,K.jsx)($,{title:e.file2}),(0,K.jsx)($,{title:e.file3})]})}function $({title:e}){let n=z(Q),[r,a]=(0,G.useState)(!1),[o,s]=(0,G.useState)(!1);return(0,K.jsxs)(Y,{onOpenChange:a,children:[(0,K.jsx)(X,{render:(0,K.jsx)(ne,{}),children:(0,K.jsxs)(k,{render:(0,K.jsx)(`div`,{}),className:`ui-chrome`,style:{background:r?`var(--color-sunken)`:void 0},children:[(0,K.jsx)(t,{icon:E,size:20}),(0,K.jsx)(`span`,{style:{flex:1,fontWeight:500},children:e}),o&&(0,K.jsx)(t,{icon:W})]})}),(0,K.jsxs)(Z,{label:n.actionsOf(e),children:[(0,K.jsxs)(w,{children:[(0,K.jsx)(t,{icon:U}),n.rename,(0,K.jsx)(A,{children:`F2`})]}),(0,K.jsxs)(w,{children:[(0,K.jsx)(t,{icon:i}),n.duplicate]}),(0,K.jsxs)(j,{children:[(0,K.jsxs)(re,{children:[(0,K.jsx)(t,{icon:de}),n.move]}),(0,K.jsxs)(ae,{children:[(0,K.jsx)(w,{children:n.meetings}),(0,K.jsx)(w,{children:n.planning}),(0,K.jsx)(w,{children:n.research})]})]}),(0,K.jsxs)(ce,{checked:o,onCheckedChange:s,children:[(0,K.jsx)(t,{icon:W}),n.pin]}),(0,K.jsx)(ue,{}),(0,K.jsxs)(w,{tone:`danger`,children:[(0,K.jsx)(t,{icon:C}),n.remove]})]})]})}function ve(){let e=z(Q);return(0,K.jsxs)(T,{children:[(0,K.jsx)(V,{id:`basic`,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger
        className="ui-chrome"
        style={{
          display: "grid",
          placeItems: "center",
          width: 420,
          maxWidth: "100%",
          height: 140,
          border: "1px dashed var(--color-border-strong)",
          borderColor: open ? "var(--color-accent-ink)" : undefined,
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
          color: "var(--color-text-3)",
          fontSize: "var(--text-note)",
        }}
      >
        ここを右クリック
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Icon icon={Copy} />
          コピー
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Link} />
          リンクをコピー
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Icon icon={Pencil} />
          編集
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,zh:`import { Copy, Link, Pencil } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger
        className="ui-chrome"
        style={{
          display: "grid",
          placeItems: "center",
          width: 420,
          maxWidth: "100%",
          height: 140,
          border: "1px dashed var(--color-border-strong)",
          borderColor: open ? "var(--color-accent-ink)" : undefined,
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
          color: "var(--color-text-3)",
          fontSize: "var(--text-note)",
        }}
      >
        在这里点击右键
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Icon icon={Copy} />
          复制
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Link} />
          复制链接
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Icon icon={Pencil} />
          编辑
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,en:`import { Copy, Link, Pencil } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger
        className="ui-chrome"
        style={{
          display: "grid",
          placeItems: "center",
          width: 420,
          maxWidth: "100%",
          height: 140,
          border: "1px dashed var(--color-border-strong)",
          borderColor: open ? "var(--color-accent-ink)" : undefined,
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
          color: "var(--color-text-3)",
          fontSize: "var(--text-note)",
        }}
      >
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Icon icon={Copy} />
          Copy
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Link} />
          Copy link
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Icon icon={Pencil} />
          Edit
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,key:`context-menu.code.basic`},needs:{parts:[],packages:[]},title:e.area,note:e.areaNote,of:he}),(0,K.jsx)(V,{id:`radio-items`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from "./ui/context-menu";

export function RadioItems() {
  const [order, setOrder] = useState("name");
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<Button tone="ghost" />}>
        ここを右クリック
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuGroupLabel>並び順</ContextMenuGroupLabel>
          <ContextMenuRadioGroup value={order} onValueChange={setOrder}>
            <ContextMenuRadioItem value="name">名前順</ContextMenuRadioItem>
            <ContextMenuRadioItem value="date">日付順</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from "./ui/context-menu";

export function RadioItems() {
  const [order, setOrder] = useState("name");
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<Button tone="ghost" />}>
        在这里点击右键
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuGroupLabel>排序方式</ContextMenuGroupLabel>
          <ContextMenuRadioGroup value={order} onValueChange={setOrder}>
            <ContextMenuRadioItem value="name">按名称</ContextMenuRadioItem>
            <ContextMenuRadioItem value="date">按日期</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from "./ui/context-menu";

export function RadioItems() {
  const [order, setOrder] = useState("name");
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<Button tone="ghost" />}>
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuGroupLabel>Sort by</ContextMenuGroupLabel>
          <ContextMenuRadioGroup value={order} onValueChange={setOrder}>
            <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
            <ContextMenuRadioItem value="date">Date</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,key:`context-menu.code.radio-items`},needs:{parts:[`button`],packages:[]},title:e.radio,of:ge}),(0,K.jsx)(V,{id:`file-list`,code:{ja:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow } from "./ui/list";

export function FileList() {
  return (
    <List
      size="compact"
      style={{
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-button-group)",
        cornerShape: "squircle",
      }}
    >
      <FileRow title="キックオフの議事録" />
      <FileRow title="来期の計画メモ" />
      <FileRow title="お客様インタビューのまとめ" />
    </List>
  );
}

function FileRow({ title }: { readonly title: string }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger render={<ListItem />}>
        <ListRow
          render={<div />}
          className="ui-chrome"
          style={{ background: open ? "var(--color-sunken)" : undefined }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, fontWeight: 500 }}>{title}</span>
          {pinned && <Icon icon={Pin} />}
        </ListRow>
      </ContextMenuTrigger>
      <ContextMenuContent label={\`\${title}の操作\`}>
        <ContextMenuItem>
          <Icon icon={Pencil} />
          名前を変更
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Copy} />
          複製
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Icon icon={FolderInput} />
            移動
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>会議</ContextMenuItem>
            <ContextMenuItem>企画</ContextMenuItem>
            <ContextMenuItem>調査</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          <Icon icon={Pin} />
          上部に固定
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          <Icon icon={Trash2} />
          削除
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,zh:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow } from "./ui/list";

export function FileList() {
  return (
    <List
      size="compact"
      style={{
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-button-group)",
        cornerShape: "squircle",
      }}
    >
      <FileRow title="启动会纪要" />
      <FileRow title="下一季度计划备忘" />
      <FileRow title="客户访谈汇总" />
    </List>
  );
}

function FileRow({ title }: { readonly title: string }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger render={<ListItem />}>
        <ListRow
          render={<div />}
          className="ui-chrome"
          style={{ background: open ? "var(--color-sunken)" : undefined }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, fontWeight: 500 }}>{title}</span>
          {pinned && <Icon icon={Pin} />}
        </ListRow>
      </ContextMenuTrigger>
      <ContextMenuContent label={\`\${title}的操作\`}>
        <ContextMenuItem>
          <Icon icon={Pencil} />
          重命名
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Copy} />
          创建副本
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Icon icon={FolderInput} />
            移动
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>会议</ContextMenuItem>
            <ContextMenuItem>策划</ContextMenuItem>
            <ContextMenuItem>调研</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          <Icon icon={Pin} />
          置顶
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          <Icon icon={Trash2} />
          删除
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,en:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow } from "./ui/list";

export function FileList() {
  return (
    <List
      size="compact"
      style={{
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-button-group)",
        cornerShape: "squircle",
      }}
    >
      <FileRow title="Launch kickoff notes" />
      <FileRow title="Q2 roadmap" />
      <FileRow title="Customer interview takeaways" />
    </List>
  );
}

function FileRow({ title }: { readonly title: string }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger render={<ListItem />}>
        <ListRow
          render={<div />}
          className="ui-chrome"
          style={{ background: open ? "var(--color-sunken)" : undefined }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, fontWeight: 500 }}>{title}</span>
          {pinned && <Icon icon={Pin} />}
        </ListRow>
      </ContextMenuTrigger>
      <ContextMenuContent label={\`Actions for \${title}\`}>
        <ContextMenuItem>
          <Icon icon={Pencil} />
          Rename
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Copy} />
          Duplicate
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Icon icon={FolderInput} />
            Move
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Meetings</ContextMenuItem>
            <ContextMenuItem>Planning</ContextMenuItem>
            <ContextMenuItem>Research</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          <Icon icon={Pin} />
          Pin to top
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          <Icon icon={Trash2} />
          Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,key:`context-menu.code.file-list`},needs:{parts:[`list`],packages:[]},title:e.scene,note:e.sceneNote,of:_e})]})}export{ve as default,me as meta,Q as texts};