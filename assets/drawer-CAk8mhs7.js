import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$a as t,Al as n,Au as r,Id as i,Ja as a,Ji as o,Ka as s,Pd as c,Qa as l,Ul as u,Xa as d,Ya as f,Za as p,b as m,ei as h,eo as g,hi as _,li as v,md as y,ni as b,qa as x,qi as S,x as C,y as w}from"./index-CiOPeR9O.js";import{t as T}from"./share-2-DdG1hKyL.js";var E={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]};E.node;var D=c(E),O=e(i(),1),k=r(),A={title:{ja:`ドロワー`,zh:`抽屉`,en:`Drawer`},group:`overlays`},j=o({ja:{basic:`基本`,filtering:`絞り込み`,sharing:`ボトムシート`,sides:`表示方向`,sidesNote:`画面の端へスワイプすると閉じます。`,right:`右から`,left:`左から`,bottom:`下から`,top:`上から`,sizes:`幅`,sizesNote:`フォームやテーブルを含む詳細表示には large を使います。`,regular:`標準`,large:`広め`,notices:`通知`,noNotices:`新しい通知はありません。届いたらここに表示されます。`,close:`閉じる`,openSettings:`設定を開く`,scene:`絞り込みと共有`,sceneNote:`項目が多い絞り込みは横から、手短な共有操作は下から表示します。`,filter:`絞り込み`,filterText:`一覧に表示する会議を期間と参加者で絞り込みます。`,period:`期間`,week:`この1週間`,month:`この1か月`,all:`すべての期間`,guests:`参加者`,sato:`佐藤`,suzuki:`鈴木`,takahashi:`高橋`,tanaka:`田中`,reset:`リセット`,apply:`適用する`,share:`共有`,shareMinutes:`議事録を共有`,shareText:`リンクを知っている参加者だけが閲覧できます。`,cancel:`キャンセル`,copyLink:`リンクをコピー`},zh:{basic:`基本用法`,filtering:`侧边筛选`,sharing:`底部操作面板`,sides:`滑出方向`,sidesNote:`向滑出的边缘拖动也能关闭。`,right:`从右侧`,left:`从左侧`,bottom:`从底部`,top:`从顶部`,sizes:`尺寸`,sizesNote:`详情里包含表单或表格时，建议用 large。`,regular:`标准`,large:`宽`,notices:`通知`,noNotices:`暂无新通知，收到后会显示在这里。`,close:`关闭`,openSettings:`打开设置`,scene:`筛选与分享`,sceneNote:`筛选项较多时适合从侧边滑出，简短的操作面板可以从底部滑出。`,filter:`侧边筛选`,filterText:`按时间范围和参会人筛选列表中的会议。`,period:`时间范围`,week:`最近一周`,month:`最近一个月`,all:`全部时间`,guests:`参会人`,sato:`林晓雯`,suzuki:`陈宇`,takahashi:`赵一帆`,tanaka:`王思远`,reset:`重置`,apply:`应用`,share:`分享`,shareMinutes:`分享会议纪要`,shareText:`只有拿到链接的参会人才能查看。`,cancel:`取消`,copyLink:`复制链接`},en:{basic:`Basic`,filtering:`Filtering`,sharing:`Bottom drawer`,sides:`Side`,sidesNote:`Users can also drag the drawer toward its edge to close it.`,right:`Right`,left:`Left`,bottom:`Bottom`,top:`Top`,sizes:`Width`,sizesNote:`Use the "large" width for detail views that include an edit form or table.`,regular:`Regular`,large:`Large`,notices:`Notifications`,noNotices:`Nothing new. Notifications will show up here.`,close:`Close`,openSettings:`Open settings`,scene:`Forms vs. quick actions`,sceneNote:`Use a side drawer for longer forms and a bottom drawer for quick actions.`,filter:`Filter`,filterText:`Filter meetings by date range and attendee.`,period:`Period`,week:`Past week`,month:`Past month`,all:`All time`,guests:`Attendees`,sato:`Maya`,suzuki:`Owen`,takahashi:`Ines`,tanaka:`Theo`,reset:`Reset`,apply:`Apply`,share:`Share`,shareMinutes:`Share meeting notes`,shareText:`Only attendees with the link can view these notes.`,cancel:`Cancel`,copyLink:`Copy link`}},`drawer.texts`);function M(){let e=S(j);return(0,k.jsxs)(s,{children:[(0,k.jsx)(g,{render:(0,k.jsx)(u,{tone:`secondary`}),children:e.notices}),(0,k.jsxs)(f,{children:[(0,k.jsxs)(l,{children:[(0,k.jsx)(t,{children:e.notices}),(0,k.jsx)(d,{children:e.noNotices}),(0,k.jsx)(a,{})]}),(0,k.jsxs)(p,{children:[(0,k.jsx)(a,{render:(0,k.jsx)(u,{tone:`ghost`}),children:e.close}),(0,k.jsx)(u,{tone:`primary`,children:e.openSettings})]})]})]})}function N({side:e,label:n}){let r=S(j);return(0,k.jsxs)(s,{side:e,children:[(0,k.jsx)(g,{render:(0,k.jsx)(u,{tone:`secondary`}),children:n}),(0,k.jsxs)(f,{children:[(0,k.jsxs)(l,{children:[(0,k.jsx)(t,{children:r.notices}),(0,k.jsx)(d,{children:r.noNotices}),(0,k.jsx)(a,{})]}),(0,k.jsxs)(p,{children:[(0,k.jsx)(a,{render:(0,k.jsx)(u,{tone:`ghost`}),children:r.close}),(0,k.jsx)(u,{tone:`primary`,children:r.openSettings})]})]})]})}function P(){let e=S(j);return(0,k.jsxs)(C,{by:`side`,children:[(0,k.jsx)(N,{side:`right`,label:e.right}),(0,k.jsx)(N,{side:`left`,label:e.left}),(0,k.jsx)(N,{side:`bottom`,label:e.bottom}),(0,k.jsx)(N,{side:`top`,label:e.top})]})}function F({size:e,label:n}){let r=S(j);return(0,k.jsxs)(s,{children:[(0,k.jsx)(g,{render:(0,k.jsx)(u,{tone:`secondary`}),children:n}),(0,k.jsxs)(f,{size:e,children:[(0,k.jsxs)(l,{children:[(0,k.jsx)(t,{children:r.notices}),(0,k.jsx)(d,{children:r.noNotices}),(0,k.jsx)(a,{})]}),(0,k.jsxs)(p,{children:[(0,k.jsx)(a,{render:(0,k.jsx)(u,{tone:`ghost`}),children:r.close}),(0,k.jsx)(u,{tone:`primary`,children:r.openSettings})]})]})]})}function I(){let e=S(j);return(0,k.jsxs)(C,{by:`size`,children:[(0,k.jsx)(F,{size:`regular`,label:e.regular}),(0,k.jsx)(F,{size:`large`,label:e.large})]})}function L({name:e,chosen:t,onChange:n}){let r=t.includes(e);return(0,k.jsx)(u,{tone:r?`primary`:`secondary`,size:`small`,"aria-pressed":r,onClick:()=>n(r?t.filter(t=>t!==e):[...t,e]),children:e})}function R(){let e=S(j),r=[{value:`week`,label:e.week},{value:`month`,label:e.month},{value:`all`,label:e.all}],[i,o]=(0,O.useState)(!1),[c,m]=(0,O.useState)(`month`),[y,C]=(0,O.useState)([e.sato]),w={display:`grid`,justifyItems:`start`,gap:`var(--space-4)`};return(0,k.jsxs)(s,{open:i,onOpenChange:o,children:[(0,k.jsx)(g,{render:(0,k.jsx)(u,{tone:`secondary`,leading:(0,k.jsx)(n,{icon:D})}),children:e.filter}),(0,k.jsxs)(f,{children:[(0,k.jsxs)(l,{children:[(0,k.jsx)(t,{children:e.filter}),(0,k.jsx)(d,{children:e.filterText}),(0,k.jsx)(a,{})]}),(0,k.jsxs)(x,{style:{display:`grid`,gap:`var(--space-10)`},children:[(0,k.jsxs)(`div`,{style:w,children:[(0,k.jsx)(`span`,{className:`ui-label`,children:e.period}),(0,k.jsxs)(h,{children:[(0,k.jsx)(_,{render:(0,k.jsx)(u,{tone:`secondary`}),children:r.find(e=>e.value===c)?.label}),(0,k.jsx)(b,{align:`start`,children:(0,k.jsx)(v,{label:e.period,value:c,options:r,onValueChange:m})})]})]}),(0,k.jsxs)(`div`,{style:w,children:[(0,k.jsx)(`span`,{className:`ui-label`,children:e.guests}),(0,k.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-4)`},children:[(0,k.jsx)(L,{name:e.sato,chosen:y,onChange:C}),(0,k.jsx)(L,{name:e.suzuki,chosen:y,onChange:C}),(0,k.jsx)(L,{name:e.takahashi,chosen:y,onChange:C}),(0,k.jsx)(L,{name:e.tanaka,chosen:y,onChange:C})]})]})]}),(0,k.jsxs)(p,{children:[(0,k.jsx)(u,{tone:`ghost`,onClick:()=>C([]),children:e.reset}),(0,k.jsx)(u,{tone:`primary`,onClick:()=>o(!1),children:e.apply})]})]})]})}function z(){let e=S(j);return(0,k.jsxs)(s,{side:`bottom`,children:[(0,k.jsx)(g,{render:(0,k.jsx)(u,{tone:`ghost`,leading:(0,k.jsx)(n,{icon:T})}),children:e.share}),(0,k.jsxs)(f,{children:[(0,k.jsxs)(l,{children:[(0,k.jsx)(t,{children:e.shareMinutes}),(0,k.jsx)(d,{children:e.shareText}),(0,k.jsx)(a,{})]}),(0,k.jsxs)(p,{children:[(0,k.jsx)(a,{render:(0,k.jsx)(u,{tone:`ghost`}),children:e.cancel}),(0,k.jsx)(u,{tone:`primary`,leading:(0,k.jsx)(n,{icon:y}),children:e.copyLink})]})]})]})}function B(){let e=S(j);return(0,k.jsxs)(m,{children:[(0,k.jsx)(w,{id:`basic`,code:{ja:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

export function Basic() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>通知</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>通知</DrawerTitle>
          <DrawerDescription>
            新しい通知はありません。届いたらここに表示されます。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>閉じる</DrawerClose>
          <Button tone="primary">設定を開く</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,zh:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

export function Basic() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>通知</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>通知</DrawerTitle>
          <DrawerDescription>
            暂无新通知，收到后会显示在这里。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>关闭</DrawerClose>
          <Button tone="primary">打开设置</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,en:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

export function Basic() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>
        Notifications
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            Nothing new. Notifications will show up here.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>Close</DrawerClose>
          <Button tone="primary">Open settings</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,key:`drawer.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:M}),(0,k.jsx)(w,{id:`sides`,code:{ja:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

function Notices({
  side,
  label,
}: {
  readonly side: DrawerSide;
  readonly label: string;
}) {
  return (
    <Drawer side={side}>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>通知</DrawerTitle>
          <DrawerDescription>
            新しい通知はありません。届いたらここに表示されます。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>閉じる</DrawerClose>
          <Button tone="primary">設定を開く</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notices side="right" label="右から" />
      <Notices side="left" label="左から" />
      <Notices side="bottom" label="下から" />
      <Notices side="top" label="上から" />
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

function Notices({
  side,
  label,
}: {
  readonly side: DrawerSide;
  readonly label: string;
}) {
  return (
    <Drawer side={side}>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>通知</DrawerTitle>
          <DrawerDescription>
            暂无新通知，收到后会显示在这里。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>关闭</DrawerClose>
          <Button tone="primary">打开设置</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notices side="right" label="从右侧" />
      <Notices side="left" label="从左侧" />
      <Notices side="bottom" label="从底部" />
      <Notices side="top" label="从顶部" />
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

function Notices({
  side,
  label,
}: {
  readonly side: DrawerSide;
  readonly label: string;
}) {
  return (
    <Drawer side={side}>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            Nothing new. Notifications will show up here.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>Close</DrawerClose>
          <Button tone="primary">Open settings</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notices side="right" label="Right" />
      <Notices side="left" label="Left" />
      <Notices side="bottom" label="Bottom" />
      <Notices side="top" label="Top" />
    </div>
  );
}`,key:`drawer.code.sides`},needs:{parts:[],packages:[]},title:e.sides,note:e.sidesNote,of:P}),(0,k.jsx)(w,{id:`sizes`,code:{ja:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSize,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

function Sized({
  size,
  label,
}: {
  readonly size: DrawerSize;
  readonly label: string;
}) {
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent size={size}>
        <DrawerHeader>
          <DrawerTitle>通知</DrawerTitle>
          <DrawerDescription>
            新しい通知はありません。届いたらここに表示されます。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>閉じる</DrawerClose>
          <Button tone="primary">設定を開く</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sized size="regular" label="標準" />
      <Sized size="large" label="広め" />
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSize,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

function Sized({
  size,
  label,
}: {
  readonly size: DrawerSize;
  readonly label: string;
}) {
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent size={size}>
        <DrawerHeader>
          <DrawerTitle>通知</DrawerTitle>
          <DrawerDescription>
            暂无新通知，收到后会显示在这里。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>关闭</DrawerClose>
          <Button tone="primary">打开设置</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sized size="regular" label="标准" />
      <Sized size="large" label="宽" />
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSize,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

function Sized({
  size,
  label,
}: {
  readonly size: DrawerSize;
  readonly label: string;
}) {
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent size={size}>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            Nothing new. Notifications will show up here.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>Close</DrawerClose>
          <Button tone="primary">Open settings</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sized size="regular" label="Regular" />
      <Sized size="large" label="Large" />
    </div>
  );
}`,key:`drawer.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,note:e.sizesNote,of:I}),(0,k.jsx)(w,{id:`filtering`,code:{ja:`import { ListFilter } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Menu, MenuRadioOptions, MenuContent, MenuTrigger } from "./ui/menu";

function Guest({
  name,
  chosen,
  onChange,
}: {
  readonly name: string;
  readonly chosen: readonly string[];
  readonly onChange: (chosen: readonly string[]) => void;
}) {
  const pressed = chosen.includes(name);
  return (
    <Button
      tone={pressed ? "primary" : "secondary"}
      size="small"
      aria-pressed={pressed}
      onClick={() =>
        onChange(
          pressed ? chosen.filter((each) => each !== name) : [...chosen, name],
        )
      }
    >
      {name}
    </Button>
  );
}

export function Filtering() {
  const periods = [
    { value: "week", label: "この1週間" },
    { value: "month", label: "この1か月" },
    { value: "all", label: "すべての期間" },
  ];
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState("month");
  const [chosen, setChosen] = useState<readonly string[]>(["佐藤"]);
  const field = {
    display: "grid",
    justifyItems: "start",
    gap: "var(--space-4)",
  } as const;
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={ListFilter} />} />
        }
      >
        絞り込み
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>絞り込み</DrawerTitle>
          <DrawerDescription>
            一覧に表示する会議を期間と参加者で絞り込みます。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ display: "grid", gap: "var(--space-10)" }}>
          <div style={field}>
            <span className="ui-label">期間</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuRadioOptions
                  label="期間"
                  value={period}
                  options={periods}
                  onValueChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div style={field}>
            <span className="ui-label">参加者</span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--space-4)",
              }}
            >
              <Guest name="佐藤" chosen={chosen} onChange={setChosen} />
              <Guest name="鈴木" chosen={chosen} onChange={setChosen} />
              <Guest name="高橋" chosen={chosen} onChange={setChosen} />
              <Guest name="田中" chosen={chosen} onChange={setChosen} />
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            リセット
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            適用する
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,zh:`import { ListFilter } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Menu, MenuRadioOptions, MenuContent, MenuTrigger } from "./ui/menu";

function Guest({
  name,
  chosen,
  onChange,
}: {
  readonly name: string;
  readonly chosen: readonly string[];
  readonly onChange: (chosen: readonly string[]) => void;
}) {
  const pressed = chosen.includes(name);
  return (
    <Button
      tone={pressed ? "primary" : "secondary"}
      size="small"
      aria-pressed={pressed}
      onClick={() =>
        onChange(
          pressed ? chosen.filter((each) => each !== name) : [...chosen, name],
        )
      }
    >
      {name}
    </Button>
  );
}

export function Filtering() {
  const periods = [
    { value: "week", label: "最近一周" },
    { value: "month", label: "最近一个月" },
    { value: "all", label: "全部时间" },
  ];
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState("month");
  const [chosen, setChosen] = useState<readonly string[]>(["林晓雯"]);
  const field = {
    display: "grid",
    justifyItems: "start",
    gap: "var(--space-4)",
  } as const;
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={ListFilter} />} />
        }
      >
        侧边筛选
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>侧边筛选</DrawerTitle>
          <DrawerDescription>
            按时间范围和参会人筛选列表中的会议。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ display: "grid", gap: "var(--space-10)" }}>
          <div style={field}>
            <span className="ui-label">时间范围</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuRadioOptions
                  label="时间范围"
                  value={period}
                  options={periods}
                  onValueChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div style={field}>
            <span className="ui-label">参会人</span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--space-4)",
              }}
            >
              <Guest name="林晓雯" chosen={chosen} onChange={setChosen} />
              <Guest name="陈宇" chosen={chosen} onChange={setChosen} />
              <Guest name="赵一帆" chosen={chosen} onChange={setChosen} />
              <Guest name="王思远" chosen={chosen} onChange={setChosen} />
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            重置
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            应用
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,en:`import { ListFilter } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Menu, MenuRadioOptions, MenuContent, MenuTrigger } from "./ui/menu";

function Guest({
  name,
  chosen,
  onChange,
}: {
  readonly name: string;
  readonly chosen: readonly string[];
  readonly onChange: (chosen: readonly string[]) => void;
}) {
  const pressed = chosen.includes(name);
  return (
    <Button
      tone={pressed ? "primary" : "secondary"}
      size="small"
      aria-pressed={pressed}
      onClick={() =>
        onChange(
          pressed ? chosen.filter((each) => each !== name) : [...chosen, name],
        )
      }
    >
      {name}
    </Button>
  );
}

export function Filtering() {
  const periods = [
    { value: "week", label: "Past week" },
    { value: "month", label: "Past month" },
    { value: "all", label: "All time" },
  ];
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState("month");
  const [chosen, setChosen] = useState<readonly string[]>(["Maya"]);
  const field = {
    display: "grid",
    justifyItems: "start",
    gap: "var(--space-4)",
  } as const;
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={ListFilter} />} />
        }
      >
        Filter
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filter</DrawerTitle>
          <DrawerDescription>
            Filter meetings by date range and attendee.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ display: "grid", gap: "var(--space-10)" }}>
          <div style={field}>
            <span className="ui-label">Period</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuRadioOptions
                  label="Period"
                  value={period}
                  options={periods}
                  onValueChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div style={field}>
            <span className="ui-label">Attendees</span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--space-4)",
              }}
            >
              <Guest name="Maya" chosen={chosen} onChange={setChosen} />
              <Guest name="Owen" chosen={chosen} onChange={setChosen} />
              <Guest name="Ines" chosen={chosen} onChange={setChosen} />
              <Guest name="Theo" chosen={chosen} onChange={setChosen} />
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            Reset
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            Apply
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,key:`drawer.code.filtering`},needs:{parts:[`menu`],packages:[]},title:e.filtering,note:e.sceneNote,of:R}),(0,k.jsx)(w,{id:`sharing`,code:{ja:`import { Link, Share2 } from "lucide-react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";

export function Sharing() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger
        render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
      >
        共有
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>議事録を共有</DrawerTitle>
          <DrawerDescription>
            リンクを知っている参加者だけが閲覧できます。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>キャンセル</DrawerClose>
          <Button tone="primary" leading={<Icon icon={Link} />}>
            リンクをコピー
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,zh:`import { Link, Share2 } from "lucide-react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";

export function Sharing() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger
        render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
      >
        分享
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>分享会议纪要</DrawerTitle>
          <DrawerDescription>只有拿到链接的参会人才能查看。</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>取消</DrawerClose>
          <Button tone="primary" leading={<Icon icon={Link} />}>
            复制链接
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,en:`import { Link, Share2 } from "lucide-react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";

export function Sharing() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger
        render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
      >
        Share
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Share meeting notes</DrawerTitle>
          <DrawerDescription>
            Only attendees with the link can view these notes.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>Cancel</DrawerClose>
          <Button tone="primary" leading={<Icon icon={Link} />}>
            Copy link
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,key:`drawer.code.sharing`},needs:{parts:[],packages:[]},title:e.sharing,of:z})]})}export{B as default,A as meta,j as texts};