import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Ai as t,Fu as n,Ii as r,Ji as i,Lc as a,Ld as o,Mu as s,Rc as c,Vc as l,Yi as u,_a as d,_u as f,ai as p,b as m,ci as h,di as g,ei as _,fi as v,gi as y,hi as b,ju as x,li as S,mi as C,ni as w,nu as T,oi as E,pc as D,pi as O,ql as k,ri as A,ss as j,ti as M,y as N,ys as P,zc as F}from"./index-glnm_Mig.js";/* empty css                */var I=e(o(),1);function L(e){let{store:t,focusEnabled:r,state:i,refs:a,getProps:o}=e,{compositeProps:s,compositeRef:c}=P(),l=d(t,{enabled:r}),u=I.useRef(!1),p=o({role:`menuitem`,onMouseDown(e){i.open||(u.current=!0,f(e.currentTarget).addEventListener(`click`,()=>{u.current=!1},{once:!0}))},onClick(e){u.current&&(u.current=!1,e.preventBaseUIHandler())}});return n(`button`,e,{state:i,ref:[c,...a],props:[s,l.reference,...p],stateAttributesMapping:T})}var R=`data-has-submenu-open`,z=x(),B={hasSubmenuOpen(e){return e?{[R]:``}:null}},V=I.forwardRef(function(e,n){let{orientation:r=`horizontal`,loopFocus:i=!0,render:o,className:s,modal:c=!0,disabled:l=!1,id:u,style:d,...f}=e,[p,m]=I.useState(null),[h,g]=I.useState(!1),_=D(u),v={orientation:r,modal:c,hasSubmenuOpen:h},y=I.useRef(!1),b=I.useMemo(()=>({Trigger:L,parent:{type:`menubar`,context:{contentElement:p,setContentElement:m,setHasSubmenuOpen:g,hasSubmenuOpen:h,modal:c,disabled:l,orientation:r,allowMouseUpTriggerRef:y,rootId:_}}}),[p,h,c,l,r,_]);return(0,z.jsx)(t.Provider,{value:b,children:(0,z.jsx)(a,{children:(0,z.jsx)(H,{setHasSubmenuOpen:g,children:(0,z.jsx)(j,{render:o,className:s,style:d,state:v,stateAttributesMapping:B,refs:[n,m],props:[{role:`menubar`,id:_,"aria-orientation":r},f],orientation:r,loopFocus:i,enableHomeAndEndKeys:!0,highlightItemOnHover:h})})})})});function H(e){let{setHasSubmenuOpen:t}=e,n=F(),i=r(l());return I.useEffect(()=>{function e(e){e.nodeId&&e.parentNodeId===n&&(e.open?t(!0):e.reason!==`sibling-open`&&e.reason!==`list-navigation`&&t(!1))}return i.on(`nodeOpenChange`,e),()=>{i.off(`nodeOpenChange`,e)}},[i,n,t]),(0,z.jsx)(c,{id:n,children:e.children})}function U({modal:e=!1,className:t,...n}){return(0,z.jsx)(V,{modal:e,className:s(`ui-menubar ui-chrome`,t),...n})}function W(e){return(0,z.jsx)(_,{value:!0,children:(0,z.jsx)(M,{...e})})}function G({className:e,...t}){return(0,z.jsx)(y,{className:s(`ui-menubar__trigger ui-neighbour`,k,e),...t})}function K({align:e=`start`,sideOffset:t=4,className:n,...r}){return(0,z.jsx)(A,{align:e,sideOffset:t,className:s(`ui-menubar__menu`,n),...r})}var q={title:{ja:`メニューバー`,zh:`菜单栏`,en:`Menubar`},group:`actions`},J=u({ja:{basic:`基本`,basicNote:`メニューが1つ開いている間は、ポインターや左右の矢印キーで隣のメニューがすぐに開きます。`,choices:`チェック項目とラジオ項目`,disabled:`無効`,commands:`文書の操作`,file:`ファイル`,edit:`編集`,view:`表示`,zoom:`ズーム`,help:`ヘルプ`,newDocument:`新規文書`,open:`開く…`,export:`書き出し`,plainText:`プレーンテキスト`,print:`印刷…`,undo:`元に戻す`,redo:`やり直す`,cut:`切り取り`,copy:`コピー`,paste:`貼り付け`,shortcuts:`キーボードショートカット`,contact:`サポートに連絡`,ruler:`ルーラー`,outline:`アウトライン`,pageSize:`用紙サイズ`},zh:{basic:`基本用法`,basicNote:`当一个菜单打开时，移动指针或按左右方向键会立即切换到相邻菜单。`,choices:`复选与单选项`,disabled:`禁用`,commands:`文档命令`,file:`文件`,edit:`编辑`,view:`视图`,zoom:`缩放`,help:`帮助`,newDocument:`新建文档`,open:`打开…`,export:`导出`,plainText:`纯文本`,print:`打印…`,undo:`撤销`,redo:`重做`,cut:`剪切`,copy:`复制`,paste:`粘贴`,shortcuts:`键盘快捷键`,contact:`联系支持`,ruler:`标尺`,outline:`大纲`,pageSize:`页面大小`},en:{basic:`Basic`,basicNote:`Hover or press the left and right arrow keys while a menu is open to switch to the next menu immediately.`,choices:`Checkboxes and radios`,disabled:`Disabled`,commands:`Document commands`,file:`File`,edit:`Edit`,view:`View`,zoom:`Zoom`,help:`Help`,newDocument:`New document`,open:`Open…`,export:`Export`,plainText:`Plain text`,print:`Print…`,undo:`Undo`,redo:`Redo`,cut:`Cut`,copy:`Copy`,paste:`Paste`,shortcuts:`Keyboard shortcuts`,contact:`Contact support`,ruler:`Ruler`,outline:`Outline`,pageSize:`Page size`}},`menubar.texts`);function Y(){let e=i(J);return(0,z.jsxs)(U,{"aria-label":e.commands,children:[(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.file}),(0,z.jsxs)(K,{children:[(0,z.jsxs)(E,{children:[e.newDocument,(0,z.jsx)(v,{children:`⌘N`})]}),(0,z.jsxs)(E,{children:[e.open,(0,z.jsx)(v,{children:`⌘O`})]}),(0,z.jsx)(g,{}),(0,z.jsxs)(O,{children:[(0,z.jsx)(b,{children:e.export}),(0,z.jsxs)(C,{children:[(0,z.jsx)(E,{children:`PDF`}),(0,z.jsx)(E,{children:`Markdown`}),(0,z.jsx)(E,{children:e.plainText})]})]}),(0,z.jsxs)(E,{children:[e.print,(0,z.jsx)(v,{children:`⌘P`})]})]})]}),(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.edit}),(0,z.jsxs)(K,{children:[(0,z.jsxs)(E,{children:[e.undo,(0,z.jsx)(v,{children:`⌘Z`})]}),(0,z.jsxs)(E,{disabled:!0,children:[e.redo,(0,z.jsx)(v,{children:`⇧⌘Z`})]}),(0,z.jsx)(g,{}),(0,z.jsxs)(E,{children:[e.cut,(0,z.jsx)(v,{children:`⌘X`})]}),(0,z.jsxs)(E,{children:[e.copy,(0,z.jsx)(v,{children:`⌘C`})]}),(0,z.jsxs)(E,{children:[e.paste,(0,z.jsx)(v,{children:`⌘V`})]})]})]}),(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.help}),(0,z.jsxs)(K,{children:[(0,z.jsx)(E,{children:e.shortcuts}),(0,z.jsx)(E,{children:e.contact})]})]})]})}function X(){let e=i(J),[t,n]=(0,I.useState)(!0),[r,a]=(0,I.useState)(!1),[o,s]=(0,I.useState)(`100`);return(0,z.jsxs)(U,{"aria-label":e.commands,children:[(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.view}),(0,z.jsxs)(K,{children:[(0,z.jsx)(w,{checked:t,onCheckedChange:n,children:e.ruler}),(0,z.jsx)(w,{checked:r,onCheckedChange:a,children:e.outline})]})]}),(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.zoom}),(0,z.jsx)(K,{children:(0,z.jsxs)(h,{value:o,onValueChange:s,children:[(0,z.jsx)(p,{children:e.pageSize}),(0,z.jsx)(S,{value:`75`,children:`75%`}),(0,z.jsx)(S,{value:`100`,children:`100%`}),(0,z.jsx)(S,{value:`150`,children:`150%`})]})})]})]})}function Z(){let e=i(J);return(0,z.jsxs)(U,{"aria-label":e.commands,children:[(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.file}),(0,z.jsxs)(K,{children:[(0,z.jsx)(E,{children:e.newDocument}),(0,z.jsx)(E,{children:e.open})]})]}),(0,z.jsxs)(W,{disabled:!0,children:[(0,z.jsx)(G,{children:e.edit}),(0,z.jsx)(K,{children:(0,z.jsx)(E,{children:e.copy})})]}),(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.help}),(0,z.jsx)(K,{children:(0,z.jsx)(E,{children:e.contact})})]})]})}function Q(){let e=i(J);return(0,z.jsxs)(m,{children:[(0,z.jsx)(N,{id:`basic`,code:{ja:`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./ui/menubar";

export function Basic() {
  return (
    <Menubar aria-label="文書の操作">
      <MenubarMenu>
        <MenubarTrigger>ファイル</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            新規文書
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            開く…
            <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>書き出し</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>Markdown</MenubarItem>
              <MenubarItem>プレーンテキスト</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>
            印刷…
            <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>編集</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            元に戻す
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>
            やり直す
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            切り取り
            <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            コピー
            <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            貼り付け
            <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>ヘルプ</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>キーボードショートカット</MenubarItem>
          <MenubarItem>サポートに連絡</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,zh:`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./ui/menubar";

export function Basic() {
  return (
    <Menubar aria-label="文档命令">
      <MenubarMenu>
        <MenubarTrigger>文件</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            新建文档
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            打开…
            <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>导出</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>Markdown</MenubarItem>
              <MenubarItem>纯文本</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>
            打印…
            <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>编辑</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            撤销
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>
            重做
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            剪切
            <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            复制
            <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            粘贴
            <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>帮助</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>键盘快捷键</MenubarItem>
          <MenubarItem>联系支持</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,en:`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./ui/menubar";

export function Basic() {
  return (
    <Menubar aria-label="Document commands">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New document
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Open…
            <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Export</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>Markdown</MenubarItem>
              <MenubarItem>Plain text</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>
            Print…
            <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>
            Redo
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Cut
            <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Copy
            <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Paste
            <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Help</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Keyboard shortcuts</MenubarItem>
          <MenubarItem>Contact support</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,key:`menubar.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:Y}),(0,z.jsx)(N,{id:`choices`,code:{ja:`import { useState } from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroupLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarTrigger,
} from "./ui/menubar";

export function Choices() {
  const [hasRuler, setRuler] = useState(true);
  const [hasOutline, setOutline] = useState(false);
  const [zoom, setZoom] = useState("100");
  return (
    <Menubar aria-label="文書の操作">
      <MenubarMenu>
        <MenubarTrigger>表示</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={hasRuler} onCheckedChange={setRuler}>
            ルーラー
          </MenubarCheckboxItem>
          <MenubarCheckboxItem
            checked={hasOutline}
            onCheckedChange={setOutline}
          >
            アウトライン
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>ズーム</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
            <MenubarGroupLabel>用紙サイズ</MenubarGroupLabel>
            <MenubarRadioItem value="75">75%</MenubarRadioItem>
            <MenubarRadioItem value="100">100%</MenubarRadioItem>
            <MenubarRadioItem value="150">150%</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,zh:`import { useState } from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroupLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarTrigger,
} from "./ui/menubar";

export function Choices() {
  const [hasRuler, setRuler] = useState(true);
  const [hasOutline, setOutline] = useState(false);
  const [zoom, setZoom] = useState("100");
  return (
    <Menubar aria-label="文档命令">
      <MenubarMenu>
        <MenubarTrigger>视图</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={hasRuler} onCheckedChange={setRuler}>
            标尺
          </MenubarCheckboxItem>
          <MenubarCheckboxItem
            checked={hasOutline}
            onCheckedChange={setOutline}
          >
            大纲
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>缩放</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
            <MenubarGroupLabel>页面大小</MenubarGroupLabel>
            <MenubarRadioItem value="75">75%</MenubarRadioItem>
            <MenubarRadioItem value="100">100%</MenubarRadioItem>
            <MenubarRadioItem value="150">150%</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,en:`import { useState } from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroupLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarTrigger,
} from "./ui/menubar";

export function Choices() {
  const [hasRuler, setRuler] = useState(true);
  const [hasOutline, setOutline] = useState(false);
  const [zoom, setZoom] = useState("100");
  return (
    <Menubar aria-label="Document commands">
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={hasRuler} onCheckedChange={setRuler}>
            Ruler
          </MenubarCheckboxItem>
          <MenubarCheckboxItem
            checked={hasOutline}
            onCheckedChange={setOutline}
          >
            Outline
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Zoom</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
            <MenubarGroupLabel>Page size</MenubarGroupLabel>
            <MenubarRadioItem value="75">75%</MenubarRadioItem>
            <MenubarRadioItem value="100">100%</MenubarRadioItem>
            <MenubarRadioItem value="150">150%</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,key:`menubar.code.choices`},needs:{parts:[],packages:[]},title:e.choices,of:X}),(0,z.jsx)(N,{id:`disabled-menu`,code:{ja:`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "./ui/menubar";

export function DisabledMenu() {
  return (
    <Menubar aria-label="文書の操作">
      <MenubarMenu>
        <MenubarTrigger>ファイル</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>新規文書</MenubarItem>
          <MenubarItem>開く…</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu disabled>
        <MenubarTrigger>編集</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>コピー</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>ヘルプ</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>サポートに連絡</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,zh:`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "./ui/menubar";

export function DisabledMenu() {
  return (
    <Menubar aria-label="文档命令">
      <MenubarMenu>
        <MenubarTrigger>文件</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>新建文档</MenubarItem>
          <MenubarItem>打开…</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu disabled>
        <MenubarTrigger>编辑</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>复制</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>帮助</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>联系支持</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,en:`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "./ui/menubar";

export function DisabledMenu() {
  return (
    <Menubar aria-label="Document commands">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New document</MenubarItem>
          <MenubarItem>Open…</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu disabled>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Copy</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Help</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Contact support</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,key:`menubar.code.disabled-menu`},needs:{parts:[],packages:[]},title:e.disabled,of:Z})]})}export{Q as default,q as meta,J as texts};