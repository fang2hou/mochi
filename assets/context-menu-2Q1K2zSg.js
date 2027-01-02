import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Al as t,Bi as n,Cu as r,Fl as i,Gi as a,Gs as o,Hi as s,Hl as c,Hs as l,Iu as u,Lu as d,Ml as f,Ni as p,Pd as m,Ri as h,Rl as ee,Ru as g,Ui as te,Us as _,Wi as v,Ws as y,Xi as b,Yl as x,Zi as S,_i as C,b as w,bi as T,di as E,du as D,el as O,f as k,fu as ne,gi as A,il as re,jd as j,ji as ie,li as M,mi as N,ou as P,pi as F,qd as ae,rl as oe,s as se,si as ce,td as le,tu as ue,u as I,ui as L,vi as R,wd as z,x as B,yi as V,zi as H}from"./index-GCj3aPmc.js";import{t as de}from"./folder-input-Bc55KTF4.js";import{t as U}from"./pencil-CL7Put9p.js";import{t as W}from"./pin-CRfk5mvv.js";var G=e(ae(),1),K=D();function fe(e){let[t,n]=G.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=G.useRef(null),i=G.useRef(null),a=G.useRef(null),o=G.useRef(null),c=G.useRef(!0),l=G.useRef(null),u=O(),d=G.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:a,backdropRef:r,internalBackdropRef:i,positionerRef:o,allowMouseUpTriggerRef:c,initialCursorPointRef:l,rootId:u}),[t,u]);return(0,K.jsx)(s.Provider,{value:d,children:(0,K.jsx)(v.Provider,{value:void 0,children:(0,K.jsx)(p,{...e})})})}var q=500,pe=G.forwardRef(function(e,n){let{render:o,className:s,style:c,...l}=e,{setAnchor:p,actionsRef:m,internalBackdropRef:h,backdropRef:_,positionerRef:v,allowMouseUpTriggerRef:y,initialCursorPointRef:b,rootId:x}=te(!1),{store:S}=a(!1),C=S.useState(`open`),w=S.useState(`disabled`),T=G.useRef(null),E=G.useRef(null),D=i(),O=i(),k=G.useRef(!1),A=G.useRef(null);function j(e,n,r){let i=r.type.startsWith(`touch`);b.current={x:e,y:n},p({getBoundingClientRect(){return DOMRect.fromRect({width:i?10:0,height:i?10:0,x:e,y:n})}}),k.current=!1,m.current?.setOpen(!0,f(t,r)),O.start(q,()=>{k.current=!0})}function M(e){if(w)return;y.current=!0,oe(e),j(e.clientX,e.clientY,e.nativeEvent);let t=g(T.current);A.current?.abort();let n=new AbortController;A.current=n,t.addEventListener(`mouseup`,e=>{if(y.current=!1,!k.current)return;O.clear(),k.current=!1;let t=d(e);u(v.current,t)||x&&t&&ie(t)===x||m.current?.setOpen(!1,f(re,e))},{once:!0,signal:n.signal})}function N(){D.clear(),E.current=null}function P(e){if(w||(y.current=!1,e.touches.length!==1)){N();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};E.current=n,D.start(q,()=>{j(n.x,n.y,e.nativeEvent)})}function F(e){if(e.touches.length!==1)N();else if(D.isStarted()&&E.current){let t=e.touches[0],n=Math.abs(t.clientX-E.current.x),r=Math.abs(t.clientY-E.current.y);(n>10||r>10)&&N()}}return G.useEffect(()=>()=>{A.current?.abort()},[]),G.useEffect(()=>{function e(e){if(w)return;let t=d(e);(u(T.current,t)||u(h.current,t)||u(_.current,t))&&e.preventDefault()}let t=g(T.current);return ee(t,`contextmenu`,e)},[_,w,h]),ne(`div`,e,{state:{open:C},ref:[T,n],props:[{onContextMenu:M,onTouchStart:P,onTouchMove:F,onTouchEnd:N,onTouchCancel:N,style:{WebkitTouchCallout:`none`}},l],stateAttributesMapping:r})}),me=h;function J({children:e,...t}){return(0,K.jsx)(fe,{...t,children:(0,K.jsx)(l,{children:e})})}function Y({ref:e,...t}){return(0,K.jsx)(pe,{ref:o(e),...t})}function X({label:e,container:t,className:r,positionerClassName:i,side:a,align:o,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:u=12,collisionBoundary:d,collisionAvoidance:f,...p}){let[m,h]=_(l);return(0,K.jsx)(H,{container:y(t),children:(0,K.jsx)(me,{ref:h,className:P(`ui-menu__positioner`,i,m),side:a,align:o,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:u,collisionBoundary:d,collisionAvoidance:f,children:(0,K.jsx)(n,{"aria-label":e,className:P(`ui-menu ui-chrome`,x,r),...p})})})}var Z={title:{ja:`コンテキストメニュー`,zh:`上下文菜单`,en:`Context menu`},group:`actions`},Q=S({ja:{radio:`単一選択`,sort:`並び順`,byName:`名前順`,byDate:`日付順`,area:`基本`,areaNote:`右クリックか、タッチ端末の長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルリスト`,sceneNote:``,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{radio:`单选项`,sort:`排序方式`,byName:`按名称`,byDate:`按日期`,area:`基本用法`,areaNote:`在区域内点鼠标右键，或在触屏上长按打开。`,here:`在这里点击右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`在任意一行上点击右键，即可打开对应文件的操作菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`置顶`,remove:`删除`},en:{radio:`Radio items`,sort:`Sort by`,byName:`Name`,byDate:`Date`,area:`Basic`,areaNote:`Right-click, or long-press on a touch screen, to open the menu.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`File list`,sceneNote:``,file1:`Launch kickoff notes`,file2:`Q2 roadmap`,file3:`Customer interview takeaways`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to top`,remove:`Delete`}},`context-menu.texts`);function he(){let e=b(Q),[t,n]=(0,G.useState)(!1);return(0,K.jsxs)(J,{onOpenChange:n,children:[(0,K.jsx)(Y,{className:`ui-chrome`,style:{display:`grid`,placeItems:`center`,width:420,maxWidth:`100%`,height:140,border:`1px dashed var(--color-border-strong)`,borderColor:t?`var(--color-accent-ink)`:void 0,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`,color:`var(--color-text-3)`,fontSize:`var(--text-note)`},children:e.here}),(0,K.jsxs)(X,{children:[(0,K.jsxs)(E,{children:[(0,K.jsx)(c,{icon:m}),e.copy,(0,K.jsx)(C,{children:`⌘C`})]}),(0,K.jsxs)(E,{children:[(0,K.jsx)(c,{icon:z}),e.copyLink]}),(0,K.jsxs)(E,{disabled:!0,children:[(0,K.jsx)(c,{icon:U}),e.edit]})]})]})}function ge(){let e=b(Q),[t,n]=(0,G.useState)(`name`);return(0,K.jsxs)(J,{children:[(0,K.jsx)(Y,{render:(0,K.jsx)(ue,{tone:`ghost`}),children:e.here}),(0,K.jsx)(X,{children:(0,K.jsxs)(M,{children:[(0,K.jsx)(L,{children:e.sort}),(0,K.jsxs)(F,{value:t,onValueChange:n,children:[(0,K.jsx)(N,{value:`name`,children:e.byName}),(0,K.jsx)(N,{value:`date`,children:e.byDate})]})]})})]})}function _e(){let e=b(Q);return(0,K.jsxs)(se,{size:`compact`,style:{width:420,maxWidth:`100%`,padding:`var(--space-2)`,border:`1px solid var(--color-border)`,borderRadius:`var(--radius-button-group)`,cornerShape:`squircle`},children:[(0,K.jsx)($,{title:e.file1}),(0,K.jsx)($,{title:e.file2}),(0,K.jsx)($,{title:e.file3})]})}function $({title:e}){let t=b(Q),[n,r]=(0,G.useState)(!1),[i,a]=(0,G.useState)(!1);return(0,K.jsxs)(J,{onOpenChange:r,children:[(0,K.jsx)(Y,{render:(0,K.jsx)(I,{}),children:(0,K.jsxs)(k,{render:(0,K.jsx)(`div`,{}),className:`ui-chrome`,style:{background:n?`var(--color-sunken)`:void 0},children:[(0,K.jsx)(c,{icon:j,size:20}),(0,K.jsx)(`span`,{style:{flex:1,fontWeight:500},children:e}),i&&(0,K.jsx)(c,{icon:W})]})}),(0,K.jsxs)(X,{label:t.actionsOf(e),children:[(0,K.jsxs)(E,{children:[(0,K.jsx)(c,{icon:U}),t.rename,(0,K.jsx)(C,{children:`F2`})]}),(0,K.jsxs)(E,{children:[(0,K.jsx)(c,{icon:m}),t.duplicate]}),(0,K.jsxs)(R,{children:[(0,K.jsxs)(T,{children:[(0,K.jsx)(c,{icon:de}),t.move]}),(0,K.jsxs)(V,{children:[(0,K.jsx)(E,{children:t.meetings}),(0,K.jsx)(E,{children:t.planning}),(0,K.jsx)(E,{children:t.research})]})]}),(0,K.jsxs)(ce,{checked:i,onCheckedChange:a,children:[(0,K.jsx)(c,{icon:W}),t.pin]}),(0,K.jsx)(A,{}),(0,K.jsxs)(E,{tone:`danger`,children:[(0,K.jsx)(c,{icon:le}),t.remove]})]})]})}function ve(){let e=b(Q);return(0,K.jsxs)(B,{children:[(0,K.jsx)(w,{id:`basic`,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
}`,key:`context-menu.code.basic`},needs:{parts:[],packages:[]},title:e.area,note:e.areaNote,of:he}),(0,K.jsx)(w,{id:`radio-items`,code:{ja:`import { useState } from "react";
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
}`,key:`context-menu.code.radio-items`},needs:{parts:[`button`],packages:[]},title:e.radio,of:ge}),(0,K.jsx)(w,{id:`file-list`,code:{ja:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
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
}`,key:`context-menu.code.file-list`},needs:{parts:[`list`],packages:[]},title:e.scene,note:e.sceneNote,of:_e})]})}export{ve as default,Z as meta,Q as texts};