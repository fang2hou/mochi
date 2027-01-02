import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Bi as t,Fd as n,Gi as r,Gs as i,Il as a,Jd as o,Ki as s,Ks as c,Lu as l,Md as u,Mi as d,Nl as f,Pi as p,Qi as m,Ru as h,Td as g,Ui as _,Ul as v,Us as y,Vi as b,Wi as ee,Ws as x,Xl as S,Zi as C,_i as w,al as te,b as T,bi as E,ci as D,di as O,f as k,fi as A,fu as j,hi as M,il as ne,jl as re,mi as N,nd as P,nu as ie,pu as F,s as ae,su as I,tl as L,u as oe,ui as se,vi as R,wu as ce,x as le,xi as z,yi as B,zi as V,zl as H,zu as U}from"./index-DU5dCm-t.js";import{t as ue}from"./folder-input-D4xqo8zq.js";import{t as W}from"./pencil-Df6_deuH.js";import{t as G}from"./pin-BuYjF6Jk.js";var K=e(o(),1),q=j();function de(e){let[t,n]=K.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),i=K.useRef(null),a=K.useRef(null),o=K.useRef(null),s=K.useRef(null),c=K.useRef(!0),l=K.useRef(null),u=L(),d=K.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:o,backdropRef:i,internalBackdropRef:a,positionerRef:s,allowMouseUpTriggerRef:c,initialCursorPointRef:l,rootId:u}),[t,u]);return(0,q.jsx)(_.Provider,{value:d,children:(0,q.jsx)(r.Provider,{value:void 0,children:(0,q.jsx)(p,{...e})})})}var J=500,fe=K.forwardRef(function(e,t){let{render:n,className:r,style:i,...o}=e,{setAnchor:c,actionsRef:u,internalBackdropRef:p,backdropRef:m,positionerRef:g,allowMouseUpTriggerRef:_,initialCursorPointRef:v,rootId:y}=ee(!1),{store:b}=s(!1),x=b.useState(`open`),S=b.useState(`disabled`),C=K.useRef(null),w=K.useRef(null),T=a(),E=a(),D=K.useRef(!1),O=K.useRef(null);function k(e,t,n){let r=n.type.startsWith(`touch`);v.current={x:e,y:t},c({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),D.current=!1,u.current?.setOpen(!0,f(re,n)),E.start(J,()=>{D.current=!0})}function A(e){if(S)return;_.current=!0,ne(e),k(e.clientX,e.clientY,e.nativeEvent);let t=U(C.current);O.current?.abort();let n=new AbortController;O.current=n,t.addEventListener(`mouseup`,e=>{if(_.current=!1,!D.current)return;E.clear(),D.current=!1;let t=h(e);l(g.current,t)||y&&t&&d(t)===y||u.current?.setOpen(!1,f(te,e))},{once:!0,signal:n.signal})}function j(){T.clear(),w.current=null}function M(e){if(S||(_.current=!1,e.touches.length!==1)){j();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};w.current=n,T.start(J,()=>{k(n.x,n.y,e.nativeEvent)})}function N(e){if(e.touches.length!==1)j();else if(T.isStarted()&&w.current){let t=e.touches[0],n=Math.abs(t.clientX-w.current.x),r=Math.abs(t.clientY-w.current.y);(n>10||r>10)&&j()}}return K.useEffect(()=>()=>{O.current?.abort()},[]),K.useEffect(()=>{function e(e){if(S)return;let t=h(e);(l(C.current,t)||l(p.current,t)||l(m.current,t))&&e.preventDefault()}let t=U(C.current);return H(t,`contextmenu`,e)},[m,S,p]),F(`div`,e,{state:{open:x},ref:[C,t],props:[{onContextMenu:A,onTouchStart:M,onTouchMove:N,onTouchEnd:j,onTouchCancel:j,style:{WebkitTouchCallout:`none`}},o],stateAttributesMapping:ce})}),pe=V;function Y({children:e,...t}){return(0,q.jsx)(de,{...t,children:(0,q.jsx)(y,{children:e})})}function X({ref:e,...t}){return(0,q.jsx)(fe,{ref:c(e),...t})}function Z({label:e,container:n,className:r,positionerClassName:a,side:o,align:s,sideOffset:c,alignOffset:l,anchor:u,collisionPadding:d=12,collisionBoundary:f,collisionAvoidance:p,...m}){let[h,g]=x(u);return(0,q.jsx)(t,{container:i(n),children:(0,q.jsx)(pe,{ref:g,className:I(`ui-menu__positioner`,a,h),side:o,align:s,sideOffset:c,alignOffset:l,anchor:u,collisionPadding:d,collisionBoundary:f,collisionAvoidance:p,children:(0,q.jsx)(b,{"aria-label":e,className:I(`ui-menu ui-chrome`,S,r),...m})})})}var me={title:{ja:`コンテキストメニュー`,zh:`上下文菜单`,en:`Context menu`},group:`actions`},Q=m({ja:{radio:`単一選択`,sort:`並び順`,byName:`名前順`,byDate:`日付順`,area:`基本`,areaNote:`右クリックか、タッチ端末の長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルリスト`,sceneNote:``,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{radio:`单选项`,sort:`排序方式`,byName:`按名称`,byDate:`按日期`,area:`基本用法`,areaNote:`在区域内点鼠标右键，或在触屏上长按打开。`,here:`在这里点击右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`在任意一行上点击右键，即可打开对应文件的操作菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`置顶`,remove:`删除`},en:{radio:`Radio items`,sort:`Sort by`,byName:`Name`,byDate:`Date`,area:`Basic`,areaNote:`Right-click, or long-press on a touch screen, to open the menu.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`File list`,sceneNote:``,file1:`Launch kickoff notes`,file2:`Q2 roadmap`,file3:`Customer interview takeaways`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to top`,remove:`Delete`}},`context-menu.texts`);function he(){let e=C(Q),[t,r]=(0,K.useState)(!1);return(0,q.jsxs)(Y,{onOpenChange:r,children:[(0,q.jsx)(X,{className:`ui-chrome`,style:{display:`grid`,placeItems:`center`,width:420,maxWidth:`100%`,height:140,border:`1px dashed var(--color-border-strong)`,borderColor:t?`var(--color-accent-ink)`:void 0,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`,color:`var(--color-text-3)`,fontSize:`var(--text-note)`},children:e.here}),(0,q.jsxs)(Z,{children:[(0,q.jsxs)(A,{children:[(0,q.jsx)(v,{icon:n}),e.copy,(0,q.jsx)(R,{children:`⌘C`})]}),(0,q.jsxs)(A,{children:[(0,q.jsx)(v,{icon:g}),e.copyLink]}),(0,q.jsxs)(A,{disabled:!0,children:[(0,q.jsx)(v,{icon:W}),e.edit]})]})]})}function ge(){let e=C(Q),[t,n]=(0,K.useState)(`name`);return(0,q.jsxs)(Y,{children:[(0,q.jsx)(X,{render:(0,q.jsx)(ie,{tone:`ghost`}),children:e.here}),(0,q.jsx)(Z,{children:(0,q.jsxs)(se,{children:[(0,q.jsx)(O,{children:e.sort}),(0,q.jsxs)(N,{value:t,onValueChange:n,children:[(0,q.jsx)(M,{value:`name`,children:e.byName}),(0,q.jsx)(M,{value:`date`,children:e.byDate})]})]})})]})}function _e(){let e=C(Q);return(0,q.jsxs)(ae,{size:`compact`,style:{width:420,maxWidth:`100%`,padding:`var(--space-2)`,border:`1px solid var(--color-border)`,borderRadius:`var(--radius-button-group)`,cornerShape:`squircle`},children:[(0,q.jsx)($,{title:e.file1}),(0,q.jsx)($,{title:e.file2}),(0,q.jsx)($,{title:e.file3})]})}function $({title:e}){let t=C(Q),[r,i]=(0,K.useState)(!1),[a,o]=(0,K.useState)(!1);return(0,q.jsxs)(Y,{onOpenChange:i,children:[(0,q.jsx)(X,{render:(0,q.jsx)(oe,{}),children:(0,q.jsxs)(k,{render:(0,q.jsx)(`div`,{}),className:`ui-chrome`,style:{background:r?`var(--color-sunken)`:void 0},children:[(0,q.jsx)(v,{icon:u,size:20}),(0,q.jsx)(`span`,{style:{flex:1,fontWeight:500},children:e}),a&&(0,q.jsx)(v,{icon:G})]})}),(0,q.jsxs)(Z,{label:t.actionsOf(e),children:[(0,q.jsxs)(A,{children:[(0,q.jsx)(v,{icon:W}),t.rename,(0,q.jsx)(R,{children:`F2`})]}),(0,q.jsxs)(A,{children:[(0,q.jsx)(v,{icon:n}),t.duplicate]}),(0,q.jsxs)(B,{children:[(0,q.jsxs)(z,{children:[(0,q.jsx)(v,{icon:ue}),t.move]}),(0,q.jsxs)(E,{children:[(0,q.jsx)(A,{children:t.meetings}),(0,q.jsx)(A,{children:t.planning}),(0,q.jsx)(A,{children:t.research})]})]}),(0,q.jsxs)(D,{checked:a,onCheckedChange:o,children:[(0,q.jsx)(v,{icon:G}),t.pin]}),(0,q.jsx)(w,{}),(0,q.jsxs)(A,{tone:`danger`,children:[(0,q.jsx)(v,{icon:P}),t.remove]})]})]})}function ve(){let e=C(Q);return(0,q.jsxs)(le,{children:[(0,q.jsx)(T,{id:`basic`,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
}`,key:`context-menu.code.basic`},needs:{parts:[],packages:[]},title:e.area,note:e.areaNote,of:he}),(0,q.jsx)(T,{id:`radio-items`,code:{ja:`import { useState } from "react";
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
}`,key:`context-menu.code.radio-items`},needs:{parts:[`button`],packages:[]},title:e.radio,of:ge}),(0,q.jsx)(T,{id:`file-list`,code:{ja:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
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