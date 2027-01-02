import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Ji as n,Ld as r,Od as i,Yi as a,_t as o,b as s,bd as c,bt as l,gt as u,ht as d,jl as f,ju as p,kd as m,mt as h,pt as g,vt as _,x as v,xd as y,y as b,yt as x}from"./index-glnm_Mig.js";import{t as S}from"./lock-DfpIN3KW.js";import{t as C}from"./users-round-BCOBR7Oq.js";var w=e(r(),1),T=p(),E={title:{ja:`セレクト`,zh:`选择器`,en:`Select`},group:`choices`},D=a({ja:{basic:`基本`,placeholder:`プレースホルダー`,invalid:`エラー`,disabled:`無効`,tag:`バッジ付き`,sizes:`サイズ`,views:{week:`週ごと`,month:`月ごと`,quarter:`四半期ごと`,year:`年ごと`},period:`表示期間`,choosePeriod:`期間を選択`,iconText:`アイコンと説明`,mine:`自分だけ`,mineNote:`ほかの人には表示されません`,team:`チームの全員`,teamNote:`チームに参加した人が編集できます`,link:`リンクを知っている人`,linkNote:`ログインしなくても閲覧できます`,scope:`公開範囲`,long:`長い選択肢`,minutes:`議事録`,plan:`企画書`,report:`週次の報告`,longReport:`社外との打ち合わせ後に決定事項とタスクを社内へ共有する報告書テンプレート`,template:`テンプレート`,usual:`デフォルト`,groups:`グループ分け`,zone:`タイムゾーン`,asia:`アジア`,europe:`ヨーロッパ`,america:`北アメリカ`,tokyo:`東京、大阪、札幌`,seoul:`ソウル`,shanghai:`北京、上海、香港`,singapore:`シンガポール、クアラルンプール`,london:`ロンドン、ダブリン`,paris:`パリ、ベルリン、マドリード`,newyork:`ニューヨーク、トロント`,losangeles:`ロサンゼルス、バンクーバー`,many:`選択肢が多い場合`,startTime:`開始時刻`,oclock:`時`,scene:`複数選択`,sceneNote:`multiple を指定すると複数選べるようになり、選択してもメニューは閉じません。`,filter:`種類で絞り込む`,all:`すべての種類`,comma:`、`,document:`文書`,event:`予定`,note:`ノート`,noOptions:`選択肢なし`,place:`場所`,choosePlace:`場所を選択`,noPlace:`利用できる場所がありません`,north:`北館 3階 会議室`,south:`南館 1階 応接室`,online:`オンライン`,light:`ライト`,standard:`スタンダード`,enterprise:`エンタープライズ`,p3:`3名`,p20:`20名`,p100:`100名`,unlimited:`無制限`,perMonth:`1か月あたり`,price:`料金`,storage:`容量`,people:`人数`,nextBill:`次回の請求`,prices:{light:`¥980`,standard:`¥2,400`,team:`¥7,800`,enterprise:`¥24,000`},compare:`プランの比較`,compareNote:`各選択肢の料金や人数が列で揃って並ぶため、開いたまま数値を比較できます。`,teamPlan:`チーム`,contract:`契約プラン`,basicNote:`単純な一覧は options に配列で渡し、グループ化・複数選択・カスタム行では SelectItem を並べます。`},zh:{basic:`基本用法`,placeholder:`占位提示`,invalid:`校验未通过`,disabled:`禁用`,tag:`带徽标`,sizes:`尺寸`,views:{week:`按周`,month:`按月`,quarter:`按季度`,year:`按年`},period:`查看周期`,choosePeriod:`选择周期`,iconText:`带图标和说明`,mine:`仅自己`,mineNote:`其他人看不到`,team:`团队所有人`,teamNote:`团队成员可编辑`,link:`获得链接的人`,linkNote:`无需登录即可查看`,scope:`可见范围`,long:`长选项`,minutes:`会议纪要`,plan:`策划案`,report:`周报`,longReport:`和客户开完会后发在公司内部的详细报告，整理会上定下的事和后续待办`,template:`模板`,usual:`默认`,groups:`分组`,zone:`时区`,asia:`亚洲`,europe:`欧洲`,america:`北美洲`,tokyo:`东京、大阪、札幌`,seoul:`首尔`,shanghai:`北京、上海、香港`,singapore:`新加坡、吉隆坡`,london:`伦敦、都柏林`,paris:`巴黎、柏林、马德里`,newyork:`纽约、多伦多`,losangeles:`洛杉矶、温哥华`,many:`大量选项`,startTime:`开始时间`,oclock:`:00`,scene:`多选筛选`,sceneNote:`多选时点选后菜单不会收起，可以连续勾选。`,filter:`按类型筛选`,all:`全部类型`,comma:`、`,document:`文档`,event:`日程`,note:`笔记`,noOptions:`无可用选项`,place:`地点`,choosePlace:`选择地点`,noPlace:`暂无可用地点`,north:`北区 3 楼会议室`,south:`南区 1 楼接待室`,online:`线上`,light:`轻量版`,standard:`标准版`,enterprise:`企业版`,p3:`3 人`,p20:`20 人`,p100:`100 人`,unlimited:`不限`,perMonth:`每月`,price:`价格`,storage:`容量`,people:`人数`,nextBill:`下次账单`,prices:{light:`¥980`,standard:`¥2,400`,team:`¥7,800`,enterprise:`¥24,000`},compare:`套餐对比`,compareNote:`选项内的多列数据会自动对齐，方便对比。`,teamPlan:`团队版`,contract:`套餐`,basicNote:`简单列表可向 options 传数组；分组、多选或自定义行请写 SelectItem。`},en:{basic:`Basic`,placeholder:`Placeholder`,invalid:`Invalid`,disabled:`Disabled`,tag:`With badge`,sizes:`Sizes`,views:{week:`Weekly`,month:`Monthly`,quarter:`Quarterly`,year:`Yearly`},period:`Timeframe`,choosePeriod:`Select timeframe`,iconText:`Icon and description`,mine:`Only me`,mineNote:`Visible only to you`,team:`Team members`,teamNote:`All team members can edit`,link:`Anyone with the link`,linkNote:`Anyone can view without signing in`,scope:`Visibility`,long:`Long options`,minutes:`Meeting notes`,plan:`Proposal`,report:`Weekly report`,longReport:`Customer QBR follow-up: executive summary, key decisions, and action items`,template:`Template`,usual:`Default`,groups:`Groups`,zone:`Time zone`,asia:`Asia`,europe:`Europe`,america:`North America`,tokyo:`Tokyo, Osaka, Sapporo`,seoul:`Seoul`,shanghai:`Beijing, Shanghai, Hong Kong`,singapore:`Singapore, Kuala Lumpur`,london:`London, Dublin`,paris:`Paris, Berlin, Madrid`,newyork:`New York, Toronto`,losangeles:`Los Angeles, Vancouver`,many:`Scrollable list`,startTime:`Start time`,oclock:`:00`,scene:`Multi-select filter`,sceneNote:`In multi-select mode, the menu stays open while you pick options.`,filter:`Filter by type`,all:`All types`,comma:`, `,document:`Documents`,event:`Events`,note:`Notes`,noOptions:`Empty state`,place:`Location`,choosePlace:`Select location`,noPlace:`No locations available`,north:`North wing, floor 3`,south:`South wing, floor 1`,online:`Online`,light:`Starter`,standard:`Standard`,enterprise:`Enterprise`,p3:`3`,p20:`20`,p100:`100`,unlimited:`Unlimited`,perMonth:`Per month`,price:`Price`,storage:`Storage`,people:`Seats`,nextBill:`Next bill`,prices:{light:`¥980`,standard:`¥2,400`,team:`¥7,800`,enterprise:`¥24,000`},compare:`Plan comparison`,compareNote:`Pass column values in the options array to line up metrics like seats, storage, and price.`,teamPlan:`Team`,contract:`Plan`,basicNote:`Pass a plain list to options. For groups, multi-select, or custom rows, render SelectItem children instead.`}},`select.texts`);function O(){let e=n(D),t=[{value:`north`,label:e.north},{value:`south`,label:e.south},{value:`online`,label:e.online}],[r,i]=(0,w.useState)(`north`);return(0,T.jsx)(`div`,{style:{display:`grid`,width:220},children:(0,T.jsx)(g,{label:e.place,value:r,onValueChange:i,options:t})})}function k(){let e=n(D),t=[{value:`north`,label:e.north},{value:`south`,label:e.south},{value:`online`,label:e.online}],[r,i]=(0,w.useState)();return(0,T.jsx)(`div`,{style:{display:`grid`,width:220},children:(0,T.jsx)(g,{label:e.place,placeholder:e.choosePlace,value:r,onValueChange:i,options:t})})}function A(){let e=n(D);return(0,T.jsx)(`div`,{style:{display:`grid`,width:240},children:(0,T.jsx)(g,{label:e.place,placeholder:e.noPlace,value:void 0,options:[],onValueChange:()=>void 0})})}function j(){let e=n(D),t=[{value:`north`,label:e.north},{value:`south`,label:e.south},{value:`online`,label:e.online}];return(0,T.jsx)(`div`,{style:{display:`grid`,width:220},children:(0,T.jsx)(g,{label:e.place,disabled:!0,value:`north`,onValueChange:()=>void 0,options:t})})}function M(){let e=n(D),t=[{value:`north`,label:e.north},{value:`south`,label:e.south},{value:`online`,label:e.online}],[r,i]=(0,w.useState)(`north`);return(0,T.jsxs)(v,{by:`size`,wide:!0,children:[(0,T.jsx)(g,{size:`large`,label:e.place,value:r,options:t,onValueChange:i}),(0,T.jsx)(g,{size:`regular`,label:e.place,value:r,options:t,onValueChange:i}),(0,T.jsx)(g,{size:`small`,label:e.place,value:r,options:t,onValueChange:i}),(0,T.jsx)(g,{size:`compact`,label:e.place,value:r,options:t,onValueChange:i})]})}function N(){let e=n(D);return(0,T.jsxs)(g,{items:{week:e.views.week,month:e.views.month},children:[(0,T.jsx)(x,{"aria-label":e.period,"data-invalid":``,style:{width:180},children:(0,T.jsx)(l,{placeholder:e.choosePeriod})}),(0,T.jsxs)(h,{children:[(0,T.jsx)(o,{value:`week`,children:e.views.week}),(0,T.jsx)(o,{value:`month`,children:e.views.month})]})]})}function P(){let e=n(D);return(0,T.jsxs)(g,{items:{private:e.mine,team:e.team,public:e.link},defaultValue:`team`,children:[(0,T.jsx)(x,{"aria-label":e.scope,style:{width:280},children:(0,T.jsx)(l,{})}),(0,T.jsxs)(h,{children:[(0,T.jsx)(o,{value:`private`,icon:S,description:e.mineNote,children:e.mine}),(0,T.jsx)(o,{value:`team`,icon:C,description:e.teamNote,children:e.team}),(0,T.jsx)(o,{value:`public`,icon:c,description:e.linkNote,disabled:!0,children:e.link})]})]})}function F(){let e=n(D);return(0,T.jsxs)(g,{items:{minutes:e.minutes,plan:e.plan,report:e.report},defaultValue:`minutes`,children:[(0,T.jsx)(x,{"aria-label":e.template,style:{width:280},children:(0,T.jsx)(l,{})}),(0,T.jsxs)(h,{children:[(0,T.jsx)(o,{value:`minutes`,tag:(0,T.jsx)(t,{children:e.usual}),children:e.minutes}),(0,T.jsx)(o,{value:`plan`,children:e.plan}),(0,T.jsx)(o,{value:`report`,children:e.report})]})]})}function I(){let e=n(D);return(0,T.jsxs)(g,{items:{report:e.report,long:e.longReport},defaultValue:`long`,children:[(0,T.jsx)(x,{"aria-label":e.template,style:{width:280},children:(0,T.jsx)(l,{})}),(0,T.jsxs)(h,{children:[(0,T.jsx)(o,{value:`report`,children:e.report}),(0,T.jsx)(o,{value:`long`,children:e.longReport})]})]})}function L(){let e=n(D);return(0,T.jsxs)(g,{items:{tokyo:e.tokyo,seoul:e.seoul,shanghai:e.shanghai,singapore:e.singapore,london:e.london,paris:e.paris,newyork:e.newyork,losangeles:e.losangeles},defaultValue:`tokyo`,children:[(0,T.jsx)(x,{"aria-label":e.zone,style:{width:280},children:(0,T.jsx)(l,{})}),(0,T.jsxs)(h,{children:[(0,T.jsxs)(d,{children:[(0,T.jsx)(u,{children:e.asia}),(0,T.jsx)(o,{value:`tokyo`,children:e.tokyo}),(0,T.jsx)(o,{value:`seoul`,children:e.seoul}),(0,T.jsx)(o,{value:`shanghai`,children:e.shanghai}),(0,T.jsx)(o,{value:`singapore`,children:e.singapore})]}),(0,T.jsx)(_,{}),(0,T.jsxs)(d,{children:[(0,T.jsx)(u,{children:e.europe}),(0,T.jsx)(o,{value:`london`,children:e.london}),(0,T.jsx)(o,{value:`paris`,children:e.paris})]}),(0,T.jsx)(_,{}),(0,T.jsxs)(d,{children:[(0,T.jsx)(u,{children:e.america}),(0,T.jsx)(o,{value:`newyork`,children:e.newyork}),(0,T.jsx)(o,{value:`losangeles`,children:e.losangeles})]})]})]})}function R(){let e=n(D),t=Object.fromEntries(Array.from({length:24},(t,n)=>[`h${n}`,n+e.oclock]));return(0,T.jsxs)(g,{items:t,defaultValue:`h9`,children:[(0,T.jsx)(x,{"aria-label":e.startTime,style:{width:180},children:(0,T.jsx)(l,{})}),(0,T.jsx)(h,{style:{"--option-popup-height":`260px`},children:Object.entries(t).map(([e,t])=>(0,T.jsx)(o,{value:e,children:t},e))})]})}function z(){let e=n(D),t=[{value:`light`,label:e.light,cells:[e.prices.light,`10 GB`,e.p3]},{value:`standard`,label:e.standard,tag:e.usual,cells:[e.prices.standard,`100 GB`,e.p20]},{value:`team`,label:e.teamPlan,cells:[e.prices.team,`500 GB`,e.p100]},{value:`enterprise`,label:e.enterprise,cells:[e.prices.enterprise,`2 TB`,e.unlimited]}],[r,i]=(0,w.useState)(`standard`),a=t.find(({value:e})=>e===r);return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--space-8)`},children:[(0,T.jsxs)(`div`,{style:{display:`grid`},children:[(0,T.jsx)(`strong`,{children:e.contract}),(0,T.jsxs)(`span`,{style:{color:`var(--color-text-2)`,fontSize:`var(--text-note)`},children:[e.nextBill,` `,a?.cells[0]]})]}),(0,T.jsx)(`div`,{style:{display:`grid`,width:220},children:(0,T.jsx)(g,{label:e.contract,align:`end`,value:r,options:t,columns:{unit:e.perMonth,names:[e.price,e.storage,e.people]},onValueChange:i})})]})}function B(){let e=n(D),t={document:e.document,event:e.event,note:e.note};return(0,T.jsxs)(g,{multiple:!0,defaultValue:[`document`,`event`],items:t,children:[(0,T.jsx)(x,{"aria-label":e.filter,leading:(0,T.jsx)(f,{icon:y}),style:{width:280},children:(0,T.jsx)(l,{children:n=>n.length===0?e.all:n.map(e=>t[e]).join(e.comma)})}),(0,T.jsxs)(h,{children:[(0,T.jsx)(o,{value:`document`,icon:y,children:e.document}),(0,T.jsx)(o,{value:`event`,icon:i,children:e.event}),(0,T.jsx)(o,{value:`note`,icon:m,children:e.note})]})]})}function V(){let e=n(D);return(0,T.jsxs)(s,{children:[(0,T.jsx)(b,{id:`basic`,code:{ja:`import { useState } from "react";
import { Select } from "./ui/select";

export function Basic() {
  const rooms = [
    { value: "north", label: "北館 3階 会議室" },
    { value: "south", label: "南館 1階 応接室" },
    { value: "online", label: "オンライン" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="場所"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Select } from "./ui/select";

export function Basic() {
  const rooms = [
    { value: "north", label: "北区 3 楼会议室" },
    { value: "south", label: "南区 1 楼接待室" },
    { value: "online", label: "线上" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="地点"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Select } from "./ui/select";

export function Basic() {
  const rooms = [
    { value: "north", label: "North wing, floor 3" },
    { value: "south", label: "South wing, floor 1" },
    { value: "online", label: "Online" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="Location"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,key:`select.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:O}),(0,T.jsx)(b,{id:`placeholder`,code:{ja:`import { useState } from "react";
import { Select } from "./ui/select";

export function Placeholder() {
  const rooms = [
    { value: "north", label: "北館 3階 会議室" },
    { value: "south", label: "南館 1階 応接室" },
    { value: "online", label: "オンライン" },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="場所"
        placeholder="場所を選択"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Select } from "./ui/select";

export function Placeholder() {
  const rooms = [
    { value: "north", label: "北区 3 楼会议室" },
    { value: "south", label: "南区 1 楼接待室" },
    { value: "online", label: "线上" },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="地点"
        placeholder="选择地点"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Select } from "./ui/select";

export function Placeholder() {
  const rooms = [
    { value: "north", label: "North wing, floor 3" },
    { value: "south", label: "South wing, floor 1" },
    { value: "online", label: "Online" },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="Location"
        placeholder="Select location"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,key:`select.code.placeholder`},needs:{parts:[],packages:[]},title:e.placeholder,of:k}),(0,T.jsx)(b,{id:`no-options`,code:{ja:`import { Select } from "./ui/select";

export function NoOptions() {
  return (
    <div style={{ display: "grid", width: 240 }}>
      <Select
        label="場所"
        placeholder="利用できる場所がありません"
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}`,zh:`import { Select } from "./ui/select";

export function NoOptions() {
  return (
    <div style={{ display: "grid", width: 240 }}>
      <Select
        label="地点"
        placeholder="暂无可用地点"
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}`,en:`import { Select } from "./ui/select";

export function NoOptions() {
  return (
    <div style={{ display: "grid", width: 240 }}>
      <Select
        label="Location"
        placeholder="No locations available"
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}`,key:`select.code.no-options`},needs:{parts:[],packages:[]},title:e.noOptions,of:A}),(0,T.jsx)(b,{id:`sizes`,code:{ja:`import { useState } from "react";
import { Select } from "./ui/select";

export function Sizes() {
  const rooms = [
    { value: "north", label: "北館 3階 会議室" },
    { value: "south", label: "南館 1階 応接室" },
    { value: "online", label: "オンライン" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Select
        size="large"
        label="場所"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="regular"
        label="場所"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="small"
        label="場所"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="compact"
        label="場所"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Select } from "./ui/select";

export function Sizes() {
  const rooms = [
    { value: "north", label: "北区 3 楼会议室" },
    { value: "south", label: "南区 1 楼接待室" },
    { value: "online", label: "线上" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Select
        size="large"
        label="地点"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="regular"
        label="地点"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="small"
        label="地点"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="compact"
        label="地点"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Select } from "./ui/select";

export function Sizes() {
  const rooms = [
    { value: "north", label: "North wing, floor 3" },
    { value: "south", label: "South wing, floor 1" },
    { value: "online", label: "Online" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Select
        size="large"
        label="Location"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="regular"
        label="Location"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="small"
        label="Location"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="compact"
        label="Location"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </div>
  );
}`,key:`select.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:M}),(0,T.jsx)(b,{id:`invalid`,code:{ja:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Invalid() {
  return (
    <Select items={{ week: "週ごと", month: "月ごと" }}>
      <SelectTrigger
        aria-label="表示期間"
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder="期間を選択" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">週ごと</SelectItem>
        <SelectItem value="month">月ごと</SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Invalid() {
  return (
    <Select items={{ week: "按周", month: "按月" }}>
      <SelectTrigger
        aria-label="查看周期"
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder="选择周期" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">按周</SelectItem>
        <SelectItem value="month">按月</SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Invalid() {
  return (
    <Select items={{ week: "Weekly", month: "Monthly" }}>
      <SelectTrigger
        aria-label="Timeframe"
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder="Select timeframe" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">Weekly</SelectItem>
        <SelectItem value="month">Monthly</SelectItem>
      </SelectContent>
    </Select>
  );
}`,key:`select.code.invalid`},needs:{parts:[],packages:[]},title:e.invalid,of:N}),(0,T.jsx)(b,{id:`disabled`,code:{ja:`import { Select } from "./ui/select";

export function Disabled() {
  const rooms = [
    { value: "north", label: "北館 3階 会議室" },
    { value: "south", label: "南館 1階 応接室" },
    { value: "online", label: "オンライン" },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="場所"
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}`,zh:`import { Select } from "./ui/select";

export function Disabled() {
  const rooms = [
    { value: "north", label: "北区 3 楼会议室" },
    { value: "south", label: "南区 1 楼接待室" },
    { value: "online", label: "线上" },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="地点"
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}`,en:`import { Select } from "./ui/select";

export function Disabled() {
  const rooms = [
    { value: "north", label: "North wing, floor 3" },
    { value: "south", label: "South wing, floor 1" },
    { value: "online", label: "Online" },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="Location"
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}`,key:`select.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:j}),(0,T.jsx)(b,{id:`descriptions`,code:{ja:`import { Globe, Lock, UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Descriptions() {
  return (
    <Select
      items={{
        private: "自分だけ",
        team: "チームの全員",
        public: "リンクを知っている人",
      }}
      defaultValue="team"
    >
      <SelectTrigger aria-label="公開範囲" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem
          value="private"
          icon={Lock}
          description="ほかの人には表示されません"
        >
          自分だけ
        </SelectItem>
        <SelectItem
          value="team"
          icon={UsersRound}
          description="チームに参加した人が編集できます"
        >
          チームの全員
        </SelectItem>
        <SelectItem
          value="public"
          icon={Globe}
          description="ログインしなくても閲覧できます"
          disabled
        >
          リンクを知っている人
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import { Globe, Lock, UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Descriptions() {
  return (
    <Select
      items={{ private: "仅自己", team: "团队所有人", public: "获得链接的人" }}
      defaultValue="team"
    >
      <SelectTrigger aria-label="可见范围" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="private" icon={Lock} description="其他人看不到">
          仅自己
        </SelectItem>
        <SelectItem value="team" icon={UsersRound} description="团队成员可编辑">
          团队所有人
        </SelectItem>
        <SelectItem
          value="public"
          icon={Globe}
          description="无需登录即可查看"
          disabled
        >
          获得链接的人
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import { Globe, Lock, UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Descriptions() {
  return (
    <Select
      items={{
        private: "Only me",
        team: "Team members",
        public: "Anyone with the link",
      }}
      defaultValue="team"
    >
      <SelectTrigger aria-label="Visibility" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem
          value="private"
          icon={Lock}
          description="Visible only to you"
        >
          Only me
        </SelectItem>
        <SelectItem
          value="team"
          icon={UsersRound}
          description="All team members can edit"
        >
          Team members
        </SelectItem>
        <SelectItem
          value="public"
          icon={Globe}
          description="Anyone can view without signing in"
          disabled
        >
          Anyone with the link
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,key:`select.code.descriptions`},needs:{parts:[],packages:[]},title:e.iconText,of:P}),(0,T.jsx)(b,{id:`with-tag`,code:{ja:`import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function WithTag() {
  return (
    <Select
      items={{ minutes: "議事録", plan: "企画書", report: "週次の報告" }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label="テンプレート" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>デフォルト</Badge>}>
          議事録
        </SelectItem>
        <SelectItem value="plan">企画書</SelectItem>
        <SelectItem value="report">週次の報告</SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function WithTag() {
  return (
    <Select
      items={{ minutes: "会议纪要", plan: "策划案", report: "周报" }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label="模板" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>默认</Badge>}>
          会议纪要
        </SelectItem>
        <SelectItem value="plan">策划案</SelectItem>
        <SelectItem value="report">周报</SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function WithTag() {
  return (
    <Select
      items={{
        minutes: "Meeting notes",
        plan: "Proposal",
        report: "Weekly report",
      }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label="Template" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>Default</Badge>}>
          Meeting notes
        </SelectItem>
        <SelectItem value="plan">Proposal</SelectItem>
        <SelectItem value="report">Weekly report</SelectItem>
      </SelectContent>
    </Select>
  );
}`,key:`select.code.with-tag`},needs:{parts:[],packages:[]},title:e.tag,of:F}),(0,T.jsx)(b,{id:`long-option`,code:{ja:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function LongOption() {
  return (
    <Select
      items={{
        report: "週次の報告",
        long: "社外との打ち合わせ後に決定事項とタスクを社内へ共有する報告書テンプレート",
      }}
      defaultValue="long"
    >
      <SelectTrigger aria-label="テンプレート" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">週次の報告</SelectItem>
        <SelectItem value="long">
          社外との打ち合わせ後に決定事項とタスクを社内へ共有する報告書テンプレート
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function LongOption() {
  return (
    <Select
      items={{
        report: "周报",
        long: "和客户开完会后发在公司内部的详细报告，整理会上定下的事和后续待办",
      }}
      defaultValue="long"
    >
      <SelectTrigger aria-label="模板" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">周报</SelectItem>
        <SelectItem value="long">
          和客户开完会后发在公司内部的详细报告，整理会上定下的事和后续待办
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function LongOption() {
  return (
    <Select
      items={{
        report: "Weekly report",
        long: "Customer QBR follow-up: executive summary, key decisions, and action items",
      }}
      defaultValue="long"
    >
      <SelectTrigger aria-label="Template" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">Weekly report</SelectItem>
        <SelectItem value="long">
          Customer QBR follow-up: executive summary, key decisions, and action
          items
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,key:`select.code.long-option`},needs:{parts:[],packages:[]},title:e.long,of:I}),(0,T.jsx)(b,{id:`groups`,code:{ja:`import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Groups() {
  return (
    <Select
      items={{
        tokyo: "東京、大阪、札幌",
        seoul: "ソウル",
        shanghai: "北京、上海、香港",
        singapore: "シンガポール、クアラルンプール",
        london: "ロンドン、ダブリン",
        paris: "パリ、ベルリン、マドリード",
        newyork: "ニューヨーク、トロント",
        losangeles: "ロサンゼルス、バンクーバー",
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label="タイムゾーン" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>アジア</SelectGroupLabel>
          <SelectItem value="tokyo">東京、大阪、札幌</SelectItem>
          <SelectItem value="seoul">ソウル</SelectItem>
          <SelectItem value="shanghai">北京、上海、香港</SelectItem>
          <SelectItem value="singapore">
            シンガポール、クアラルンプール
          </SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>ヨーロッパ</SelectGroupLabel>
          <SelectItem value="london">ロンドン、ダブリン</SelectItem>
          <SelectItem value="paris">パリ、ベルリン、マドリード</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>北アメリカ</SelectGroupLabel>
          <SelectItem value="newyork">ニューヨーク、トロント</SelectItem>
          <SelectItem value="losangeles">ロサンゼルス、バンクーバー</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}`,zh:`import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Groups() {
  return (
    <Select
      items={{
        tokyo: "东京、大阪、札幌",
        seoul: "首尔",
        shanghai: "北京、上海、香港",
        singapore: "新加坡、吉隆坡",
        london: "伦敦、都柏林",
        paris: "巴黎、柏林、马德里",
        newyork: "纽约、多伦多",
        losangeles: "洛杉矶、温哥华",
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label="时区" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>亚洲</SelectGroupLabel>
          <SelectItem value="tokyo">东京、大阪、札幌</SelectItem>
          <SelectItem value="seoul">首尔</SelectItem>
          <SelectItem value="shanghai">北京、上海、香港</SelectItem>
          <SelectItem value="singapore">新加坡、吉隆坡</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>欧洲</SelectGroupLabel>
          <SelectItem value="london">伦敦、都柏林</SelectItem>
          <SelectItem value="paris">巴黎、柏林、马德里</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>北美洲</SelectGroupLabel>
          <SelectItem value="newyork">纽约、多伦多</SelectItem>
          <SelectItem value="losangeles">洛杉矶、温哥华</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}`,en:`import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Groups() {
  return (
    <Select
      items={{
        tokyo: "Tokyo, Osaka, Sapporo",
        seoul: "Seoul",
        shanghai: "Beijing, Shanghai, Hong Kong",
        singapore: "Singapore, Kuala Lumpur",
        london: "London, Dublin",
        paris: "Paris, Berlin, Madrid",
        newyork: "New York, Toronto",
        losangeles: "Los Angeles, Vancouver",
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label="Time zone" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>Asia</SelectGroupLabel>
          <SelectItem value="tokyo">Tokyo, Osaka, Sapporo</SelectItem>
          <SelectItem value="seoul">Seoul</SelectItem>
          <SelectItem value="shanghai">Beijing, Shanghai, Hong Kong</SelectItem>
          <SelectItem value="singapore">Singapore, Kuala Lumpur</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>Europe</SelectGroupLabel>
          <SelectItem value="london">London, Dublin</SelectItem>
          <SelectItem value="paris">Paris, Berlin, Madrid</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>North America</SelectGroupLabel>
          <SelectItem value="newyork">New York, Toronto</SelectItem>
          <SelectItem value="losangeles">Los Angeles, Vancouver</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}`,key:`select.code.groups`},needs:{parts:[],packages:[]},title:e.groups,of:L}),(0,T.jsx)(b,{id:`many-options`,code:{ja:`import { type CSSProperties } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function ManyOptions() {
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, hour + "時"]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label="開始時刻" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}`,zh:`import { type CSSProperties } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function ManyOptions() {
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, hour + ":00"]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label="开始时间" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}`,en:`import { type CSSProperties } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function ManyOptions() {
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, hour + ":00"]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label="Start time" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}`,key:`select.code.many-options`},needs:{parts:[],packages:[]},title:e.many,of:R}),(0,T.jsx)(b,{id:`multiple`,code:{ja:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Multiple() {
  const kinds = { document: "文書", event: "予定", note: "ノート" };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label="種類で絞り込む"
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
            chosen.length === 0
              ? "すべての種類"
              : chosen.map((kind) => kinds[kind]).join("、")
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="document" icon={FileText}>
          文書
        </SelectItem>
        <SelectItem value="event" icon={Calendar}>
          予定
        </SelectItem>
        <SelectItem value="note" icon={BookOpen}>
          ノート
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Multiple() {
  const kinds = { document: "文档", event: "日程", note: "笔记" };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label="按类型筛选"
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
            chosen.length === 0
              ? "全部类型"
              : chosen.map((kind) => kinds[kind]).join("、")
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="document" icon={FileText}>
          文档
        </SelectItem>
        <SelectItem value="event" icon={Calendar}>
          日程
        </SelectItem>
        <SelectItem value="note" icon={BookOpen}>
          笔记
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Multiple() {
  const kinds = { document: "Documents", event: "Events", note: "Notes" };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label="Filter by type"
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
            chosen.length === 0
              ? "All types"
              : chosen.map((kind) => kinds[kind]).join(", ")
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="document" icon={FileText}>
          Documents
        </SelectItem>
        <SelectItem value="event" icon={Calendar}>
          Events
        </SelectItem>
        <SelectItem value="note" icon={BookOpen}>
          Notes
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,key:`select.code.multiple`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:B}),(0,T.jsx)(b,{id:`plans`,code:{ja:`import { useState } from "react";
import { Select } from "./ui/select";

export function Plans() {
  const plans = [
    { value: "light", label: "ライト", cells: ["¥980", "10 GB", "3名"] },
    {
      value: "standard",
      label: "スタンダード",
      tag: "デフォルト",
      cells: ["¥2,400", "100 GB", "20名"],
    },
    {
      value: "team",
      label: "チーム",
      cells: ["¥7,800", "500 GB", "100名"],
    },
    {
      value: "enterprise",
      label: "エンタープライズ",
      cells: ["¥24,000", "2 TB", "無制限"],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>契約プラン</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          次回の請求 {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <Select
          label="契約プラン"
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: "1か月あたり", names: ["料金", "容量", "人数"] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Select } from "./ui/select";

export function Plans() {
  const plans = [
    { value: "light", label: "轻量版", cells: ["¥980", "10 GB", "3 人"] },
    {
      value: "standard",
      label: "标准版",
      tag: "默认",
      cells: ["¥2,400", "100 GB", "20 人"],
    },
    {
      value: "team",
      label: "团队版",
      cells: ["¥7,800", "500 GB", "100 人"],
    },
    {
      value: "enterprise",
      label: "企业版",
      cells: ["¥24,000", "2 TB", "不限"],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>套餐</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          下次账单 {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <Select
          label="套餐"
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: "每月", names: ["价格", "容量", "人数"] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { Select } from "./ui/select";

export function Plans() {
  const plans = [
    { value: "light", label: "Starter", cells: ["¥980", "10 GB", "3"] },
    {
      value: "standard",
      label: "Standard",
      tag: "Default",
      cells: ["¥2,400", "100 GB", "20"],
    },
    {
      value: "team",
      label: "Team",
      cells: ["¥7,800", "500 GB", "100"],
    },
    {
      value: "enterprise",
      label: "Enterprise",
      cells: ["¥24,000", "2 TB", "Unlimited"],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>Plan</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          Next bill {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <Select
          label="Plan"
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: "Per month", names: ["Price", "Storage", "Seats"] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}`,key:`select.code.plans`},needs:{parts:[],packages:[]},title:e.compare,note:e.compareNote,of:z})]})}export{V as default,E as meta,D as texts};