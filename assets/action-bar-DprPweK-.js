import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./arrow-left-D_Pd_O9P.js";import{t as n}from"./folder-input-B-Qg9qYw.js";import{Al as r,Au as i,Id as a,Ji as o,Ul as s,Wl as c,Yu as l,b as u,qi as d,qu as f,y as p}from"./index-CvS4EB5i.js";import{n as m,t as h}from"./action-bar-V-gG5vKt.js";var g=e(a(),1),_=i(),v={title:{ja:`アクションバー`,zh:`操作栏`,en:`Action bar`},group:`actions`},y=o({ja:{centred:`基本`,centredNote:`framed を指定すると、バー全体を1つの枠にまとめます。`,selection:`選択中の操作`,backButton:`戻るボタン`,three:`3件を選択中`,move:`移動`,remove:`削除`,clear:`選択を解除`,back:`一覧へ戻る`},zh:{centred:`底部悬浮`,centredNote:`加上 framed 可把列表和操作栏放入同一容器，出现和收起都有过渡动画。`,selection:`批量操作栏`,backButton:`返回按钮`,three:`已选 3 项`,move:`移动`,remove:`删除`,clear:`取消选择`,back:`返回列表`},en:{centred:`Selection bar`,centredNote:`Pass framed to group the actions in a single floating bar.`,selection:`Selection actions`,backButton:`Back button`,three:`3 selected`,move:`Move`,remove:`Delete`,clear:`Clear selection`,back:`Back to list`}},`action-bar.texts`);function b(){let e=d(y),[t,i]=(0,g.useState)(!0);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(s,{tone:`ghost`,onClick:()=>i(!t),children:e.selection}),(0,_.jsxs)(h,{framed:!0,open:t,children:[(0,_.jsx)(m,{children:e.three}),(0,_.jsx)(s,{tone:`quiet`,size:`small`,leading:(0,_.jsx)(r,{icon:n}),children:e.move}),(0,_.jsx)(s,{tone:`danger-tint`,size:`small`,leading:(0,_.jsx)(r,{icon:l}),children:e.remove}),(0,_.jsx)(c,{label:e.clear,tone:`plain`,size:`small`,tooltipSide:`top`,onClick:()=>i(!1),children:(0,_.jsx)(r,{icon:f})})]})]})}function x(){let e=d(y),[n,i]=(0,g.useState)(!1);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(s,{tone:`ghost`,onClick:()=>i(!n),children:e.backButton}),(0,_.jsx)(h,{open:n,children:(0,_.jsx)(s,{tone:`ghost`,leading:(0,_.jsx)(r,{icon:t}),onClick:()=>i(!1),children:e.back})})]})}function S(){let e=d(y);return(0,_.jsxs)(u,{children:[(0,_.jsx)(p,{id:`selection`,code:{ja:`import { FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function Selection() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        選択中の操作
      </Button>
      <ActionBar framed open={open}>
        <ActionBarText>3件を選択中</ActionBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          移動
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          削除
        </Button>
        <IconButton
          label="選択を解除"
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </ActionBar>
    </>
  );
}`,zh:`import { FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function Selection() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        批量操作栏
      </Button>
      <ActionBar framed open={open}>
        <ActionBarText>已选 3 项</ActionBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          移动
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          删除
        </Button>
        <IconButton
          label="取消选择"
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </ActionBar>
    </>
  );
}`,en:`import { FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function Selection() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        Selection actions
      </Button>
      <ActionBar framed open={open}>
        <ActionBarText>3 selected</ActionBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          Move
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          Delete
        </Button>
        <IconButton
          label="Clear selection"
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </ActionBar>
    </>
  );
}`,key:`action-bar.code.selection`},needs:{parts:[`button`,`icon`],packages:[]},title:e.centred,note:e.centredNote,of:b}),(0,_.jsx)(p,{id:`back-button`,code:{ja:`import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ActionBar } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function BackButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        戻るボタン
      </Button>
      <ActionBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          一覧へ戻る
        </Button>
      </ActionBar>
    </>
  );
}`,zh:`import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ActionBar } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function BackButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        返回按钮
      </Button>
      <ActionBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          返回列表
        </Button>
      </ActionBar>
    </>
  );
}`,en:`import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ActionBar } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function BackButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        Back button
      </Button>
      <ActionBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          Back to list
        </Button>
      </ActionBar>
    </>
  );
}`,key:`action-bar.code.back-button`},needs:{parts:[`button`,`icon`],packages:[]},title:e.backButton,of:x})]})}export{S as default,v as meta,y as texts};