import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./archive-BSQQfoFU.js";import{t as n}from"./ellipsis-DFe5Thjg.js";import{t as r}from"./pencil-DDBAz2xY.js";import{t as i}from"./picture-in-picture-2-CuOi8BXp.js";import{Al as a,Ar as o,Au as s,Cs as c,Dr as l,Ds as u,Es as d,Fd as f,Id as p,Ji as m,Jr as h,Lr as g,Mr as _,Nr as v,Os as y,Pr as b,Rr as x,Ts as S,Ul as C,Wl as w,ai as T,b as E,ei as D,hi as O,jr as k,kr as A,ks as j,ni as M,qi as N,ua as P,y as F,zr as I}from"./index-CipTsyGi.js";var L=e(p(),1),R=e(f(),1),z=s(),B={title:{ja:`ポータル描画先`,zh:`Portal 容器`,en:`Portal host`},group:`setup`},V=m({ja:{pip:`ピクチャーインピクチャー`,follows:`iframe 内で使う`,followsNote:`iframe 内のオーバーレイは、追加の設定なしでその iframe 内に表示されます。`,pipNote:`PortalHost で囲むと、メニューやダイアログも元の画面ではなく別ウィンドウ内に表示されます。`,elapsed:`経過時間`,elapsedText:`開始から24分経過しています。`,end:`会議を終了`,endTitle:`会議を終了しますか？`,endText:`録音を止めます。`,back:`戻る`,endIt:`終了する`,actions:`操作`,write:`メモを書く`,later:`あとで確認`,inWindow:`このウィンドウ内に表示されます`,hint:`ツールチップ`,other:`別ウィンドウと iframe`,openPip:`別ウィンドウで開く`,closePip:`ページに戻す`,away:`別ウィンドウで表示中`,missing:`このブラウザは Document Picture-in-Picture に対応していません。`},zh:{pip:`画中画小窗`,follows:`在 iframe 内自动生效`,followsNote:`下方是嵌在 iframe 内的内容，浮层默认渲染在 iframe 内部，无需包裹 PortalHost。`,pipNote:`把界面移入画中画小窗后，菜单、文字提示和对话框都会在小窗内弹出，不会回到主窗口。`,elapsed:`已用时间`,elapsedText:`会议已进行 24 分钟。`,end:`结束会议`,endTitle:`要结束会议吗？`,endText:`将停止录音。`,back:`返回`,endIt:`结束`,actions:`操作`,write:`写备忘`,later:`稍后确认`,inWindow:`显示在这个窗口里`,hint:`提示`,other:`另一个文档`,openPip:`在小窗中打开`,closePip:`放回主页面`,away:`正在小窗中显示`,missing:`当前浏览器不支持画中画小窗。`},en:{pip:`Document Picture-in-Picture`,follows:`Inside an iframe`,followsNote:`Overlays opened from inside an iframe render into that iframe’s document automatically, without a PortalHost.`,pipNote:`Wrap floating window content in PortalHost so menus, tooltips, and dialogs render inside that window.`,elapsed:`Elapsed time`,elapsedText:`24 minutes elapsed.`,end:`End meeting`,endTitle:`End the meeting?`,endText:`Stops the recording.`,back:`Back`,endIt:`End`,actions:`Actions`,write:`Add note`,later:`Follow up later`,inWindow:`Opens in this window`,hint:`Info`,other:`Iframe document`,openPip:`Pop out window`,closePip:`Return to page`,away:`Showing in the floating window`,missing:`Document Picture-in-Picture isn’t supported in this browser.`}},`portal-host.texts`);function H(e){e.documentElement.lang=document.documentElement.lang;for(let t of document.querySelectorAll(`style, link[rel="stylesheet"]`))e.head.append(t.cloneNode(!0))}function U(){let e=N(V);return(0,z.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--space-4)`,padding:`var(--space-8)`},children:[(0,z.jsxs)(c,{children:[(0,z.jsx)(y,{render:(0,z.jsx)(C,{tone:`secondary`}),children:e.elapsed}),(0,z.jsxs)(S,{align:`start`,children:[(0,z.jsx)(u,{children:e.elapsed}),(0,z.jsx)(d,{children:e.elapsedText})]})]}),(0,z.jsxs)(l,{children:[(0,z.jsx)(x,{render:(0,z.jsx)(C,{tone:`danger-soft`}),children:e.end}),(0,z.jsxs)(k,{children:[(0,z.jsxs)(b,{children:[(0,z.jsx)(g,{children:e.endTitle}),(0,z.jsx)(_,{children:e.endText}),(0,z.jsx)(o,{})]}),(0,z.jsxs)(v,{children:[(0,z.jsx)(A,{render:(0,z.jsx)(C,{tone:`ghost`}),children:e.back}),(0,z.jsx)(A,{render:(0,z.jsx)(C,{tone:`danger`}),children:e.endIt})]})]})]}),(0,z.jsxs)(D,{children:[(0,z.jsx)(O,{render:(0,z.jsx)(w,{label:e.actions,tooltip:!1,children:(0,z.jsx)(a,{icon:n,size:20})})}),(0,z.jsxs)(M,{children:[(0,z.jsxs)(T,{children:[(0,z.jsx)(a,{icon:r}),e.write]}),(0,z.jsxs)(T,{children:[(0,z.jsx)(a,{icon:t}),e.later]})]})]}),(0,z.jsx)(P,{label:e.inWindow,children:(0,z.jsx)(C,{tone:`ghost`,children:e.hint})})]})}function W(){let e=N(V),[t,n]=(0,L.useState)(null),[r,i]=(0,L.useState)();return(0,L.useEffect)(()=>{let e=t?.contentDocument;e&&(H(e),i(e.body))},[t]),(0,z.jsx)(`iframe`,{ref:n,title:e.other,style:{width:560,maxWidth:`100%`,height:300,border:`1px solid var(--color-border)`,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`},children:r&&(0,R.createPortal)((0,z.jsx)(U,{}),r)})}function G(){let e=N(V),[t,n]=(0,L.useState)(),r=(0,L.useSyncExternalStore)(()=>()=>void 0,()=>window.documentPictureInPicture,()=>void 0),o=async()=>{if(r===void 0)return;let e=await r.requestWindow({width:420,height:320});H(e.document),e.addEventListener(`pagehide`,()=>n(void 0)),n(e)};return(0,z.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`,width:460},children:[(0,z.jsx)(C,{tone:`primary`,leading:(0,z.jsx)(a,{icon:i}),disabled:r===void 0,onClick:()=>t?t.close():void o(),children:(0,z.jsx)(I,{text:t?e.closePip:e.openPip,variants:[e.openPip,e.closePip],align:`center`})}),(0,z.jsx)(h,{tone:`subtle`,radius:`control`,style:{display:`grid`,placeItems:`center`,width:`100%`,minHeight:144,color:`var(--color-text-2)`},children:t?e.away:(0,z.jsx)(U,{})}),r===void 0&&(0,z.jsx)(`span`,{children:e.missing}),t&&(0,R.createPortal)((0,z.jsx)(j,{container:t.document.body,children:(0,z.jsx)(U,{})}),t.document.body)]})}function K(){let e=N(V);return(0,z.jsxs)(E,{children:[(0,z.jsx)(F,{id:`picture-in-picture-window`,code:{ja:`import {
  Archive,
  MoreHorizontal,
  Pencil,
  PictureInPicture2,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { PortalHost } from "./ui/portal-host";
import { TextMorph } from "./ui/text-morph";
import { Surface } from "./ui/surface";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          経過時間
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>経過時間</PopoverTitle>
          <PopoverDescription>開始から24分経過しています。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          会議を終了
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>会議を終了しますか？</DialogTitle>
            <DialogDescription>録音を止めます。</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>戻る</DialogClose>
            <DialogClose render={<Button tone="danger" />}>
              終了する
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="操作" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            メモを書く
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            あとで確認
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="このウィンドウ内に表示されます">
        <Button tone="ghost">ツールチップ</Button>
      </Tooltip>
    </div>
  );
}

export function PictureInPictureWindow() {
  const [small, setSmall] = useState<Window>();
  const api = useSyncExternalStore(
    () => () => undefined,
    () => window.documentPictureInPicture,
    () => undefined,
  );
  const open = async () => {
    if (api === undefined) return;
    const opened = await api.requestWindow({ width: 420, height: 320 });
    dress(opened.document);
    opened.addEventListener("pagehide", () => setSmall(undefined));
    setSmall(opened);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <Button
        tone="primary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined}
        onClick={() => (small ? small.close() : void open())}
      >
        <TextMorph
          text={small ? "ページに戻す" : "別ウィンドウで開く"}
          variants={["別ウィンドウで開く", "ページに戻す"]}
          align="center"
        />
      </Button>
      <Surface
        tone="subtle"
        radius="control"
        style={{
          display: "grid",
          placeItems: "center",
          width: "100%",
          minHeight: 144,
          color: "var(--color-text-2)",
        }}
      >
        {small ? "別ウィンドウで表示中" : <Overlays />}
      </Surface>
      {api === undefined && (
        <span>
          このブラウザは Document Picture-in-Picture に対応していません。
        </span>
      )}
      {small &&
        createPortal(
          <PortalHost container={small.document.body}>
            <Overlays />
          </PortalHost>,
          small.document.body,
        )}
    </div>
  );
}`,zh:`import {
  Archive,
  MoreHorizontal,
  Pencil,
  PictureInPicture2,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { PortalHost } from "./ui/portal-host";
import { TextMorph } from "./ui/text-morph";
import { Surface } from "./ui/surface";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          已用时间
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>已用时间</PopoverTitle>
          <PopoverDescription>会议已进行 24 分钟。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          结束会议
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>要结束会议吗？</DialogTitle>
            <DialogDescription>将停止录音。</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>返回</DialogClose>
            <DialogClose render={<Button tone="danger" />}>结束</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="操作" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            写备忘
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            稍后确认
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="显示在这个窗口里">
        <Button tone="ghost">提示</Button>
      </Tooltip>
    </div>
  );
}

export function PictureInPictureWindow() {
  const [small, setSmall] = useState<Window>();
  const api = useSyncExternalStore(
    () => () => undefined,
    () => window.documentPictureInPicture,
    () => undefined,
  );
  const open = async () => {
    if (api === undefined) return;
    const opened = await api.requestWindow({ width: 420, height: 320 });
    dress(opened.document);
    opened.addEventListener("pagehide", () => setSmall(undefined));
    setSmall(opened);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <Button
        tone="primary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined}
        onClick={() => (small ? small.close() : void open())}
      >
        <TextMorph
          text={small ? "放回主页面" : "在小窗中打开"}
          variants={["在小窗中打开", "放回主页面"]}
          align="center"
        />
      </Button>
      <Surface
        tone="subtle"
        radius="control"
        style={{
          display: "grid",
          placeItems: "center",
          width: "100%",
          minHeight: 144,
          color: "var(--color-text-2)",
        }}
      >
        {small ? "正在小窗中显示" : <Overlays />}
      </Surface>
      {api === undefined && <span>当前浏览器不支持画中画小窗。</span>}
      {small &&
        createPortal(
          <PortalHost container={small.document.body}>
            <Overlays />
          </PortalHost>,
          small.document.body,
        )}
    </div>
  );
}`,en:`import {
  Archive,
  MoreHorizontal,
  Pencil,
  PictureInPicture2,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { PortalHost } from "./ui/portal-host";
import { TextMorph } from "./ui/text-morph";
import { Surface } from "./ui/surface";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Elapsed time
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>Elapsed time</PopoverTitle>
          <PopoverDescription>24 minutes elapsed.</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          End meeting
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>End the meeting?</DialogTitle>
            <DialogDescription>Stops the recording.</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>Back</DialogClose>
            <DialogClose render={<Button tone="danger" />}>End</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="Actions" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            Add note
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            Follow up later
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="Opens in this window">
        <Button tone="ghost">Info</Button>
      </Tooltip>
    </div>
  );
}

export function PictureInPictureWindow() {
  const [small, setSmall] = useState<Window>();
  const api = useSyncExternalStore(
    () => () => undefined,
    () => window.documentPictureInPicture,
    () => undefined,
  );
  const open = async () => {
    if (api === undefined) return;
    const opened = await api.requestWindow({ width: 420, height: 320 });
    dress(opened.document);
    opened.addEventListener("pagehide", () => setSmall(undefined));
    setSmall(opened);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <Button
        tone="primary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined}
        onClick={() => (small ? small.close() : void open())}
      >
        <TextMorph
          text={small ? "Return to page" : "Pop out window"}
          variants={["Pop out window", "Return to page"]}
          align="center"
        />
      </Button>
      <Surface
        tone="subtle"
        radius="control"
        style={{
          display: "grid",
          placeItems: "center",
          width: "100%",
          minHeight: 144,
          color: "var(--color-text-2)",
        }}
      >
        {small ? "Showing in the floating window" : <Overlays />}
      </Surface>
      {api === undefined && (
        <span>
          Document Picture-in-Picture isn’t supported in this browser.
        </span>
      )}
      {small &&
        createPortal(
          <PortalHost container={small.document.body}>
            <Overlays />
          </PortalHost>,
          small.document.body,
        )}
    </div>
  );
}`,key:`portal-host.code.picture-in-picture-window`},needs:{parts:[`button`,`dialog`,`icon`,`menu`,`popover`,`text-morph`,`surface`,`tooltip`],packages:[`react-dom`]},title:e.pip,note:e.pipNote,of:G}),(0,z.jsx)(F,{id:`in-a-frame`,code:{ja:`import { Archive, MoreHorizontal, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          経過時間
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>経過時間</PopoverTitle>
          <PopoverDescription>開始から24分経過しています。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          会議を終了
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>会議を終了しますか？</DialogTitle>
            <DialogDescription>録音を止めます。</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>戻る</DialogClose>
            <DialogClose render={<Button tone="danger" />}>
              終了する
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="操作" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            メモを書く
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            あとで確認
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="このウィンドウ内に表示されます">
        <Button tone="ghost">ツールチップ</Button>
      </Tooltip>
    </div>
  );
}

export function InAFrame() {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [body, setBody] = useState<HTMLElement>();
  useEffect(() => {
    const inner = frame?.contentDocument;
    if (!inner) return;
    dress(inner);
    setBody(inner.body);
  }, [frame]);
  return (
    <iframe
      ref={setFrame}
      title="別ウィンドウと iframe"
      style={{
        width: 560,
        maxWidth: "100%",
        height: 300,
        border: "1px solid var(--color-border)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
      }}
    >
      {body && createPortal(<Overlays />, body)}
    </iframe>
  );
}`,zh:`import { Archive, MoreHorizontal, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          已用时间
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>已用时间</PopoverTitle>
          <PopoverDescription>会议已进行 24 分钟。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          结束会议
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>要结束会议吗？</DialogTitle>
            <DialogDescription>将停止录音。</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>返回</DialogClose>
            <DialogClose render={<Button tone="danger" />}>结束</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="操作" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            写备忘
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            稍后确认
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="显示在这个窗口里">
        <Button tone="ghost">提示</Button>
      </Tooltip>
    </div>
  );
}

export function InAFrame() {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [body, setBody] = useState<HTMLElement>();
  useEffect(() => {
    const inner = frame?.contentDocument;
    if (!inner) return;
    dress(inner);
    setBody(inner.body);
  }, [frame]);
  return (
    <iframe
      ref={setFrame}
      title="另一个文档"
      style={{
        width: 560,
        maxWidth: "100%",
        height: 300,
        border: "1px solid var(--color-border)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
      }}
    >
      {body && createPortal(<Overlays />, body)}
    </iframe>
  );
}`,en:`import { Archive, MoreHorizontal, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Elapsed time
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>Elapsed time</PopoverTitle>
          <PopoverDescription>24 minutes elapsed.</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          End meeting
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>End the meeting?</DialogTitle>
            <DialogDescription>Stops the recording.</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>Back</DialogClose>
            <DialogClose render={<Button tone="danger" />}>End</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="Actions" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            Add note
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            Follow up later
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="Opens in this window">
        <Button tone="ghost">Info</Button>
      </Tooltip>
    </div>
  );
}

export function InAFrame() {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [body, setBody] = useState<HTMLElement>();
  useEffect(() => {
    const inner = frame?.contentDocument;
    if (!inner) return;
    dress(inner);
    setBody(inner.body);
  }, [frame]);
  return (
    <iframe
      ref={setFrame}
      title="Iframe document"
      style={{
        width: 560,
        maxWidth: "100%",
        height: 300,
        border: "1px solid var(--color-border)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
      }}
    >
      {body && createPortal(<Overlays />, body)}
    </iframe>
  );
}`,key:`portal-host.code.in-a-frame`},needs:{parts:[`button`,`dialog`,`icon`,`menu`,`popover`,`tooltip`],packages:[`react-dom`]},title:e.follows,note:e.followsNote,of:W})]})}export{K as default,B as meta,V as texts};