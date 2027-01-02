import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Bi as t,Cc as n,Da as r,Jc as i,Kd as a,Lu as o,Pi as s,Su as c,Xi as l,Yc as u,Yi as d,Zc as f,_i as p,_s as m,ai as h,au as g,b as _,bi as v,du as y,fi as b,gi as x,hi as S,ii as C,ks as w,li as T,oi as E,pi as D,qc as O,ru as k,si as A,ui as j,uu as M,vi as N,x as P,yi as F}from"./index-BuHgqjt0.js";/* empty css                */var I=e(a(),1);function L(e){let{store:t,focusEnabled:n,state:i,refs:a,getProps:s}=e,{compositeProps:l,compositeRef:u}=w(),d=r(t,{enabled:n}),f=I.useRef(!1),p=s({role:`menuitem`,onMouseDown(e){i.open||(f.current=!0,o(e.currentTarget).addEventListener(`click`,()=>{f.current=!1},{once:!0}))},onClick(e){f.current&&(f.current=!1,e.preventBaseUIHandler())}});return y(`button`,e,{state:i,ref:[u,...a],props:[l,d.reference,...p],stateAttributesMapping:c})}var R=`data-has-submenu-open`,z=M(),B={hasSubmenuOpen(e){return e?{[R]:``}:null}},V=I.forwardRef(function(e,t){let{orientation:r=`horizontal`,loopFocus:i=!0,render:a,className:o,modal:c=!0,disabled:l=!1,id:u,style:d,...f}=e,[p,h]=I.useState(null),[g,_]=I.useState(!1),v=n(u),y={orientation:r,modal:c,hasSubmenuOpen:g},b=I.useRef(!1),x=I.useMemo(()=>({Trigger:L,parent:{type:`menubar`,context:{contentElement:p,setContentElement:h,setHasSubmenuOpen:_,hasSubmenuOpen:g,modal:c,disabled:l,orientation:r,allowMouseUpTriggerRef:b,rootId:v}}}),[p,g,c,l,r,v]);return(0,z.jsx)(s.Provider,{value:x,children:(0,z.jsx)(O,{children:(0,z.jsx)(H,{setHasSubmenuOpen:_,children:(0,z.jsx)(m,{render:a,className:o,style:d,state:y,stateAttributesMapping:B,refs:[t,h],props:[{role:`menubar`,id:v,"aria-orientation":r},f],orientation:r,loopFocus:i,enableHomeAndEndKeys:!0,highlightItemOnHover:g})})})})});function H(e){let{setHasSubmenuOpen:n}=e,r=u(),a=t(f());return I.useEffect(()=>{function e(e){e.nodeId&&e.parentNodeId===r&&(e.open?n(!0):e.reason!==`sibling-open`&&e.reason!==`list-navigation`&&n(!1))}return a.on(`nodeOpenChange`,e),()=>{a.off(`nodeOpenChange`,e)}},[a,r,n]),(0,z.jsx)(i,{id:r,children:e.children})}function U({modal:e=!1,className:t,...n}){return(0,z.jsx)(V,{modal:e,className:g(`ui-menubar ui-chrome`,t),...n})}function W(e){return(0,z.jsx)(C,{value:!0,children:(0,z.jsx)(h,{...e})})}function G({className:e,...t}){return(0,z.jsx)(v,{className:g(`ui-menubar__trigger ui-neighbour`,k,e),...t})}function K({align:e=`start`,sideOffset:t=4,className:n,...r}){return(0,z.jsx)(A,{align:e,sideOffset:t,className:g(`ui-menubar__menu`,n),...r})}var q={title:{ja:`メニューバー`,zh:`菜单栏`,en:`Menubar`},group:`actions`},J=l({ja:{basic:`基本`,basicNote:`メニューが1つ開いている間は、ポインターや左右の矢印キーで隣のメニューがすぐに開きます。`,choices:`チェック項目とラジオ項目`,disabled:`無効`,commands:`文書の操作`,file:`ファイル`,edit:`編集`,view:`表示`,zoom:`ズーム`,help:`ヘルプ`,newDocument:`新規文書`,open:`開く…`,export:`書き出し`,plainText:`プレーンテキスト`,print:`印刷…`,undo:`元に戻す`,redo:`やり直す`,cut:`切り取り`,copy:`コピー`,paste:`貼り付け`,shortcuts:`キーボードショートカット`,contact:`サポートに連絡`,ruler:`ルーラー`,outline:`アウトライン`,pageSize:`用紙サイズ`},zh:{basic:`基本用法`,basicNote:`当一个菜单打开时，移动指针或按左右方向键会立即切换到相邻菜单。`,choices:`复选与单选项`,disabled:`禁用`,commands:`文档命令`,file:`文件`,edit:`编辑`,view:`视图`,zoom:`缩放`,help:`帮助`,newDocument:`新建文档`,open:`打开…`,export:`导出`,plainText:`纯文本`,print:`打印…`,undo:`撤销`,redo:`重做`,cut:`剪切`,copy:`复制`,paste:`粘贴`,shortcuts:`键盘快捷键`,contact:`联系支持`,ruler:`标尺`,outline:`大纲`,pageSize:`页面大小`},en:{basic:`Basic`,basicNote:`Hover or press the left and right arrow keys while a menu is open to switch to the next menu immediately.`,choices:`Checkboxes and radios`,disabled:`Disabled`,commands:`Document commands`,file:`File`,edit:`Edit`,view:`View`,zoom:`Zoom`,help:`Help`,newDocument:`New document`,open:`Open…`,export:`Export`,plainText:`Plain text`,print:`Print…`,undo:`Undo`,redo:`Redo`,cut:`Cut`,copy:`Copy`,paste:`Paste`,shortcuts:`Keyboard shortcuts`,contact:`Contact support`,ruler:`Ruler`,outline:`Outline`,pageSize:`Page size`}},`menubar.texts`);function Y(){let e=d(J);return(0,z.jsxs)(U,{"aria-label":e.commands,children:[(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.file}),(0,z.jsxs)(K,{children:[(0,z.jsxs)(j,{children:[e.newDocument,(0,z.jsx)(x,{children:`⌘N`})]}),(0,z.jsxs)(j,{children:[e.open,(0,z.jsx)(x,{children:`⌘O`})]}),(0,z.jsx)(S,{}),(0,z.jsxs)(p,{children:[(0,z.jsx)(F,{children:e.export}),(0,z.jsxs)(N,{children:[(0,z.jsx)(j,{children:`PDF`}),(0,z.jsx)(j,{children:`Markdown`}),(0,z.jsx)(j,{children:e.plainText})]})]}),(0,z.jsxs)(j,{children:[e.print,(0,z.jsx)(x,{children:`⌘P`})]})]})]}),(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.edit}),(0,z.jsxs)(K,{children:[(0,z.jsxs)(j,{children:[e.undo,(0,z.jsx)(x,{children:`⌘Z`})]}),(0,z.jsxs)(j,{disabled:!0,children:[e.redo,(0,z.jsx)(x,{children:`⇧⌘Z`})]}),(0,z.jsx)(S,{}),(0,z.jsxs)(j,{children:[e.cut,(0,z.jsx)(x,{children:`⌘X`})]}),(0,z.jsxs)(j,{children:[e.copy,(0,z.jsx)(x,{children:`⌘C`})]}),(0,z.jsxs)(j,{children:[e.paste,(0,z.jsx)(x,{children:`⌘V`})]})]})]}),(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.help}),(0,z.jsxs)(K,{children:[(0,z.jsx)(j,{children:e.shortcuts}),(0,z.jsx)(j,{children:e.contact})]})]})]})}function X(){let e=d(J),[t,n]=(0,I.useState)(!0),[r,i]=(0,I.useState)(!1),[a,o]=(0,I.useState)(`100`);return(0,z.jsxs)(U,{"aria-label":e.commands,children:[(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.view}),(0,z.jsxs)(K,{children:[(0,z.jsx)(E,{checked:t,onCheckedChange:n,children:e.ruler}),(0,z.jsx)(E,{checked:r,onCheckedChange:i,children:e.outline})]})]}),(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.zoom}),(0,z.jsx)(K,{children:(0,z.jsxs)(b,{value:a,onValueChange:o,children:[(0,z.jsx)(T,{children:e.pageSize}),(0,z.jsx)(D,{value:`75`,children:`75%`}),(0,z.jsx)(D,{value:`100`,children:`100%`}),(0,z.jsx)(D,{value:`150`,children:`150%`})]})})]})]})}function Z(){let e=d(J);return(0,z.jsxs)(U,{"aria-label":e.commands,children:[(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.file}),(0,z.jsxs)(K,{children:[(0,z.jsx)(j,{children:e.newDocument}),(0,z.jsx)(j,{children:e.open})]})]}),(0,z.jsxs)(W,{disabled:!0,children:[(0,z.jsx)(G,{children:e.edit}),(0,z.jsx)(K,{children:(0,z.jsx)(j,{children:e.copy})})]}),(0,z.jsxs)(W,{children:[(0,z.jsx)(G,{children:e.help}),(0,z.jsx)(K,{children:(0,z.jsx)(j,{children:e.contact})})]})]})}function Q(){let e=d(J);return(0,z.jsxs)(P,{children:[(0,z.jsx)(_,{id:`basic`,code:{ja:`import {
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
}`,key:`menubar.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:Y}),(0,z.jsx)(_,{id:`choices`,code:{ja:`import { useState } from "react";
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
}`,key:`menubar.code.choices`},needs:{parts:[],packages:[]},title:e.choices,of:X}),(0,z.jsx)(_,{id:`disabled-menu`,code:{ja:`import {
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