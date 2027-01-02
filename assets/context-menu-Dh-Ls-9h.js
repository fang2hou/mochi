import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$l as t,$u as n,Al as r,Bi as i,Bl as a,Bs as o,Fu as s,Hi as c,Hs as l,Ii as u,Il as d,Iu as f,Ji as p,Li as m,Nl as h,Od as g,Ol as _,Pu as v,Qc as y,Ri as b,Sd as x,Ui as ee,Us as S,Vi as te,Vs as C,Wd as w,Yi as T,_i as E,ai as D,b as O,ci as k,di as A,f as j,fi as M,gi as N,hi as P,iu as F,jd as I,ji as ne,ki as re,li as L,lu as ie,mi as ae,nl as oe,ql as se,s as ce,si as le,tl as R,u as z,uu as B,vi as V,x as H,xu as U}from"./index-CM4ERr-A.js";import{t as ue}from"./folder-input-CugFJvn9.js";import{t as W}from"./pencil-BPlHjhpd.js";import{t as G}from"./pin-BQAD9fXr.js";var K=e(w(),1),q=ie();function de(e){let[t,n]=K.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=K.useRef(null),a=K.useRef(null),o=K.useRef(null),s=K.useRef(null),l=K.useRef(!0),u=K.useRef(null),d=y(),f=K.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:o,backdropRef:r,internalBackdropRef:a,positionerRef:s,allowMouseUpTriggerRef:l,initialCursorPointRef:u,rootId:d}),[t,d]);return(0,q.jsx)(i.Provider,{value:f,children:(0,q.jsx)(c.Provider,{value:void 0,children:(0,q.jsx)(ne,{...e})})})}var J=500,fe=K.forwardRef(function(e,t){let{render:n,className:i,style:a,...o}=e,{setAnchor:c,actionsRef:l,internalBackdropRef:u,backdropRef:p,positionerRef:m,allowMouseUpTriggerRef:g,initialCursorPointRef:y,rootId:b}=te(!1),{store:x}=ee(!1),S=x.useState(`open`),C=x.useState(`disabled`),w=K.useRef(null),T=K.useRef(null),E=h(),D=h(),O=K.useRef(!1),k=K.useRef(null);function A(e,t,n){let i=n.type.startsWith(`touch`);y.current={x:e,y:t},c({getBoundingClientRect(){return DOMRect.fromRect({width:i?10:0,height:i?10:0,x:e,y:t})}}),O.current=!1,l.current?.setOpen(!0,r(_,n)),D.start(J,()=>{O.current=!0})}function j(e){if(C)return;g.current=!0,R(e),A(e.clientX,e.clientY,e.nativeEvent);let t=f(w.current);k.current?.abort();let n=new AbortController;k.current=n,t.addEventListener(`mouseup`,e=>{if(g.current=!1,!O.current)return;D.clear(),O.current=!1;let t=s(e);v(m.current,t)||b&&t&&re(t)===b||l.current?.setOpen(!1,r(oe,e))},{once:!0,signal:n.signal})}function M(){E.clear(),T.current=null}function N(e){if(C||(g.current=!1,e.touches.length!==1)){M();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};T.current=n,E.start(J,()=>{A(n.x,n.y,e.nativeEvent)})}function P(e){if(e.touches.length!==1)M();else if(E.isStarted()&&T.current){let t=e.touches[0],n=Math.abs(t.clientX-T.current.x),r=Math.abs(t.clientY-T.current.y);(n>10||r>10)&&M()}}return K.useEffect(()=>()=>{k.current?.abort()},[]),K.useEffect(()=>{function e(e){if(C)return;let t=s(e);(v(w.current,t)||v(u.current,t)||v(p.current,t))&&e.preventDefault()}let t=f(w.current);return d(t,`contextmenu`,e)},[p,C,u]),B(`div`,e,{state:{open:S},ref:[w,t],props:[{onContextMenu:j,onTouchStart:N,onTouchMove:P,onTouchEnd:M,onTouchCancel:M,style:{WebkitTouchCallout:`none`}},o],stateAttributesMapping:U})}),pe=u;function Y({children:e,...t}){return(0,q.jsx)(de,{...t,children:(0,q.jsx)(o,{children:e})})}function X({ref:e,...t}){return(0,q.jsx)(fe,{ref:S(e),...t})}function Z({label:e,container:t,className:n,positionerClassName:r,side:i,align:a,sideOffset:o,alignOffset:s,anchor:c,collisionPadding:u=12,collisionBoundary:d,collisionAvoidance:f,...p}){let[h,g]=C(c);return(0,q.jsx)(m,{container:l(t),children:(0,q.jsx)(pe,{ref:g,className:F(`ui-menu__positioner`,r,h),side:i,align:a,sideOffset:o,alignOffset:s,anchor:c,collisionPadding:u,collisionBoundary:d,collisionAvoidance:f,children:(0,q.jsx)(b,{"aria-label":e,className:F(`ui-menu ui-chrome`,se,n),...p})})})}var me={title:{ja:`コンテキストメニュー`,zh:`上下文菜单`,en:`Context menu`},group:`actions`},Q=T({ja:{radio:`単一選択`,sort:`並び順`,byName:`名前順`,byDate:`日付順`,area:`基本`,areaNote:`右クリックか、タッチ端末の長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルリスト`,sceneNote:``,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{radio:`单选项`,sort:`排序方式`,byName:`按名称`,byDate:`按日期`,area:`基本用法`,areaNote:`在区域内点鼠标右键，或在触屏上长按打开。`,here:`在这里点击右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`在任意一行上点击右键，即可打开对应文件的操作菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`置顶`,remove:`删除`},en:{radio:`Radio items`,sort:`Sort by`,byName:`Name`,byDate:`Date`,area:`Basic`,areaNote:`Right-click, or long-press on a touch screen, to open the menu.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`File list`,sceneNote:``,file1:`Launch kickoff notes`,file2:`Q2 roadmap`,file3:`Customer interview takeaways`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to top`,remove:`Delete`}},`context-menu.texts`);function he(){let e=p(Q),[t,n]=(0,K.useState)(!1);return(0,q.jsxs)(Y,{onOpenChange:n,children:[(0,q.jsx)(X,{className:`ui-chrome`,style:{display:`grid`,placeItems:`center`,width:420,maxWidth:`100%`,height:140,border:`1px dashed var(--color-border-strong)`,borderColor:t?`var(--color-accent-ink)`:void 0,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`,color:`var(--color-text-3)`,fontSize:`var(--text-note)`},children:e.here}),(0,q.jsxs)(Z,{children:[(0,q.jsxs)(L,{children:[(0,q.jsx)(a,{icon:I}),e.copy,(0,q.jsx)(P,{children:`⌘C`})]}),(0,q.jsxs)(L,{children:[(0,q.jsx)(a,{icon:x}),e.copyLink]}),(0,q.jsxs)(L,{disabled:!0,children:[(0,q.jsx)(a,{icon:W}),e.edit]})]})]})}function ge(){let e=p(Q),[n,r]=(0,K.useState)(`name`);return(0,q.jsxs)(Y,{children:[(0,q.jsx)(X,{render:(0,q.jsx)(t,{tone:`ghost`}),children:e.here}),(0,q.jsx)(Z,{children:(0,q.jsxs)(le,{children:[(0,q.jsx)(k,{children:e.sort}),(0,q.jsxs)(A,{value:n,onValueChange:r,children:[(0,q.jsx)(M,{value:`name`,children:e.byName}),(0,q.jsx)(M,{value:`date`,children:e.byDate})]})]})})]})}function _e(){let e=p(Q);return(0,q.jsxs)(ce,{size:`compact`,style:{width:420,maxWidth:`100%`,padding:`var(--space-2)`,border:`1px solid var(--color-border)`,borderRadius:`var(--radius-button-group)`,cornerShape:`squircle`},children:[(0,q.jsx)($,{title:e.file1}),(0,q.jsx)($,{title:e.file2}),(0,q.jsx)($,{title:e.file3})]})}function $({title:e}){let t=p(Q),[r,i]=(0,K.useState)(!1),[o,s]=(0,K.useState)(!1);return(0,q.jsxs)(Y,{onOpenChange:i,children:[(0,q.jsx)(X,{render:(0,q.jsx)(z,{}),children:(0,q.jsxs)(j,{render:(0,q.jsx)(`div`,{}),className:`ui-chrome`,style:{background:r?`var(--color-sunken)`:void 0},children:[(0,q.jsx)(a,{icon:g,size:20}),(0,q.jsx)(`span`,{style:{flex:1,fontWeight:500},children:e}),o&&(0,q.jsx)(a,{icon:G})]})}),(0,q.jsxs)(Z,{label:t.actionsOf(e),children:[(0,q.jsxs)(L,{children:[(0,q.jsx)(a,{icon:W}),t.rename,(0,q.jsx)(P,{children:`F2`})]}),(0,q.jsxs)(L,{children:[(0,q.jsx)(a,{icon:I}),t.duplicate]}),(0,q.jsxs)(N,{children:[(0,q.jsxs)(V,{children:[(0,q.jsx)(a,{icon:ue}),t.move]}),(0,q.jsxs)(E,{children:[(0,q.jsx)(L,{children:t.meetings}),(0,q.jsx)(L,{children:t.planning}),(0,q.jsx)(L,{children:t.research})]})]}),(0,q.jsxs)(D,{checked:o,onCheckedChange:s,children:[(0,q.jsx)(a,{icon:G}),t.pin]}),(0,q.jsx)(ae,{}),(0,q.jsxs)(L,{tone:`danger`,children:[(0,q.jsx)(a,{icon:n}),t.remove]})]})]})}function ve(){let e=p(Q);return(0,q.jsxs)(H,{children:[(0,q.jsx)(O,{id:`basic`,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
}`,key:`context-menu.code.basic`},needs:{parts:[],packages:[]},title:e.area,note:e.areaNote,of:he}),(0,q.jsx)(O,{id:`radio-items`,code:{ja:`import { useState } from "react";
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
}`,key:`context-menu.code.radio-items`},needs:{parts:[`button`],packages:[]},title:e.radio,of:ge}),(0,q.jsx)(O,{id:`file-list`,code:{ja:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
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