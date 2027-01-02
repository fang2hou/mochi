import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./smartphone-fUsqMih0.js";import{t as n}from"./tablet-CcVwy1Dz.js";import{Au as r,E as i,Id as a,Ji as o,Jr as s,T as c,b as l,ko as u,lo as d,qi as f,v as p,y as m}from"./index-6fS1s7VO.js";import{t as h}from"./resizable-frame-CZVV_FO3.js";var g=e(a(),1),_=r(),v={title:{ja:`リサイズフレーム`,zh:`可调尺寸框`,en:`Resizable frame`},group:`layout`},y=o({ja:{basic:`幅`,basicNote:`端のハンドルをドラッグして幅を変えられ、ダブルクリックすると元の幅に戻ります。`,both:`幅と高さ`,height:`高さ`,limits:`最小サイズと最大サイズ`,limitsNote:`サイズの範囲は minSize と maxSize で制限し、ドラッグ時に吸着する位置は snaps で指定します。`,controlled:`サイズの制御`,disabled:`無効状態`,advice:`良い例と避けたい例`,doText:`さまざまな幅にコンポーネントがどう適応するかを試せる場面で使います。`,dontText:`アプリの画面を複数の領域に分割する用途には使わず、リサイズパネルを選んでください。`,letterTitle:`チームランチの日程変更`,letterText:`今週木曜日に予定していたチームランチですが、リリース作業と重なったため金曜日の12時半に変更します。お店は変わらず駅前のイタリアンを予約しています。都合がつかない方は水曜日までに佐藤まで知らせてください。`,device:`デバイスサイズ`,phone:`スマホ`,tablet:`タブレット`,projects:`プロジェクト`},zh:{basic:`宽度`,basicNote:`拖拽边缘的手柄即可改变宽度，双击可恢复初始宽度。`,both:`宽度与高度`,height:`高度`,limits:`最小与最大尺寸`,limitsNote:`可通过 minSize 和 maxSize 限制尺寸范围，并用 snaps 设置拖拽时的吸附尺寸。`,controlled:`受控尺寸`,disabled:`禁用状态`,advice:`使用建议`,doText:`用于让读者亲自体验组件在不同宽度下的自适应表现。`,dontText:`不要用它来划分应用界面的工作区，这类布局请改用分割面板。`,letterTitle:`团队聚餐改期通知`,letterText:`原定本周四中午的团队聚餐因与发版时间冲突，改到周五12点半举行。餐厅还是之前订好的南山路云南菜馆，包间已经重新确认。如果时间有冲突，请在周三下班前告诉林薇以便调整人数。`,device:`设备尺寸`,phone:`手机`,tablet:`平板`,projects:`项目`},en:{basic:`Width`,basicNote:`Drag the handle on the edge to change the width, or double-click it to restore the initial width.`,both:`Width and height`,height:`Height`,limits:`Minimum and maximum size`,limitsNote:`Use minSize and maxSize to bound the dimensions, and snaps to set the sizes where dragging catches.`,controlled:`Controlled size`,disabled:`Disabled state`,advice:`Guidelines`,doText:`Use it to let readers test how a component adapts across different widths.`,dontText:`Do not use it to divide panes inside an application; use Resizable panels for that instead.`,letterTitle:`New day for team lunch`,letterText:`We are moving Thursday’s team lunch to Friday at 12:30 pm so it does not overlap with the release. Our table at the taco spot on Market Street is still booked.`,device:`Device size`,phone:`Phone`,tablet:`Tablet`,projects:`Projects`}},`resizable-frame.texts`);function b(){let e=f(y);return(0,_.jsxs)(h,{defaultSize:{width:420},minSize:{width:200},style:{padding:`var(--space-10)`},children:[(0,_.jsx)(`strong`,{children:e.letterTitle}),(0,_.jsx)(`p`,{style:{margin:`var(--space-3) 0 0`},children:e.letterText})]})}function x(){let e=f(y);return(0,_.jsxs)(h,{axis:`both`,defaultSize:{width:360,height:200},minSize:{width:200,height:120},maxSize:{height:360},style:{padding:`var(--space-10)`},children:[(0,_.jsx)(`strong`,{children:e.letterTitle}),(0,_.jsx)(`p`,{style:{margin:`var(--space-3) 0 0`},children:e.letterText})]})}function S(){let e=f(y);return(0,_.jsx)(h,{axis:`height`,defaultSize:{width:360,height:160},minSize:{height:96},maxSize:{height:280},children:(0,_.jsx)(d,{style:{height:`100%`},children:(0,_.jsxs)(`div`,{style:{padding:`var(--space-10)`},children:[(0,_.jsx)(`strong`,{children:e.letterTitle}),(0,_.jsx)(`p`,{style:{margin:`var(--space-3) 0 0`},children:e.letterText}),(0,_.jsx)(`p`,{style:{margin:`var(--space-3) 0 0`},children:e.letterText})]})})})}function C(){let e=f(y);return(0,_.jsxs)(h,{defaultSize:{width:320},minSize:{width:240},maxSize:{width:480},snaps:{width:[240,320,400,480]},style:{padding:`var(--space-10)`},children:[(0,_.jsx)(`strong`,{children:e.letterTitle}),(0,_.jsx)(`p`,{style:{margin:`var(--space-3) 0 0`},children:e.letterText})]})}function w(){let e=f(y),[r,i]=(0,g.useState)(390);return(0,_.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gap:`var(--space-8)`,width:`100%`},children:[(0,_.jsx)(u,{label:e.device,options:[{value:`390`,label:e.phone,icon:t},{value:`640`,label:e.tablet,icon:n}],value:r===390?`390`:r===640?`640`:void 0,onValueChange:e=>i(Number(e))}),(0,_.jsxs)(h,{size:{width:r},onSizeChange:e=>i(e.width??r),minSize:{width:240},style:{padding:`var(--space-10)`},children:[(0,_.jsx)(`strong`,{children:e.letterTitle}),(0,_.jsx)(`p`,{style:{margin:`var(--space-3) 0 0`},children:e.letterText})]})]})}function T(){let e=f(y);return(0,_.jsx)(h,{disabled:!0,defaultSize:{width:320},style:{padding:`var(--space-10)`},children:(0,_.jsx)(`strong`,{children:e.letterTitle})})}function E({label:e}){return(0,_.jsxs)(`div`,{style:{display:`flex`,width:`100%`},children:[(0,_.jsx)(h,{nudge:!1,defaultSize:{width:140},style:{height:140,padding:`var(--space-8)`},children:(0,_.jsx)(`strong`,{children:e})}),(0,_.jsx)(s,{outlined:!0,radius:`section`,style:{flex:1,minWidth:0,height:140}})]})}function D(){let e=f(y);return(0,_.jsxs)(l,{children:[(0,_.jsx)(m,{id:`basic`,code:{ja:`import { ResizableFrame } from "./ui/resizable-frame";

export function Basic() {
  return (
    <ResizableFrame
      defaultSize={{ width: 420 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>チームランチの日程変更</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        今週木曜日に予定していたチームランチですが、リリース作業と重なったため金曜日の12時半に変更します。お店は変わらず駅前のイタリアンを予約しています。都合がつかない方は水曜日までに佐藤まで知らせてください。
      </p>
    </ResizableFrame>
  );
}`,zh:`import { ResizableFrame } from "./ui/resizable-frame";

export function Basic() {
  return (
    <ResizableFrame
      defaultSize={{ width: 420 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>团队聚餐改期通知</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        原定本周四中午的团队聚餐因与发版时间冲突，改到周五12点半举行。餐厅还是之前订好的南山路云南菜馆，包间已经重新确认。如果时间有冲突，请在周三下班前告诉林薇以便调整人数。
      </p>
    </ResizableFrame>
  );
}`,en:`import { ResizableFrame } from "./ui/resizable-frame";

export function Basic() {
  return (
    <ResizableFrame
      defaultSize={{ width: 420 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>New day for team lunch</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        We are moving Thursday’s team lunch to Friday at 12:30 pm so it does not
        overlap with the release. Our table at the taco spot on Market Street is
        still booked.
      </p>
    </ResizableFrame>
  );
}`,key:`resizable-frame.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:b}),(0,_.jsx)(m,{id:`both`,code:{ja:`import { ResizableFrame } from "./ui/resizable-frame";

export function Both() {
  return (
    <ResizableFrame
      axis="both"
      defaultSize={{ width: 360, height: 200 }}
      minSize={{ width: 200, height: 120 }}
      maxSize={{ height: 360 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>チームランチの日程変更</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        今週木曜日に予定していたチームランチですが、リリース作業と重なったため金曜日の12時半に変更します。お店は変わらず駅前のイタリアンを予約しています。都合がつかない方は水曜日までに佐藤まで知らせてください。
      </p>
    </ResizableFrame>
  );
}`,zh:`import { ResizableFrame } from "./ui/resizable-frame";

export function Both() {
  return (
    <ResizableFrame
      axis="both"
      defaultSize={{ width: 360, height: 200 }}
      minSize={{ width: 200, height: 120 }}
      maxSize={{ height: 360 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>团队聚餐改期通知</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        原定本周四中午的团队聚餐因与发版时间冲突，改到周五12点半举行。餐厅还是之前订好的南山路云南菜馆，包间已经重新确认。如果时间有冲突，请在周三下班前告诉林薇以便调整人数。
      </p>
    </ResizableFrame>
  );
}`,en:`import { ResizableFrame } from "./ui/resizable-frame";

export function Both() {
  return (
    <ResizableFrame
      axis="both"
      defaultSize={{ width: 360, height: 200 }}
      minSize={{ width: 200, height: 120 }}
      maxSize={{ height: 360 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>New day for team lunch</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        We are moving Thursday’s team lunch to Friday at 12:30 pm so it does not
        overlap with the release. Our table at the taco spot on Market Street is
        still booked.
      </p>
    </ResizableFrame>
  );
}`,key:`resizable-frame.code.both`},needs:{parts:[],packages:[]},title:e.both,of:x}),(0,_.jsx)(m,{id:`height`,code:{ja:`import { ResizableFrame } from "./ui/resizable-frame";
import { ScrollArea } from "./ui/scroll-area";

export function Height() {
  return (
    <ResizableFrame
      axis="height"
      defaultSize={{ width: 360, height: 160 }}
      minSize={{ height: 96 }}
      maxSize={{ height: 280 }}
    >
      <ScrollArea style={{ height: "100%" }}>
        <div style={{ padding: "var(--space-10)" }}>
          <strong>チームランチの日程変更</strong>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            今週木曜日に予定していたチームランチですが、リリース作業と重なったため金曜日の12時半に変更します。お店は変わらず駅前のイタリアンを予約しています。都合がつかない方は水曜日までに佐藤まで知らせてください。
          </p>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            今週木曜日に予定していたチームランチですが、リリース作業と重なったため金曜日の12時半に変更します。お店は変わらず駅前のイタリアンを予約しています。都合がつかない方は水曜日までに佐藤まで知らせてください。
          </p>
        </div>
      </ScrollArea>
    </ResizableFrame>
  );
}`,zh:`import { ResizableFrame } from "./ui/resizable-frame";
import { ScrollArea } from "./ui/scroll-area";

export function Height() {
  return (
    <ResizableFrame
      axis="height"
      defaultSize={{ width: 360, height: 160 }}
      minSize={{ height: 96 }}
      maxSize={{ height: 280 }}
    >
      <ScrollArea style={{ height: "100%" }}>
        <div style={{ padding: "var(--space-10)" }}>
          <strong>团队聚餐改期通知</strong>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            原定本周四中午的团队聚餐因与发版时间冲突，改到周五12点半举行。餐厅还是之前订好的南山路云南菜馆，包间已经重新确认。如果时间有冲突，请在周三下班前告诉林薇以便调整人数。
          </p>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            原定本周四中午的团队聚餐因与发版时间冲突，改到周五12点半举行。餐厅还是之前订好的南山路云南菜馆，包间已经重新确认。如果时间有冲突，请在周三下班前告诉林薇以便调整人数。
          </p>
        </div>
      </ScrollArea>
    </ResizableFrame>
  );
}`,en:`import { ResizableFrame } from "./ui/resizable-frame";
import { ScrollArea } from "./ui/scroll-area";

export function Height() {
  return (
    <ResizableFrame
      axis="height"
      defaultSize={{ width: 360, height: 160 }}
      minSize={{ height: 96 }}
      maxSize={{ height: 280 }}
    >
      <ScrollArea style={{ height: "100%" }}>
        <div style={{ padding: "var(--space-10)" }}>
          <strong>New day for team lunch</strong>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            We are moving Thursday’s team lunch to Friday at 12:30 pm so it does
            not overlap with the release. Our table at the taco spot on Market
            Street is still booked.
          </p>
          <p style={{ margin: "var(--space-3) 0 0" }}>
            We are moving Thursday’s team lunch to Friday at 12:30 pm so it does
            not overlap with the release. Our table at the taco spot on Market
            Street is still booked.
          </p>
        </div>
      </ScrollArea>
    </ResizableFrame>
  );
}`,key:`resizable-frame.code.height`},needs:{parts:[`scroll-area`],packages:[]},title:e.height,of:S}),(0,_.jsx)(m,{id:`limits`,code:{ja:`import { ResizableFrame } from "./ui/resizable-frame";

export function Limits() {
  return (
    <ResizableFrame
      defaultSize={{ width: 320 }}
      minSize={{ width: 240 }}
      maxSize={{ width: 480 }}
      snaps={{ width: [240, 320, 400, 480] }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>チームランチの日程変更</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        今週木曜日に予定していたチームランチですが、リリース作業と重なったため金曜日の12時半に変更します。お店は変わらず駅前のイタリアンを予約しています。都合がつかない方は水曜日までに佐藤まで知らせてください。
      </p>
    </ResizableFrame>
  );
}`,zh:`import { ResizableFrame } from "./ui/resizable-frame";

export function Limits() {
  return (
    <ResizableFrame
      defaultSize={{ width: 320 }}
      minSize={{ width: 240 }}
      maxSize={{ width: 480 }}
      snaps={{ width: [240, 320, 400, 480] }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>团队聚餐改期通知</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        原定本周四中午的团队聚餐因与发版时间冲突，改到周五12点半举行。餐厅还是之前订好的南山路云南菜馆，包间已经重新确认。如果时间有冲突，请在周三下班前告诉林薇以便调整人数。
      </p>
    </ResizableFrame>
  );
}`,en:`import { ResizableFrame } from "./ui/resizable-frame";

export function Limits() {
  return (
    <ResizableFrame
      defaultSize={{ width: 320 }}
      minSize={{ width: 240 }}
      maxSize={{ width: 480 }}
      snaps={{ width: [240, 320, 400, 480] }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>New day for team lunch</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>
        We are moving Thursday’s team lunch to Friday at 12:30 pm so it does not
        overlap with the release. Our table at the taco spot on Market Street is
        still booked.
      </p>
    </ResizableFrame>
  );
}`,key:`resizable-frame.code.limits`},needs:{parts:[],packages:[]},title:e.limits,note:e.limitsNote,of:C}),(0,_.jsx)(m,{id:`controlled`,code:{ja:`import { Smartphone, Tablet } from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Controlled() {
  const [width, setWidth] = useState(390);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <SegmentedControl
        label="デバイスサイズ"
        options={[
          { value: "390", label: "スマホ", icon: Smartphone },
          { value: "640", label: "タブレット", icon: Tablet },
        ]}
        value={width === 390 ? "390" : width === 640 ? "640" : undefined}
        onValueChange={(next) => setWidth(Number(next))}
      />
      <ResizableFrame
        size={{ width }}
        onSizeChange={(size) => setWidth(size.width ?? width)}
        minSize={{ width: 240 }}
        style={{ padding: "var(--space-10)" }}
      >
        <strong>チームランチの日程変更</strong>
        <p style={{ margin: "var(--space-3) 0 0" }}>
          今週木曜日に予定していたチームランチですが、リリース作業と重なったため金曜日の12時半に変更します。お店は変わらず駅前のイタリアンを予約しています。都合がつかない方は水曜日までに佐藤まで知らせてください。
        </p>
      </ResizableFrame>
    </div>
  );
}`,zh:`import { Smartphone, Tablet } from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Controlled() {
  const [width, setWidth] = useState(390);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <SegmentedControl
        label="设备尺寸"
        options={[
          { value: "390", label: "手机", icon: Smartphone },
          { value: "640", label: "平板", icon: Tablet },
        ]}
        value={width === 390 ? "390" : width === 640 ? "640" : undefined}
        onValueChange={(next) => setWidth(Number(next))}
      />
      <ResizableFrame
        size={{ width }}
        onSizeChange={(size) => setWidth(size.width ?? width)}
        minSize={{ width: 240 }}
        style={{ padding: "var(--space-10)" }}
      >
        <strong>团队聚餐改期通知</strong>
        <p style={{ margin: "var(--space-3) 0 0" }}>
          原定本周四中午的团队聚餐因与发版时间冲突，改到周五12点半举行。餐厅还是之前订好的南山路云南菜馆，包间已经重新确认。如果时间有冲突，请在周三下班前告诉林薇以便调整人数。
        </p>
      </ResizableFrame>
    </div>
  );
}`,en:`import { Smartphone, Tablet } from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { SegmentedControl } from "./ui/segmented-control";

export function Controlled() {
  const [width, setWidth] = useState(390);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <SegmentedControl
        label="Device size"
        options={[
          { value: "390", label: "Phone", icon: Smartphone },
          { value: "640", label: "Tablet", icon: Tablet },
        ]}
        value={width === 390 ? "390" : width === 640 ? "640" : undefined}
        onValueChange={(next) => setWidth(Number(next))}
      />
      <ResizableFrame
        size={{ width }}
        onSizeChange={(size) => setWidth(size.width ?? width)}
        minSize={{ width: 240 }}
        style={{ padding: "var(--space-10)" }}
      >
        <strong>New day for team lunch</strong>
        <p style={{ margin: "var(--space-3) 0 0" }}>
          We are moving Thursday’s team lunch to Friday at 12:30 pm so it does
          not overlap with the release. Our table at the taco spot on Market
          Street is still booked.
        </p>
      </ResizableFrame>
    </div>
  );
}`,key:`resizable-frame.code.controlled`},needs:{parts:[`segmented-control`],packages:[]},title:e.controlled,of:w}),(0,_.jsx)(m,{id:`disabled`,code:{ja:`import { ResizableFrame } from "./ui/resizable-frame";

export function Disabled() {
  return (
    <ResizableFrame
      disabled
      defaultSize={{ width: 320 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>チームランチの日程変更</strong>
    </ResizableFrame>
  );
}`,zh:`import { ResizableFrame } from "./ui/resizable-frame";

export function Disabled() {
  return (
    <ResizableFrame
      disabled
      defaultSize={{ width: 320 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>团队聚餐改期通知</strong>
    </ResizableFrame>
  );
}`,en:`import { ResizableFrame } from "./ui/resizable-frame";

export function Disabled() {
  return (
    <ResizableFrame
      disabled
      defaultSize={{ width: 320 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>New day for team lunch</strong>
    </ResizableFrame>
  );
}`,key:`resizable-frame.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:T}),(0,_.jsxs)(p,{title:e.advice,children:[(0,_.jsx)(c,{note:e.doText,children:(0,_.jsx)(b,{})}),(0,_.jsx)(i,{note:e.dontText,children:(0,_.jsx)(E,{label:e.projects})})]})]})}export{D as default,v as meta,y as texts};