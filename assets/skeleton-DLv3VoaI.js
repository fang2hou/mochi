import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{A as t,Br as n,F as r,Gl as i,Gr as a,H as o,Hr as s,I as c,M as l,P as u,S as d,Vr as f,Xi as p,Xo as m,Zi as h,a as g,b as _,du as v,f as y,k as b,lr as x,m as S,o as C,ot as w,qd as T,s as E,tu as D,u as O,x as k,zr as A}from"./index-eVpQbN2Q.js";var j=e(T(),1),M=v(),N={title:{ja:`スケルトン`,zh:`骨架屏`,en:`Skeleton`},group:`status`},P=h({ja:{basic:`基本`,preparing:`準備中`,ready:`確認済み`,scene:`リストの読み込み中`,sceneNote:`読み込み後の要素と同じサイズで作るため、表示が切り替わってもずれません。`,show:`内容を表示`,back:`読み込み中に戻す`,compare:`重ねて比較`,first:`新サービスの導入相談`,second:`月次レビュー`,third:`採用計画のすり合わせ`,sato:`佐藤 美咲`,takahashi:`高橋 健`,nakamura:`中村 葵`,textShape:`テキスト段落`,rowShape:`リスト行`,tableShape:`テーブル`,cardShape:`カード`,chartShape:`チャート`,shapesNote:`左がスケルトン、右が読み込み後の表示です。どちらも同じ高さに揃います。`,slow:`1.5秒かけて読み込む`,quick:`すぐに読み込む`,page:`画面全体の読み込み`,pageNote:`ContentTransition と組み合わせると、120ms以内に読み込みが終わればスケルトンを出さず、一度出したら最低300msは表示してちらつきを防ぎます。`,text:`来月の導入に向けて、見積もりを2案で提出することになりました。費用と期間の違いは表にまとめ、金曜日までに関係者へ共有します。質問は水曜日の定例で受け付けます。`,people:[[`佐藤 美咲`,`営業部`],[`高橋 健`,`開発部`],[`中村 葵`,`人事部`]],head:[`内容`,`担当`,`期限`],rows:[[`見積もりの提出`,`佐藤`,`12月4日`],[`環境の準備`,`高橋`,`12月9日`],[`説明会の案内`,`中村`,`12月11日`],[`契約書の確認`,`佐藤`,`12月15日`]],card:`導入の準備`,cardText:`4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。`,chart:[`7月`,`8月`,`9月`,`10月`,`11月`,`12月`],bar:`単体のバー`,barNote:`Skeleton は単体の灰色バーです。width、height、radius で独自レイアウトのスケルトンを組めます。`},zh:{basic:`基本用法`,preparing:`准备中`,ready:`已确认`,scene:`加载中的列表`,sceneNote:`骨架与真实内容大小一致，加载完成后页面不会跳动。`,show:`显示内容`,back:`回到加载中`,compare:`叠加对比`,first:`新服务上线沟通`,second:`月度回顾`,third:`对齐招聘计划`,sato:`林晓雯`,takahashi:`陈宇`,nakamura:`王思远`,textShape:`文字段落`,rowShape:`列表行`,tableShape:`表格`,cardShape:`卡片`,chartShape:`图表`,shapesNote:`左边是占位骨架，右边是真实内容，两边高度完全一致。`,slow:`延迟 1.5 秒`,quick:`立即完成`,page:`整块内容加载切换`,pageNote:`0.12 秒内加载完成不会显示骨架；一旦显示骨架，至少保留 0.3 秒，避免画面闪烁。`,text:`为了赶在下个月上线，我们定下先出两套报价方案。费用和工期的对比会整理成表格，周五前发给相关同事。有问题可以在周三例会上提，会后统一答复。`,people:[[`林晓雯`,`销售部`],[`陈宇`,`研发部`],[`王思远`,`人事部`]],head:[`内容`,`负责人`,`截止时间`],rows:[[`提交报价`,`林晓雯`,`12 月 4 日`],[`准备环境`,`陈宇`,`12 月 9 日`],[`说明会通知`,`王思远`,`12 月 11 日`],[`核对合同`,`林晓雯`,`12 月 15 日`]],card:`上线准备`,cardText:`4 项里已完成 2 项，剩下的由各负责人在本周内确认，下周例会同步进展。`,chart:[`7 月`,`8 月`,`9 月`,`10 月`,`11 月`,`12 月`],bar:`单条组合`,barNote:`Skeleton 是灰条，可设 width、height、radius 拼出自定义骨架屏。`},en:{basic:`Basic`,preparing:`Upcoming`,ready:`Confirmed`,scene:`Loading list`,sceneNote:`Size skeleton bars to match incoming rows and controls so content loads without shifting.`,show:`Show content`,back:`Back to loading`,compare:`Show overlay`,first:`V2 launch kickoff`,second:`Monthly review`,third:`Q3 headcount sync`,sato:`Maya Reed`,takahashi:`Owen Clarke`,nakamura:`Ines Duarte`,textShape:`Text`,rowShape:`List rows`,tableShape:`Table`,cardShape:`Card`,chartShape:`Chart`,shapesNote:`Each placeholder matches the height of the loaded text beside it so content swaps in without shifting.`,slow:`Slow (1.5 s)`,quick:`Instant`,page:`Loading transition`,pageNote:`To prevent a brief flash, placeholders stay hidden if content loads within 0.12 s and remain visible for at least 0.3 s once shown.`,text:`We agreed to send two quotes ahead of next month’s launch. A table will show how they differ in cost and time, and everyone involved gets it by Friday.`,people:[[`Maya Reed`,`Sales`],[`Owen Clarke`,`Engineering`],[`Ines Duarte`,`People`]],head:[`Task`,`Owner`,`Due`],rows:[[`Send the quotes`,`Maya`,`Dec 4`],[`Set up the servers`,`Owen`,`Dec 9`],[`Send briefing invites`,`Ines`,`Dec 11`],[`Check the contract`,`Maya`,`Dec 15`]],card:`In progress`,cardText:`Two of four tasks are done. Owners will review the rest this week and report on Tuesday.`,chart:[`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],bar:`Single bars`,barNote:`Skeleton renders a plain gray bar. Set width, height, and radius to build a placeholder for a custom layout.`}},`skeleton.texts`),F={display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, 280px), 1fr))`,alignItems:`start`,gap:`var(--space-16)`,width:`100%`},I={margin:0,color:`var(--color-text)`,fontSize:`var(--text-body)`,lineHeight:`var(--leading-body)`};function L(){return(0,M.jsx)(g,{style:{width:360},children:(0,M.jsx)(C,{shape:`row`})})}function R(){let e=p(P);return(0,M.jsxs)(`div`,{style:F,children:[(0,M.jsx)(C,{shape:`text`}),(0,M.jsx)(`p`,{style:I,children:e.text})]})}function z({name:e,team:t,face:n}){return(0,M.jsx)(O,{children:(0,M.jsxs)(y,{render:(0,M.jsx)(`div`,{}),children:[(0,M.jsx)(w,{name:e,face:n,"aria-hidden":!0}),(0,M.jsx)(S,{title:e,description:t})]})})}function B(){let e=p(P);return(0,M.jsxs)(`div`,{style:F,children:[(0,M.jsx)(C,{shape:`row`}),(0,M.jsxs)(E,{children:[(0,M.jsx)(z,{name:e.people[0][0],team:e.people[0][1],face:`strawberry`}),(0,M.jsx)(z,{name:e.people[1][0],team:e.people[1][1],face:`matcha`}),(0,M.jsx)(z,{name:e.people[2][0],team:e.people[2][1],face:`chestnut`})]})]})}function V({task:e,owner:t,due:n}){return(0,M.jsxs)(c,{children:[(0,M.jsx)(l,{children:e}),(0,M.jsx)(l,{children:t}),(0,M.jsx)(l,{children:n})]})}function H(){let e=p(P);return(0,M.jsxs)(`div`,{style:F,children:[(0,M.jsx)(C,{shape:`table`}),(0,M.jsxs)(b,{fixed:!0,children:[(0,M.jsx)(r,{children:(0,M.jsxs)(c,{children:[(0,M.jsx)(u,{children:e.head[0]}),(0,M.jsx)(u,{children:e.head[1]}),(0,M.jsx)(u,{children:e.head[2]})]})}),(0,M.jsxs)(t,{children:[(0,M.jsx)(V,{task:e.rows[0][0],owner:e.rows[0][1],due:e.rows[0][2]}),(0,M.jsx)(V,{task:e.rows[1][0],owner:e.rows[1][1],due:e.rows[1][2]}),(0,M.jsx)(V,{task:e.rows[2][0],owner:e.rows[2][1],due:e.rows[2][2]}),(0,M.jsx)(V,{task:e.rows[3][0],owner:e.rows[3][1],due:e.rows[3][2]})]})]})]})}function U(){let e=p(P);return(0,M.jsxs)(`div`,{style:F,children:[(0,M.jsx)(C,{shape:`card`}),(0,M.jsxs)(n,{outlined:!0,children:[(0,M.jsx)(s,{children:(0,M.jsx)(a,{children:e.card})}),(0,M.jsx)(f,{style:I,children:e.cardText})]})]})}function W({name:e,height:t}){return(0,M.jsxs)(`li`,{style:{display:`flex`,flexDirection:`column`,justifyContent:`flex-end`,gap:`var(--space-2)`},children:[(0,M.jsx)(`i`,{style:{height:t,borderRadius:`var(--radius-button-tiny)`,cornerShape:`squircle`,background:`var(--color-border-strong)`}}),e]})}function G(){let e=p(P);return(0,M.jsxs)(`div`,{style:F,children:[(0,M.jsx)(C,{shape:`chart`}),(0,M.jsxs)(`ol`,{style:{display:`grid`,gridAutoFlow:`column`,gridAutoColumns:`minmax(0, 1fr)`,gap:`var(--space-4)`,height:132,margin:0,padding:0,color:`var(--color-text-2)`,fontSize:`var(--text-label)`,lineHeight:`var(--leading-label)`,textAlign:`center`,listStyle:`none`},children:[(0,M.jsx)(W,{name:e.chart[0],height:52}),(0,M.jsx)(W,{name:e.chart[1],height:61}),(0,M.jsx)(W,{name:e.chart[2],height:58}),(0,M.jsx)(W,{name:e.chart[3],height:74}),(0,M.jsx)(W,{name:e.chart[4],height:80}),(0,M.jsx)(W,{name:e.chart[5],height:96})]})]})}function K(){return(0,M.jsxs)(d,{by:`radius`,children:[(0,M.jsx)(m,{width:180,radius:`text`}),(0,M.jsx)(m,{width:64,height:20,radius:`tag`}),(0,M.jsx)(m,{width:96,height:36,radius:`button`}),(0,M.jsx)(m,{width:36,height:36,radius:`button`}),(0,M.jsx)(m,{width:180,height:6,radius:`full`})]})}var q={display:`grid`,gridTemplateColumns:`minmax(0, 1fr) 84px 56px`,alignItems:`center`,gap:`var(--space-6)`,height:60,borderTop:`1px solid var(--color-border)`},J={gridArea:`1 / 1`,margin:0,padding:0,listStyle:`none`};function Y(){return(0,M.jsxs)(`li`,{style:q,children:[(0,M.jsxs)(`span`,{children:[(0,M.jsx)(m,{width:`min(180px, 100%)`,height:12,line:`var(--leading-body)`}),(0,M.jsx)(m,{width:56,height:10,line:`var(--leading-label)`})]}),(0,M.jsx)(m,{width:84,height:12,line:`var(--leading-body)`}),(0,M.jsx)(m,{width:56,height:20,radius:`tag`})]})}function X({title:e,owner:t,at:n,state:r,tone:i}){return(0,M.jsxs)(`li`,{style:q,children:[(0,M.jsxs)(`span`,{style:{display:`grid`},children:[(0,M.jsx)(`strong`,{children:e}),(0,M.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-label)`,lineHeight:`var(--leading-label)`},children:t})]}),(0,M.jsx)(o,{at:n}),(0,M.jsx)(`span`,{style:{display:`flex`},children:(0,M.jsx)(x,{tone:i,children:r})})]})}function Z(){let e=p(P),[t,n]=(0,j.useState)(!0),[r,a]=(0,j.useState)(!1),o=(0,M.jsxs)(`ul`,{style:J,children:[(0,M.jsx)(Y,{}),(0,M.jsx)(Y,{}),(0,M.jsx)(Y,{})]}),s=(0,M.jsxs)(`ul`,{style:J,children:[(0,M.jsx)(X,{title:e.first,owner:e.sato,at:new Date(2026,11,7).getTime(),state:e.preparing,tone:`neutral`}),(0,M.jsx)(X,{title:e.second,owner:e.takahashi,at:new Date(2026,11,8).getTime(),state:e.ready,tone:`success`}),(0,M.jsx)(X,{title:e.third,owner:e.nakamura,at:new Date(2026,11,9).getTime(),state:e.preparing,tone:`neutral`})]});return(0,M.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gap:`var(--space-6)`,width:520},children:[(0,M.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-4)`},children:[(0,M.jsx)(D,{tone:`primary`,onClick:()=>n(!t),children:(0,M.jsx)(A,{text:t?e.show:e.back,variants:[e.show,e.back],align:`center`})}),(0,M.jsx)(D,{tone:`ghost`,"aria-pressed":r,onClick:()=>a(!r),children:e.compare})]}),(0,M.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`},children:r?(0,M.jsxs)(M.Fragment,{children:[o,s]}):(0,M.jsx)(i,{value:`list`,loading:t,skeleton:o,children:s})})]})}function Q(){let e=p(P),[t,r]=(0,j.useState)();return(0,j.useEffect)(()=>{if(t===void 0)return;let e=window.setTimeout(()=>r(void 0),t);return()=>window.clearTimeout(e)},[t]),(0,M.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:`100%`},children:[(0,M.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-4)`},children:[(0,M.jsx)(D,{tone:`primary`,onClick:()=>r(1500),children:e.slow}),(0,M.jsx)(D,{tone:`ghost`,onClick:()=>r(60),children:e.quick})]}),(0,M.jsx)(i,{value:`view`,loading:t!==void 0,skeleton:(0,M.jsxs)(g,{style:F,children:[(0,M.jsx)(C,{shape:`card`}),(0,M.jsx)(C,{shape:`row`})]}),children:(0,M.jsxs)(`div`,{style:F,children:[(0,M.jsxs)(n,{outlined:!0,children:[(0,M.jsx)(s,{children:(0,M.jsx)(a,{children:e.card})}),(0,M.jsx)(f,{style:I,children:e.cardText})]}),(0,M.jsxs)(E,{children:[(0,M.jsx)(z,{name:e.people[0][0],team:e.people[0][1],face:`strawberry`}),(0,M.jsx)(z,{name:e.people[1][0],team:e.people[1][1],face:`matcha`}),(0,M.jsx)(z,{name:e.people[2][0],team:e.people[2][1],face:`chestnut`})]})]})})]})}function $(){let e=p(P);return(0,M.jsxs)(k,{children:[(0,M.jsx)(_,{id:`basic`,code:{ja:`import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

export function Basic() {
  return (
    <SkeletonGroup style={{ width: 360 }}>
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  );
}`,zh:`import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

export function Basic() {
  return (
    <SkeletonGroup style={{ width: 360 }}>
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  );
}`,en:`import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

export function Basic() {
  return (
    <SkeletonGroup style={{ width: 360 }}>
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  );
}`,key:`skeleton.code.basic`},needs:{parts:[`skeleton-shape`],packages:[]},title:e.basic,of:L}),(0,M.jsx)(_,{id:`text`,code:{ja:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

export function Text() {
  return (
    <div style={pair}>
      <SkeletonShape shape="text" />
      <p style={paragraph}>
        来月の導入に向けて、見積もりを2案で提出することになりました。費用と期間の違いは表にまとめ、金曜日までに関係者へ共有します。質問は水曜日の定例で受け付けます。
      </p>
    </div>
  );
}`,zh:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

export function Text() {
  return (
    <div style={pair}>
      <SkeletonShape shape="text" />
      <p style={paragraph}>
        为了赶在下个月上线，我们定下先出两套报价方案。费用和工期的对比会整理成表格，周五前发给相关同事。有问题可以在周三例会上提，会后统一答复。
      </p>
    </div>
  );
}`,en:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

export function Text() {
  return (
    <div style={pair}>
      <SkeletonShape shape="text" />
      <p style={paragraph}>
        We agreed to send two quotes ahead of next month’s launch. A table will
        show how they differ in cost and time, and everyone involved gets it by
        Friday.
      </p>
    </div>
  );
}`,key:`skeleton.code.text`},needs:{parts:[`skeleton-shape`],packages:[]},title:e.textShape,note:e.shapesNote,of:R}),(0,M.jsx)(_,{id:`rows`,code:{ja:`import { Avatar, type AvatarFace } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

export function Rows() {
  return (
    <div style={pair}>
      <SkeletonShape shape="row" />
      <List>
        <Person name="佐藤 美咲" team="営業部" face="strawberry" />
        <Person name="高橋 健" team="開発部" face="matcha" />
        <Person name="中村 葵" team="人事部" face="chestnut" />
      </List>
    </div>
  );
}`,zh:`import { Avatar, type AvatarFace } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

export function Rows() {
  return (
    <div style={pair}>
      <SkeletonShape shape="row" />
      <List>
        <Person name="林晓雯" team="销售部" face="strawberry" />
        <Person name="陈宇" team="研发部" face="matcha" />
        <Person name="王思远" team="人事部" face="chestnut" />
      </List>
    </div>
  );
}`,en:`import { Avatar, type AvatarFace } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

export function Rows() {
  return (
    <div style={pair}>
      <SkeletonShape shape="row" />
      <List>
        <Person name="Maya Reed" team="Sales" face="strawberry" />
        <Person name="Owen Clarke" team="Engineering" face="matcha" />
        <Person name="Ines Duarte" team="People" face="chestnut" />
      </List>
    </div>
  );
}`,key:`skeleton.code.rows`},needs:{parts:[`avatar`,`list`,`skeleton-shape`],packages:[]},title:e.rowShape,of:B}),(0,M.jsx)(_,{id:`tasks`,code:{ja:`import { SkeletonShape } from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Task({
  task,
  owner,
  due,
}: {
  readonly task: string;
  readonly owner: string;
  readonly due: string;
}) {
  return (
    <TableRow>
      <TableCell>{task}</TableCell>
      <TableCell>{owner}</TableCell>
      <TableCell>{due}</TableCell>
    </TableRow>
  );
}

export function Tasks() {
  return (
    <div style={pair}>
      <SkeletonShape shape="table" />
      <Table fixed>
        <TableHeader>
          <TableRow>
            <TableHead>内容</TableHead>
            <TableHead>担当</TableHead>
            <TableHead>期限</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task="見積もりの提出" owner="佐藤" due="12月4日" />
          <Task task="環境の準備" owner="高橋" due="12月9日" />
          <Task task="説明会の案内" owner="中村" due="12月11日" />
          <Task task="契約書の確認" owner="佐藤" due="12月15日" />
        </TableBody>
      </Table>
    </div>
  );
}`,zh:`import { SkeletonShape } from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Task({
  task,
  owner,
  due,
}: {
  readonly task: string;
  readonly owner: string;
  readonly due: string;
}) {
  return (
    <TableRow>
      <TableCell>{task}</TableCell>
      <TableCell>{owner}</TableCell>
      <TableCell>{due}</TableCell>
    </TableRow>
  );
}

export function Tasks() {
  return (
    <div style={pair}>
      <SkeletonShape shape="table" />
      <Table fixed>
        <TableHeader>
          <TableRow>
            <TableHead>内容</TableHead>
            <TableHead>负责人</TableHead>
            <TableHead>截止时间</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task="提交报价" owner="林晓雯" due="12 月 4 日" />
          <Task task="准备环境" owner="陈宇" due="12 月 9 日" />
          <Task task="说明会通知" owner="王思远" due="12 月 11 日" />
          <Task task="核对合同" owner="林晓雯" due="12 月 15 日" />
        </TableBody>
      </Table>
    </div>
  );
}`,en:`import { SkeletonShape } from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Task({
  task,
  owner,
  due,
}: {
  readonly task: string;
  readonly owner: string;
  readonly due: string;
}) {
  return (
    <TableRow>
      <TableCell>{task}</TableCell>
      <TableCell>{owner}</TableCell>
      <TableCell>{due}</TableCell>
    </TableRow>
  );
}

export function Tasks() {
  return (
    <div style={pair}>
      <SkeletonShape shape="table" />
      <Table fixed>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Due</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task="Send the quotes" owner="Maya" due="Dec 4" />
          <Task task="Set up the servers" owner="Owen" due="Dec 9" />
          <Task task="Send briefing invites" owner="Ines" due="Dec 11" />
          <Task task="Check the contract" owner="Maya" due="Dec 15" />
        </TableBody>
      </Table>
    </div>
  );
}`,key:`skeleton.code.tasks`},needs:{parts:[`skeleton-shape`,`table`],packages:[]},title:e.tableShape,of:H}),(0,M.jsx)(_,{id:`summary`,code:{ja:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

export function Summary() {
  return (
    <div style={pair}>
      <SkeletonShape shape="card" />
      <Card outlined>
        <CardHeader>
          <CardTitle>導入の準備</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>
          4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。
        </CardDescription>
      </Card>
    </div>
  );
}`,zh:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

export function Summary() {
  return (
    <div style={pair}>
      <SkeletonShape shape="card" />
      <Card outlined>
        <CardHeader>
          <CardTitle>上线准备</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>
          4 项里已完成 2 项，剩下的由各负责人在本周内确认，下周例会同步进展。
        </CardDescription>
      </Card>
    </div>
  );
}`,en:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

export function Summary() {
  return (
    <div style={pair}>
      <SkeletonShape shape="card" />
      <Card outlined>
        <CardHeader>
          <CardTitle>In progress</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>
          Two of four tasks are done. Owners will review the rest this week and
          report on Tuesday.
        </CardDescription>
      </Card>
    </div>
  );
}`,key:`skeleton.code.summary`},needs:{parts:[`card`,`skeleton-shape`],packages:[]},title:e.cardShape,of:U}),(0,M.jsx)(_,{id:`chart`,code:{ja:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Bar({
  name,
  height,
}: {
  readonly name: string;
  readonly height: number;
}) {
  return (
    <li
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: "var(--space-2)",
      }}
    >
      <i
        style={{
          height,
          borderRadius: "var(--radius-button-tiny)",
          cornerShape: "squircle",
          background: "var(--color-border-strong)",
        }}
      />
      {name}
    </li>
  );
}

export function Chart() {
  return (
    <div style={pair}>
      <SkeletonShape shape="chart" />
      <ol
        style={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "minmax(0, 1fr)",
          gap: "var(--space-4)",
          height: 132,
          margin: 0,
          padding: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-label)",
          lineHeight: "var(--leading-label)",
          textAlign: "center",
          listStyle: "none",
        }}
      >
        <Bar name="7月" height={52} />
        <Bar name="8月" height={61} />
        <Bar name="9月" height={58} />
        <Bar name="10月" height={74} />
        <Bar name="11月" height={80} />
        <Bar name="12月" height={96} />
      </ol>
    </div>
  );
}`,zh:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Bar({
  name,
  height,
}: {
  readonly name: string;
  readonly height: number;
}) {
  return (
    <li
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: "var(--space-2)",
      }}
    >
      <i
        style={{
          height,
          borderRadius: "var(--radius-button-tiny)",
          cornerShape: "squircle",
          background: "var(--color-border-strong)",
        }}
      />
      {name}
    </li>
  );
}

export function Chart() {
  return (
    <div style={pair}>
      <SkeletonShape shape="chart" />
      <ol
        style={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "minmax(0, 1fr)",
          gap: "var(--space-4)",
          height: 132,
          margin: 0,
          padding: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-label)",
          lineHeight: "var(--leading-label)",
          textAlign: "center",
          listStyle: "none",
        }}
      >
        <Bar name="7 月" height={52} />
        <Bar name="8 月" height={61} />
        <Bar name="9 月" height={58} />
        <Bar name="10 月" height={74} />
        <Bar name="11 月" height={80} />
        <Bar name="12 月" height={96} />
      </ol>
    </div>
  );
}`,en:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Bar({
  name,
  height,
}: {
  readonly name: string;
  readonly height: number;
}) {
  return (
    <li
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: "var(--space-2)",
      }}
    >
      <i
        style={{
          height,
          borderRadius: "var(--radius-button-tiny)",
          cornerShape: "squircle",
          background: "var(--color-border-strong)",
        }}
      />
      {name}
    </li>
  );
}

export function Chart() {
  return (
    <div style={pair}>
      <SkeletonShape shape="chart" />
      <ol
        style={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "minmax(0, 1fr)",
          gap: "var(--space-4)",
          height: 132,
          margin: 0,
          padding: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-label)",
          lineHeight: "var(--leading-label)",
          textAlign: "center",
          listStyle: "none",
        }}
      >
        <Bar name="Jul" height={52} />
        <Bar name="Aug" height={61} />
        <Bar name="Sep" height={58} />
        <Bar name="Oct" height={74} />
        <Bar name="Nov" height={80} />
        <Bar name="Dec" height={96} />
      </ol>
    </div>
  );
}`,key:`skeleton.code.chart`},needs:{parts:[`skeleton-shape`],packages:[]},title:e.chartShape,of:G}),(0,M.jsx)(_,{id:`shapes`,code:{ja:`import { Skeleton } from "./ui/skeleton";

export function Shapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Skeleton width={180} radius="text" />
      <Skeleton width={64} height={20} radius="tag" />
      <Skeleton width={96} height={36} radius="button" />
      <Skeleton width={36} height={36} radius="button" />
      <Skeleton width={180} height={6} radius="full" />
    </div>
  );
}`,zh:`import { Skeleton } from "./ui/skeleton";

export function Shapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Skeleton width={180} radius="text" />
      <Skeleton width={64} height={20} radius="tag" />
      <Skeleton width={96} height={36} radius="button" />
      <Skeleton width={36} height={36} radius="button" />
      <Skeleton width={180} height={6} radius="full" />
    </div>
  );
}`,en:`import { Skeleton } from "./ui/skeleton";

export function Shapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Skeleton width={180} radius="text" />
      <Skeleton width={64} height={20} radius="tag" />
      <Skeleton width={96} height={36} radius="button" />
      <Skeleton width={36} height={36} radius="button" />
      <Skeleton width={180} height={6} radius="full" />
    </div>
  );
}`,key:`skeleton.code.shapes`},needs:{parts:[],packages:[]},title:e.bar,note:e.barNote,of:K}),(0,M.jsx)(_,{id:`loading-list`,code:{ja:`import { useState } from "react";
import { Badge, type BadgeProps } from "./ui/badge";
import { Button } from "./ui/button";
import { DateLabel } from "./ui/date-label";
import { ContentTransition } from "./ui/content-transition";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

const columns = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 84px 56px",
  alignItems: "center",
  gap: "var(--space-6)",
  height: 60,
  borderTop: "1px solid var(--color-border)",
} as const;

const list = {
  gridArea: "1 / 1",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Waiting() {
  return (
    <li style={columns}>
      <span>
        <Skeleton
          width="min(180px, 100%)"
          height={12}
          line="var(--leading-body)"
        />
        <Skeleton width={56} height={10} line="var(--leading-label)" />
      </span>
      <Skeleton width={84} height={12} line="var(--leading-body)" />
      <Skeleton width={56} height={20} radius="tag" />
    </li>
  );
}

function Meeting({
  title,
  owner,
  at,
  state,
  tone,
}: {
  readonly title: string;
  readonly owner: string;
  readonly at: number;
  readonly state: string;
  readonly tone: BadgeProps["tone"];
}) {
  return (
    <li style={columns}>
      <span style={{ display: "grid" }}>
        <strong>{title}</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          {owner}
        </span>
      </span>
      <DateLabel at={at} />
      <span style={{ display: "flex" }}>
        <Badge tone={tone}>{state}</Badge>
      </span>
    </li>
  );
}

export function LoadingList() {
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  const waiting = (
    <ul style={list}>
      <Waiting />
      <Waiting />
      <Waiting />
    </ul>
  );
  const loaded = (
    <ul style={list}>
      <Meeting
        title="新サービスの導入相談"
        owner="佐藤 美咲"
        at={new Date(2026, 11, 7).getTime()}
        state="準備中"
        tone="neutral"
      />
      <Meeting
        title="月次レビュー"
        owner="高橋 健"
        at={new Date(2026, 11, 8).getTime()}
        state="確認済み"
        tone="success"
      />
      <Meeting
        title="採用計画のすり合わせ"
        owner="中村 葵"
        at={new Date(2026, 11, 9).getTime()}
        state="準備中"
        tone="neutral"
      />
    </ul>
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setLoading(!loading)}>
          <TextMorph
            text={loading ? "内容を表示" : "読み込み中に戻す"}
            variants={["内容を表示", "読み込み中に戻す"]}
            align="center"
          />
        </Button>
        <Button
          tone="ghost"
          aria-pressed={overlaid}
          onClick={() => setOverlaid(!overlaid)}
        >
          重ねて比較
        </Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
        {overlaid ? (
          <>
            {waiting}
            {loaded}
          </>
        ) : (
          <ContentTransition value="list" loading={loading} skeleton={waiting}>
            {loaded}
          </ContentTransition>
        )}
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Badge, type BadgeProps } from "./ui/badge";
import { Button } from "./ui/button";
import { DateLabel } from "./ui/date-label";
import { ContentTransition } from "./ui/content-transition";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

const columns = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 84px 56px",
  alignItems: "center",
  gap: "var(--space-6)",
  height: 60,
  borderTop: "1px solid var(--color-border)",
} as const;

const list = {
  gridArea: "1 / 1",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Waiting() {
  return (
    <li style={columns}>
      <span>
        <Skeleton
          width="min(180px, 100%)"
          height={12}
          line="var(--leading-body)"
        />
        <Skeleton width={56} height={10} line="var(--leading-label)" />
      </span>
      <Skeleton width={84} height={12} line="var(--leading-body)" />
      <Skeleton width={56} height={20} radius="tag" />
    </li>
  );
}

function Meeting({
  title,
  owner,
  at,
  state,
  tone,
}: {
  readonly title: string;
  readonly owner: string;
  readonly at: number;
  readonly state: string;
  readonly tone: BadgeProps["tone"];
}) {
  return (
    <li style={columns}>
      <span style={{ display: "grid" }}>
        <strong>{title}</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          {owner}
        </span>
      </span>
      <DateLabel at={at} />
      <span style={{ display: "flex" }}>
        <Badge tone={tone}>{state}</Badge>
      </span>
    </li>
  );
}

export function LoadingList() {
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  const waiting = (
    <ul style={list}>
      <Waiting />
      <Waiting />
      <Waiting />
    </ul>
  );
  const loaded = (
    <ul style={list}>
      <Meeting
        title="新服务上线沟通"
        owner="林晓雯"
        at={new Date(2026, 11, 7).getTime()}
        state="准备中"
        tone="neutral"
      />
      <Meeting
        title="月度回顾"
        owner="陈宇"
        at={new Date(2026, 11, 8).getTime()}
        state="已确认"
        tone="success"
      />
      <Meeting
        title="对齐招聘计划"
        owner="王思远"
        at={new Date(2026, 11, 9).getTime()}
        state="准备中"
        tone="neutral"
      />
    </ul>
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setLoading(!loading)}>
          <TextMorph
            text={loading ? "显示内容" : "回到加载中"}
            variants={["显示内容", "回到加载中"]}
            align="center"
          />
        </Button>
        <Button
          tone="ghost"
          aria-pressed={overlaid}
          onClick={() => setOverlaid(!overlaid)}
        >
          叠加对比
        </Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
        {overlaid ? (
          <>
            {waiting}
            {loaded}
          </>
        ) : (
          <ContentTransition value="list" loading={loading} skeleton={waiting}>
            {loaded}
          </ContentTransition>
        )}
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { Badge, type BadgeProps } from "./ui/badge";
import { Button } from "./ui/button";
import { DateLabel } from "./ui/date-label";
import { ContentTransition } from "./ui/content-transition";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

const columns = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 84px 56px",
  alignItems: "center",
  gap: "var(--space-6)",
  height: 60,
  borderTop: "1px solid var(--color-border)",
} as const;

const list = {
  gridArea: "1 / 1",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Waiting() {
  return (
    <li style={columns}>
      <span>
        <Skeleton
          width="min(180px, 100%)"
          height={12}
          line="var(--leading-body)"
        />
        <Skeleton width={56} height={10} line="var(--leading-label)" />
      </span>
      <Skeleton width={84} height={12} line="var(--leading-body)" />
      <Skeleton width={56} height={20} radius="tag" />
    </li>
  );
}

function Meeting({
  title,
  owner,
  at,
  state,
  tone,
}: {
  readonly title: string;
  readonly owner: string;
  readonly at: number;
  readonly state: string;
  readonly tone: BadgeProps["tone"];
}) {
  return (
    <li style={columns}>
      <span style={{ display: "grid" }}>
        <strong>{title}</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          {owner}
        </span>
      </span>
      <DateLabel at={at} />
      <span style={{ display: "flex" }}>
        <Badge tone={tone}>{state}</Badge>
      </span>
    </li>
  );
}

export function LoadingList() {
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  const waiting = (
    <ul style={list}>
      <Waiting />
      <Waiting />
      <Waiting />
    </ul>
  );
  const loaded = (
    <ul style={list}>
      <Meeting
        title="V2 launch kickoff"
        owner="Maya Reed"
        at={new Date(2026, 11, 7).getTime()}
        state="Upcoming"
        tone="neutral"
      />
      <Meeting
        title="Monthly review"
        owner="Owen Clarke"
        at={new Date(2026, 11, 8).getTime()}
        state="Confirmed"
        tone="success"
      />
      <Meeting
        title="Q3 headcount sync"
        owner="Ines Duarte"
        at={new Date(2026, 11, 9).getTime()}
        state="Upcoming"
        tone="neutral"
      />
    </ul>
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setLoading(!loading)}>
          <TextMorph
            text={loading ? "Show content" : "Back to loading"}
            variants={["Show content", "Back to loading"]}
            align="center"
          />
        </Button>
        <Button
          tone="ghost"
          aria-pressed={overlaid}
          onClick={() => setOverlaid(!overlaid)}
        >
          Show overlay
        </Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
        {overlaid ? (
          <>
            {waiting}
            {loaded}
          </>
        ) : (
          <ContentTransition value="list" loading={loading} skeleton={waiting}>
            {loaded}
          </ContentTransition>
        )}
      </div>
    </div>
  );
}`,key:`skeleton.code.loading-list`},needs:{parts:[`badge`,`button`,`date-label`,`content-transition`,`text-morph`],packages:[]},title:e.scene,note:e.sceneNote,of:Z}),(0,M.jsx)(_,{id:`one-view`,code:{ja:`import { useEffect, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

export function OneView() {
  const [wait, setWait] = useState<number>();
  useEffect(() => {
    if (wait === undefined) return undefined;
    const timer = window.setTimeout(() => setWait(undefined), wait);
    return () => window.clearTimeout(timer);
  }, [wait]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setWait(1500)}>
          1.5秒かけて読み込む
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          すぐに読み込む
        </Button>
      </div>
      <ContentTransition
        value="view"
        loading={wait !== undefined}
        skeleton={
          <SkeletonGroup style={pair}>
            <SkeletonShape shape="card" />
            <SkeletonShape shape="row" />
          </SkeletonGroup>
        }
      >
        <div style={pair}>
          <Card outlined>
            <CardHeader>
              <CardTitle>導入の準備</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>
              4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。
            </CardDescription>
          </Card>
          <List>
            <Person name="佐藤 美咲" team="営業部" face="strawberry" />
            <Person name="高橋 健" team="開発部" face="matcha" />
            <Person name="中村 葵" team="人事部" face="chestnut" />
          </List>
        </div>
      </ContentTransition>
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

export function OneView() {
  const [wait, setWait] = useState<number>();
  useEffect(() => {
    if (wait === undefined) return undefined;
    const timer = window.setTimeout(() => setWait(undefined), wait);
    return () => window.clearTimeout(timer);
  }, [wait]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setWait(1500)}>
          延迟 1.5 秒
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          立即完成
        </Button>
      </div>
      <ContentTransition
        value="view"
        loading={wait !== undefined}
        skeleton={
          <SkeletonGroup style={pair}>
            <SkeletonShape shape="card" />
            <SkeletonShape shape="row" />
          </SkeletonGroup>
        }
      >
        <div style={pair}>
          <Card outlined>
            <CardHeader>
              <CardTitle>上线准备</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>
              4 项里已完成 2
              项，剩下的由各负责人在本周内确认，下周例会同步进展。
            </CardDescription>
          </Card>
          <List>
            <Person name="林晓雯" team="销售部" face="strawberry" />
            <Person name="陈宇" team="研发部" face="matcha" />
            <Person name="王思远" team="人事部" face="chestnut" />
          </List>
        </div>
      </ContentTransition>
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

export function OneView() {
  const [wait, setWait] = useState<number>();
  useEffect(() => {
    if (wait === undefined) return undefined;
    const timer = window.setTimeout(() => setWait(undefined), wait);
    return () => window.clearTimeout(timer);
  }, [wait]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setWait(1500)}>
          Slow (1.5 s)
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          Instant
        </Button>
      </div>
      <ContentTransition
        value="view"
        loading={wait !== undefined}
        skeleton={
          <SkeletonGroup style={pair}>
            <SkeletonShape shape="card" />
            <SkeletonShape shape="row" />
          </SkeletonGroup>
        }
      >
        <div style={pair}>
          <Card outlined>
            <CardHeader>
              <CardTitle>In progress</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>
              Two of four tasks are done. Owners will review the rest this week
              and report on Tuesday.
            </CardDescription>
          </Card>
          <List>
            <Person name="Maya Reed" team="Sales" face="strawberry" />
            <Person name="Owen Clarke" team="Engineering" face="matcha" />
            <Person name="Ines Duarte" team="People" face="chestnut" />
          </List>
        </div>
      </ContentTransition>
    </div>
  );
}`,key:`skeleton.code.one-view`},needs:{parts:[`avatar`,`button`,`card`,`content-transition`,`list`,`skeleton-shape`],packages:[]},title:e.page,note:e.pageNote,of:Q})]})}export{$ as default,N as meta,P as texts};