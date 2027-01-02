import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./archive-DZKiQea2.js";import{$i as n,Al as r,Au as i,Fd as a,Ji as o,Ld as s,Od as c,Qi as l,Zi as u,aa as d,b as f,ca as p,ea as m,ia as h,na as g,oa as _,qi as v,ra as y,sa as b,ta as x,td as S,xd as C,y as w}from"./index-IO3qBKBs.js";import{t as T}from"./inbox-CXIsEy6m.js";import{t as E}from"./notebook-pen-Det2alA0.js";import{t as D}from"./settings-8cAb8x6D.js";import{t as O}from"./users-round-B2KdbfNb.js";var k={name:`circle-user-round`,size:24,node:[[`path`,{d:`M17.925 20.056a6 6 0 0 0-11.851.001`,key:`z69sun`}],[`circle`,{cx:`12`,cy:`11`,r:`4`,key:`1gt34v`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]],aliases:[`user-circle-2`]};k.node;var A=a(k),j=e(s(),1),M=i(),N={title:{ja:`サイドバー`,zh:`侧边栏`,en:`Sidebar`},group:`navigation`},P=o({ja:{described:`説明文付きの項目`,wrapped:`行末の要素を折り返す長い名前`,wrappedNote:`trailingWraps prop を指定すると、横に余白がないとき行末の要素は消えずに名前の下へ折り返されます。`,membersFor:`メンバーを招待して権限を設定`,archiveFor:`1年以上開かれていないメモ`,settingsFor:`表示名と言語と通知の管理`,basic:`基本`,basicNote:`current を指定した項目が選択状態になります。`,grouped:`グループ分け`,counted:`件数付き`,framed:`ヘッダーとフッター`,searched:`検索付き`,narrowNote:`画面幅が breakpoint 未満になるとドロワーに切り替わり、項目を選ぶと自動で閉じます。`,hiding:`折りたたみとリサイズ`,hidingNote:`collapsible で開閉と端ホバー時の一時表示ができ、resizable で幅をドラッグ変更できます。`,whole:`アプリ全体のレイアウト`,wholeNote:`900px 未満でドロワーになり、storageKey で幅と開閉の状態を保存します。`,narrow:`モバイル表示`,navigation:`ページ一覧`,notes:`ノート`,search:`ページを検索`,none:`見つかりませんでした`,person:`佐藤 美咲`,page:`選んだページの内容がここに表示されます。`,mine:`個人`,team:`チーム`,more:`その他`,inbox:`受信箱`,today:`今日の予定`,drafts:`下書き`,starred:`スター付き`,minutes:`議事録`,members:`メンバー`,archive:`アーカイブ`,settings:`設定`,nested:`階層化されたページ`,nestedNote:`現在のページを含む階層は最初から展開され、親の行自体もページにする場合は href を渡します。`,docs:`ドキュメント`,start:`はじめに`,install:`インストール`,theming:`テーマ設定`,colors:`カラー`,light:`ライトモード`,dark:`ダークモード`,fonts:`フォント`,changelog:`更新履歴`},zh:{described:`带说明的双行列表`,wrapped:`长名称与换行尾部`,wrappedNote:`开启 trailingWraps 属性后，空间不足时行尾内容会移到名称下方，不会被裁切隐藏。`,membersFor:`邀请成员并分配角色权限`,archiveFor:`一年以上未打开的旧笔记`,settingsFor:`名称、语言与通知偏好`,basic:`基本用法`,basicNote:`给当前项加上 current 属性，选中背景会自动滑动到位。`,grouped:`分组`,counted:`带数量`,framed:`头部与底部固定区`,searched:`带搜索`,narrowNote:`宽度小于 breakpoint 时自动变成抽屉，点选菜单项后收起，焦点回到触发按钮。`,hiding:`收起与拖拽调宽`,hidingNote:`加上 collapsible 可收起侧边栏，鼠标移到边缘会浮出预览；加上 resizable 可拖拽边缘调整宽度。`,whole:`完整应用布局`,wholeNote:`宽度小于 900 px 时自动变成抽屉；设置 storageKey 可记住宽度和收起状态。`,narrow:`窄屏`,navigation:`笔记导航`,notes:`笔记`,search:`快速查找`,none:`没有匹配项`,person:`林晓雯`,page:`选中页面的内容会显示在这里。`,mine:`我的`,team:`团队`,more:`其他`,inbox:`收件箱`,today:`今日待办`,drafts:`草稿`,starred:`已加星标`,minutes:`会议纪要`,members:`成员`,archive:`归档`,settings:`设置`,nested:`多级页面`,nestedNote:`包含当前页面的分组默认展开，若该行本身也是页面可传入 href。`,docs:`文档`,start:`快速开始`,install:`安装`,theming:`主题定制`,colors:`颜色`,light:`浅色模式`,dark:`深色模式`,fonts:`字体`,changelog:`更新日志`},en:{described:`Rows with descriptions`,wrapped:`Wrapping trailing items on long names`,wrappedNote:`With trailingWraps, trailing content moves below the label when space runs out instead of disappearing.`,membersFor:`Invite people and set their roles`,archiveFor:`Notes nobody has opened for a year`,settingsFor:`Name, language, and notifications`,basic:`Basic`,basicNote:`Pass current to mark the active item.`,grouped:`Groups`,counted:`With counts`,framed:`Header and footer`,searched:`With search`,narrowNote:`Below breakpoint, the sidebar turns into a drawer that closes when a page is selected.`,hiding:`Collapsible and resizable`,hidingNote:`Pass collapsible to toggle the sidebar from the trigger or Cmd+B, and resizable to let users drag its edge.`,whole:`App layout`,wholeNote:`Pass storageKey to remember the sidebar’s width and collapsed state across visits.`,narrow:`Narrow viewport`,navigation:`Notes`,notes:`Notes`,search:`Search pages`,none:`Nothing found`,person:`Maya Collins`,page:`The selected page appears here.`,mine:`Mine`,team:`Team`,more:`More`,inbox:`Inbox`,today:`Today`,drafts:`Drafts`,starred:`Starred`,minutes:`Meeting notes`,members:`Members`,archive:`Archive`,settings:`Settings`,nested:`Nested pages`,nestedNote:`The branch with the current page starts expanded; pass href if the row is a page itself.`,docs:`Documentation`,start:`Getting started`,install:`Installation`,theming:`Theming`,colors:`Colors`,light:`Light mode`,dark:`Dark mode`,fonts:`Fonts`,changelog:`Changelog`}},`sidebar.texts`);function F(){let e=v(P),[t,r]=(0,j.useState)(`today`);return(0,M.jsx)(_,{breakpoint:0,children:(0,M.jsx)(u,{label:e.navigation,children:(0,M.jsx)(n,{children:(0,M.jsxs)(g,{children:[(0,M.jsx)(d,{icon:T,current:t===`inbox`,onClick:()=>r(`inbox`),children:e.inbox}),(0,M.jsx)(d,{icon:c,current:t===`today`,onClick:()=>r(`today`),children:e.today}),(0,M.jsx)(d,{icon:E,current:t===`drafts`,onClick:()=>r(`drafts`),children:e.drafts})]})})})})}function I(){let e=v(P);return(0,M.jsx)(_,{breakpoint:0,children:(0,M.jsx)(u,{label:e.navigation,children:(0,M.jsxs)(n,{children:[(0,M.jsxs)(g,{heading:e.mine,children:[(0,M.jsx)(d,{icon:T,current:!0,children:e.inbox}),(0,M.jsx)(d,{icon:S,children:e.starred})]}),(0,M.jsxs)(g,{heading:e.team,children:[(0,M.jsx)(d,{icon:C,children:e.minutes}),(0,M.jsx)(d,{icon:O,children:e.members})]})]})})})}function L(){let e=v(P);return(0,M.jsx)(_,{breakpoint:0,children:(0,M.jsx)(u,{label:e.navigation,children:(0,M.jsx)(n,{children:(0,M.jsxs)(g,{children:[(0,M.jsx)(d,{icon:T,trailing:12,current:!0,children:e.inbox}),(0,M.jsx)(d,{icon:c,trailing:3,children:e.today}),(0,M.jsx)(d,{icon:S,trailing:128,children:e.starred})]})})})})}function R(){let e=v(P),[r,i]=(0,j.useState)(`members`);return(0,M.jsx)(_,{breakpoint:0,children:(0,M.jsx)(u,{label:e.navigation,children:(0,M.jsx)(n,{children:(0,M.jsxs)(g,{children:[(0,M.jsx)(d,{icon:O,description:e.membersFor,current:r===`members`,onClick:()=>i(`members`),children:e.members}),(0,M.jsx)(d,{icon:t,description:e.archiveFor,current:r===`archive`,onClick:()=>i(`archive`),children:e.archive}),(0,M.jsx)(d,{icon:D,description:e.settingsFor,current:r===`settings`,onClick:()=>i(`settings`),children:e.settings})]})})})})}function z(){let e=v(P);return(0,M.jsx)(_,{breakpoint:0,children:(0,M.jsx)(u,{label:e.navigation,style:{width:208},children:(0,M.jsx)(n,{children:(0,M.jsxs)(g,{children:[(0,M.jsx)(d,{trailing:(0,M.jsx)(`code`,{children:`minutes`}),trailingWraps:!0,current:!0,children:e.minutes}),(0,M.jsx)(d,{trailing:(0,M.jsx)(`code`,{children:`release-changelog`}),trailingWraps:!0,children:e.changelog}),(0,M.jsx)(d,{trailing:(0,M.jsx)(`code`,{children:`fonts`}),trailingWraps:!0,children:e.fonts})]})})})})}function B(){let e=v(P),[t,r]=(0,j.useState)(`light`);return(0,M.jsx)(_,{breakpoint:0,children:(0,M.jsx)(u,{label:e.docs,children:(0,M.jsx)(n,{children:(0,M.jsxs)(g,{children:[(0,M.jsx)(l,{label:e.start,children:(0,M.jsx)(d,{current:t===`install`,onClick:()=>r(`install`),children:e.install})}),(0,M.jsxs)(l,{label:e.theming,render:(0,M.jsx)(`button`,{type:`button`}),current:t===`theming`,onClick:()=>r(`theming`),children:[(0,M.jsxs)(l,{label:e.colors,children:[(0,M.jsx)(d,{current:t===`light`,onClick:()=>r(`light`),children:e.light}),(0,M.jsx)(d,{current:t===`dark`,onClick:()=>r(`dark`),children:e.dark})]}),(0,M.jsx)(d,{current:t===`fonts`,onClick:()=>r(`fonts`),children:e.fonts})]}),(0,M.jsx)(d,{current:t===`changelog`,onClick:()=>r(`changelog`),children:e.changelog})]})})})})}function V(){let e=v(P),t={display:`flex`,alignItems:`center`,gap:`var(--space-4)`,padding:`var(--space-2) var(--space-5)`};return(0,M.jsx)(_,{breakpoint:0,children:(0,M.jsxs)(u,{label:e.navigation,children:[(0,M.jsx)(y,{children:(0,M.jsxs)(`strong`,{style:t,children:[(0,M.jsx)(r,{icon:E,size:20}),e.notes]})}),(0,M.jsx)(n,{children:(0,M.jsxs)(g,{children:[(0,M.jsx)(d,{icon:T,current:!0,children:e.inbox}),(0,M.jsx)(d,{icon:S,children:e.starred})]})}),(0,M.jsx)(x,{children:(0,M.jsxs)(`div`,{style:t,children:[(0,M.jsx)(r,{icon:A,size:20}),e.person]})})]})})}function H(){let e=v(P),[t,r]=(0,j.useState)(``),i=[e.inbox,e.today,e.drafts,e.starred,e.minutes].filter(e=>e.toLowerCase().includes(t.trim().toLowerCase()));return(0,M.jsx)(_,{breakpoint:0,children:(0,M.jsxs)(u,{label:e.navigation,style:{height:260},children:[(0,M.jsx)(b,{label:e.search,value:t,onValueChange:r}),(0,M.jsx)(n,{children:(0,M.jsxs)(g,{children:[i.map(e=>(0,M.jsx)(d,{children:e},e)),i.length===0&&(0,M.jsx)(m,{children:e.none})]})})]})})}function U(){let e=v(P);return(0,M.jsxs)(_,{breakpoint:1e5,children:[(0,M.jsxs)(`header`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-3)`},children:[(0,M.jsx)(p,{}),(0,M.jsx)(`strong`,{children:e.notes})]}),(0,M.jsx)(u,{label:e.navigation,children:(0,M.jsx)(n,{children:(0,M.jsxs)(g,{children:[(0,M.jsx)(d,{icon:T,current:!0,children:e.inbox}),(0,M.jsx)(d,{icon:S,children:e.starred}),(0,M.jsx)(d,{icon:O,children:e.members})]})})})]})}function W(){let e=v(P),[t,r]=(0,j.useState)(`today`);return(0,M.jsx)(_,{collapsible:!0,resizable:!0,breakpoint:0,defaultWidth:220,minWidth:184,maxWidth:320,children:(0,M.jsxs)(`div`,{style:{background:`var(--color-desk)`},children:[(0,M.jsx)(`header`,{style:{padding:`var(--space-5) var(--space-6)`},children:(0,M.jsx)(p,{})}),(0,M.jsxs)(`div`,{style:{display:`flex`,height:280},children:[(0,M.jsx)(u,{label:e.navigation,children:(0,M.jsx)(n,{children:(0,M.jsxs)(g,{children:[(0,M.jsx)(d,{icon:T,trailing:12,current:t===`inbox`,onClick:()=>r(`inbox`),children:e.inbox}),(0,M.jsx)(d,{icon:c,trailing:3,current:t===`today`,onClick:()=>r(`today`),children:e.today}),(0,M.jsx)(d,{icon:S,current:t===`starred`,onClick:()=>r(`starred`),children:e.starred})]})})}),(0,M.jsx)(`main`,{style:{flex:1,padding:`0 var(--space-10)`},children:e.page})]})]})})}function G(){let e=v(P),[r,i]=(0,j.useState)(e.today),a=e=>({current:e===r,onClick:()=>i(e),children:e});return(0,M.jsx)(_,{collapsible:!0,resizable:!0,children:(0,M.jsxs)(`div`,{style:{background:`var(--color-desk)`},children:[(0,M.jsxs)(`header`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-3)`,padding:`var(--space-5) var(--space-6)`},children:[(0,M.jsx)(p,{}),(0,M.jsx)(`strong`,{children:r})]}),(0,M.jsxs)(`div`,{style:{display:`flex`,height:400},children:[(0,M.jsx)(u,{label:e.navigation,children:(0,M.jsxs)(n,{children:[(0,M.jsxs)(g,{heading:e.mine,children:[(0,M.jsx)(d,{icon:T,trailing:12,...a(e.inbox)}),(0,M.jsx)(d,{icon:c,trailing:3,...a(e.today)}),(0,M.jsx)(d,{icon:E,...a(e.drafts)})]}),(0,M.jsxs)(g,{heading:e.team,children:[(0,M.jsx)(d,{icon:C,trailing:46,...a(e.minutes)}),(0,M.jsx)(d,{icon:O,trailing:9,...a(e.members)})]}),(0,M.jsxs)(g,{heading:e.more,children:[(0,M.jsx)(d,{icon:t,...a(e.archive)}),(0,M.jsx)(d,{icon:D,...a(e.settings)})]})]})}),(0,M.jsx)(h,{style:{padding:`0 var(--space-10)`},children:e.page})]})]})})}function K(){let e=v(P);return(0,M.jsxs)(f,{children:[(0,M.jsx)(w,{id:`basic`,code:{ja:`import { Calendar, Inbox, NotebookPen } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Basic() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ページ一覧">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              受信箱
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              今日の予定
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              下書き
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { Calendar, Inbox, NotebookPen } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Basic() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记导航">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              收件箱
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              今日待办
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              草稿
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { Calendar, Inbox, NotebookPen } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Basic() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              Inbox
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              Today
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              Drafts
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,key:`sidebar.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,ground:`desk`,of:F}),(0,M.jsx)(w,{id:`groups`,code:{ja:`import { FileText, Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Groups() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ページ一覧">
        <SidebarContent>
          <SidebarGroup heading="個人">
            <SidebarItem icon={Inbox} current>
              受信箱
            </SidebarItem>
            <SidebarItem icon={Star}>スター付き</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading="チーム">
            <SidebarItem icon={FileText}>議事録</SidebarItem>
            <SidebarItem icon={UsersRound}>メンバー</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { FileText, Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Groups() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记导航">
        <SidebarContent>
          <SidebarGroup heading="我的">
            <SidebarItem icon={Inbox} current>
              收件箱
            </SidebarItem>
            <SidebarItem icon={Star}>已加星标</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading="团队">
            <SidebarItem icon={FileText}>会议纪要</SidebarItem>
            <SidebarItem icon={UsersRound}>成员</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { FileText, Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Groups() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes">
        <SidebarContent>
          <SidebarGroup heading="Mine">
            <SidebarItem icon={Inbox} current>
              Inbox
            </SidebarItem>
            <SidebarItem icon={Star}>Starred</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading="Team">
            <SidebarItem icon={FileText}>Meeting notes</SidebarItem>
            <SidebarItem icon={UsersRound}>Members</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,key:`sidebar.code.groups`},needs:{parts:[],packages:[]},title:e.grouped,ground:`desk`,of:I}),(0,M.jsx)(w,{id:`with-counts`,code:{ja:`import { Calendar, Inbox, Star } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithCounts() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ページ一覧">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              受信箱
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              今日の予定
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              スター付き
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { Calendar, Inbox, Star } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithCounts() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记导航">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              收件箱
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              今日待办
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              已加星标
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { Calendar, Inbox, Star } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithCounts() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              Inbox
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              Today
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              Starred
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,key:`sidebar.code.with-counts`},needs:{parts:[],packages:[]},title:e.counted,ground:`desk`,of:L}),(0,M.jsx)(w,{id:`with-descriptions`,code:{ja:`import { Archive, Settings, UsersRound } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithDescriptions() {
  const [place, setPlace] = useState("members");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ページ一覧">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={UsersRound}
              description="メンバーを招待して権限を設定"
              current={place === "members"}
              onClick={() => setPlace("members")}
            >
              メンバー
            </SidebarItem>
            <SidebarItem
              icon={Archive}
              description="1年以上開かれていないメモ"
              current={place === "archive"}
              onClick={() => setPlace("archive")}
            >
              アーカイブ
            </SidebarItem>
            <SidebarItem
              icon={Settings}
              description="表示名と言語と通知の管理"
              current={place === "settings"}
              onClick={() => setPlace("settings")}
            >
              設定
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { Archive, Settings, UsersRound } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithDescriptions() {
  const [place, setPlace] = useState("members");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记导航">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={UsersRound}
              description="邀请成员并分配角色权限"
              current={place === "members"}
              onClick={() => setPlace("members")}
            >
              成员
            </SidebarItem>
            <SidebarItem
              icon={Archive}
              description="一年以上未打开的旧笔记"
              current={place === "archive"}
              onClick={() => setPlace("archive")}
            >
              归档
            </SidebarItem>
            <SidebarItem
              icon={Settings}
              description="名称、语言与通知偏好"
              current={place === "settings"}
              onClick={() => setPlace("settings")}
            >
              设置
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { Archive, Settings, UsersRound } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithDescriptions() {
  const [place, setPlace] = useState("members");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={UsersRound}
              description="Invite people and set their roles"
              current={place === "members"}
              onClick={() => setPlace("members")}
            >
              Members
            </SidebarItem>
            <SidebarItem
              icon={Archive}
              description="Notes nobody has opened for a year"
              current={place === "archive"}
              onClick={() => setPlace("archive")}
            >
              Archive
            </SidebarItem>
            <SidebarItem
              icon={Settings}
              description="Name, language, and notifications"
              current={place === "settings"}
              onClick={() => setPlace("settings")}
            >
              Settings
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,key:`sidebar.code.with-descriptions`},needs:{parts:[],packages:[]},title:e.described,ground:`desk`,of:R}),(0,M.jsx)(w,{id:`long-names`,code:{ja:`import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function LongNames() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ページ一覧" style={{ width: 208 }}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem trailing={<code>minutes</code>} trailingWraps current>
              議事録
            </SidebarItem>
            <SidebarItem
              trailing={<code>release-changelog</code>}
              trailingWraps
            >
              更新履歴
            </SidebarItem>
            <SidebarItem trailing={<code>fonts</code>} trailingWraps>
              フォント
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function LongNames() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记导航" style={{ width: 208 }}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem trailing={<code>minutes</code>} trailingWraps current>
              会议纪要
            </SidebarItem>
            <SidebarItem
              trailing={<code>release-changelog</code>}
              trailingWraps
            >
              更新日志
            </SidebarItem>
            <SidebarItem trailing={<code>fonts</code>} trailingWraps>
              字体
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function LongNames() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes" style={{ width: 208 }}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem trailing={<code>minutes</code>} trailingWraps current>
              Meeting notes
            </SidebarItem>
            <SidebarItem
              trailing={<code>release-changelog</code>}
              trailingWraps
            >
              Changelog
            </SidebarItem>
            <SidebarItem trailing={<code>fonts</code>} trailingWraps>
              Fonts
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,key:`sidebar.code.long-names`},needs:{parts:[],packages:[]},title:e.wrapped,note:e.wrappedNote,ground:`desk`,of:z}),(0,M.jsx)(w,{id:`nested-pages`,code:{ja:`import { useState } from "react";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function NestedPages() {
  const [page, setPage] = useState("light");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ドキュメント">
        <SidebarContent>
          <SidebarGroup>
            <SidebarBranch label="はじめに">
              <SidebarItem
                current={page === "install"}
                onClick={() => setPage("install")}
              >
                インストール
              </SidebarItem>
            </SidebarBranch>
            <SidebarBranch
              label="テーマ設定"
              render={<button type="button" />}
              current={page === "theming"}
              onClick={() => setPage("theming")}
            >
              <SidebarBranch label="カラー">
                <SidebarItem
                  current={page === "light"}
                  onClick={() => setPage("light")}
                >
                  ライトモード
                </SidebarItem>
                <SidebarItem
                  current={page === "dark"}
                  onClick={() => setPage("dark")}
                >
                  ダークモード
                </SidebarItem>
              </SidebarBranch>
              <SidebarItem
                current={page === "fonts"}
                onClick={() => setPage("fonts")}
              >
                フォント
              </SidebarItem>
            </SidebarBranch>
            <SidebarItem
              current={page === "changelog"}
              onClick={() => setPage("changelog")}
            >
              更新履歴
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { useState } from "react";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function NestedPages() {
  const [page, setPage] = useState("light");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="文档">
        <SidebarContent>
          <SidebarGroup>
            <SidebarBranch label="快速开始">
              <SidebarItem
                current={page === "install"}
                onClick={() => setPage("install")}
              >
                安装
              </SidebarItem>
            </SidebarBranch>
            <SidebarBranch
              label="主题定制"
              render={<button type="button" />}
              current={page === "theming"}
              onClick={() => setPage("theming")}
            >
              <SidebarBranch label="颜色">
                <SidebarItem
                  current={page === "light"}
                  onClick={() => setPage("light")}
                >
                  浅色模式
                </SidebarItem>
                <SidebarItem
                  current={page === "dark"}
                  onClick={() => setPage("dark")}
                >
                  深色模式
                </SidebarItem>
              </SidebarBranch>
              <SidebarItem
                current={page === "fonts"}
                onClick={() => setPage("fonts")}
              >
                字体
              </SidebarItem>
            </SidebarBranch>
            <SidebarItem
              current={page === "changelog"}
              onClick={() => setPage("changelog")}
            >
              更新日志
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { useState } from "react";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function NestedPages() {
  const [page, setPage] = useState("light");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Documentation">
        <SidebarContent>
          <SidebarGroup>
            <SidebarBranch label="Getting started">
              <SidebarItem
                current={page === "install"}
                onClick={() => setPage("install")}
              >
                Installation
              </SidebarItem>
            </SidebarBranch>
            <SidebarBranch
              label="Theming"
              render={<button type="button" />}
              current={page === "theming"}
              onClick={() => setPage("theming")}
            >
              <SidebarBranch label="Colors">
                <SidebarItem
                  current={page === "light"}
                  onClick={() => setPage("light")}
                >
                  Light mode
                </SidebarItem>
                <SidebarItem
                  current={page === "dark"}
                  onClick={() => setPage("dark")}
                >
                  Dark mode
                </SidebarItem>
              </SidebarBranch>
              <SidebarItem
                current={page === "fonts"}
                onClick={() => setPage("fonts")}
              >
                Fonts
              </SidebarItem>
            </SidebarBranch>
            <SidebarItem
              current={page === "changelog"}
              onClick={() => setPage("changelog")}
            >
              Changelog
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,key:`sidebar.code.nested-pages`},needs:{parts:[],packages:[]},title:e.nested,note:e.nestedNote,ground:`desk`,of:B}),(0,M.jsx)(w,{id:`header-and-footer`,code:{ja:`import { CircleUserRound, Inbox, NotebookPen, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function HeaderAndFooter() {
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ページ一覧">
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            ノート
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              受信箱
            </SidebarItem>
            <SidebarItem icon={Star}>スター付き</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />
            佐藤 美咲
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { CircleUserRound, Inbox, NotebookPen, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function HeaderAndFooter() {
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记导航">
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            笔记
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              收件箱
            </SidebarItem>
            <SidebarItem icon={Star}>已加星标</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />
            林晓雯
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { CircleUserRound, Inbox, NotebookPen, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function HeaderAndFooter() {
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes">
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            Notes
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              Inbox
            </SidebarItem>
            <SidebarItem icon={Star}>Starred</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />
            Maya Collins
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}`,key:`sidebar.code.header-and-footer`},needs:{parts:[],packages:[]},title:e.framed,ground:`desk`,of:V}),(0,M.jsx)(w,{id:`with-search`,code:{ja:`import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarEmpty,
  SidebarProvider,
  SidebarSearch,
} from "./ui/sidebar";

export function WithSearch() {
  const [word, setWord] = useState("");
  const places = ["受信箱", "今日の予定", "下書き", "スター付き", "議事録"];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ページ一覧" style={{ height: 260 }}>
        <SidebarSearch
          label="ページを検索"
          value={word}
          onValueChange={setWord}
        />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && (
              <SidebarEmpty>見つかりませんでした</SidebarEmpty>
            )}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarEmpty,
  SidebarProvider,
  SidebarSearch,
} from "./ui/sidebar";

export function WithSearch() {
  const [word, setWord] = useState("");
  const places = ["收件箱", "今日待办", "草稿", "已加星标", "会议纪要"];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记导航" style={{ height: 260 }}>
        <SidebarSearch label="快速查找" value={word} onValueChange={setWord} />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && <SidebarEmpty>没有匹配项</SidebarEmpty>}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarEmpty,
  SidebarProvider,
  SidebarSearch,
} from "./ui/sidebar";

export function WithSearch() {
  const [word, setWord] = useState("");
  const places = ["Inbox", "Today", "Drafts", "Starred", "Meeting notes"];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes" style={{ height: 260 }}>
        <SidebarSearch
          label="Search pages"
          value={word}
          onValueChange={setWord}
        />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && <SidebarEmpty>Nothing found</SidebarEmpty>}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,key:`sidebar.code.with-search`},needs:{parts:[],packages:[]},title:e.searched,ground:`desk`,of:H}),(0,M.jsx)(w,{id:`hide-and-widen`,code:{ja:`import { Calendar, Inbox, Star } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function HideAndWiden() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider
      collapsible
      resizable
      breakpoint={0}
      defaultWidth={220}
      minWidth={184}
      maxWidth={320}
    >
      <div style={{ background: "var(--color-desk)" }}>
        <header style={{ padding: "var(--space-5) var(--space-6)" }}>
          <SidebarTrigger />
        </header>
        <div style={{ display: "flex", height: 280 }}>
          <Sidebar label="ページ一覧">
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  受信箱
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  今日の予定
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  スター付き
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            選んだページの内容がここに表示されます。
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`,zh:`import { Calendar, Inbox, Star } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function HideAndWiden() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider
      collapsible
      resizable
      breakpoint={0}
      defaultWidth={220}
      minWidth={184}
      maxWidth={320}
    >
      <div style={{ background: "var(--color-desk)" }}>
        <header style={{ padding: "var(--space-5) var(--space-6)" }}>
          <SidebarTrigger />
        </header>
        <div style={{ display: "flex", height: 280 }}>
          <Sidebar label="笔记导航">
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  收件箱
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  今日待办
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  已加星标
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            选中页面的内容会显示在这里。
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`,en:`import { Calendar, Inbox, Star } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function HideAndWiden() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider
      collapsible
      resizable
      breakpoint={0}
      defaultWidth={220}
      minWidth={184}
      maxWidth={320}
    >
      <div style={{ background: "var(--color-desk)" }}>
        <header style={{ padding: "var(--space-5) var(--space-6)" }}>
          <SidebarTrigger />
        </header>
        <div style={{ display: "flex", height: 280 }}>
          <Sidebar label="Notes">
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  Inbox
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  Today
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  Starred
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            The selected page appears here.
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`,key:`sidebar.code.hide-and-widen`},needs:{parts:[],packages:[]},title:e.hiding,note:e.hidingNote,flush:!0,of:W}),(0,M.jsx)(w,{id:`narrow`,code:{ja:`import { Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function Narrow() {
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>ノート</strong>
      </header>
      <Sidebar label="ページ一覧">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              受信箱
            </SidebarItem>
            <SidebarItem icon={Star}>スター付き</SidebarItem>
            <SidebarItem icon={UsersRound}>メンバー</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function Narrow() {
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>笔记</strong>
      </header>
      <Sidebar label="笔记导航">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              收件箱
            </SidebarItem>
            <SidebarItem icon={Star}>已加星标</SidebarItem>
            <SidebarItem icon={UsersRound}>成员</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function Narrow() {
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>Notes</strong>
      </header>
      <Sidebar label="Notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              Inbox
            </SidebarItem>
            <SidebarItem icon={Star}>Starred</SidebarItem>
            <SidebarItem icon={UsersRound}>Members</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,key:`sidebar.code.narrow`},needs:{parts:[],packages:[]},title:e.narrow,note:e.narrowNote,of:U}),(0,M.jsx)(w,{id:`app-window`,code:{ja:`import {
  Archive,
  Calendar,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function AppWindow() {
  const [place, setPlace] = useState("今日の予定");
  const item = (name: string) => ({
    current: name === place,
    onClick: () => setPlace(name),
    children: name,
  });
  return (
    <SidebarProvider collapsible resizable>
      <div style={{ background: "var(--color-desk)" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            padding: "var(--space-5) var(--space-6)",
          }}
        >
          <SidebarTrigger />
          <strong>{place}</strong>
        </header>
        <div style={{ display: "flex", height: 400 }}>
          <Sidebar label="ページ一覧">
            <SidebarContent>
              <SidebarGroup heading="個人">
                <SidebarItem icon={Inbox} trailing={12} {...item("受信箱")} />
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  {...item("今日の予定")}
                />
                <SidebarItem icon={NotebookPen} {...item("下書き")} />
              </SidebarGroup>
              <SidebarGroup heading="チーム">
                <SidebarItem
                  icon={FileText}
                  trailing={46}
                  {...item("議事録")}
                />
                <SidebarItem
                  icon={UsersRound}
                  trailing={9}
                  {...item("メンバー")}
                />
              </SidebarGroup>
              <SidebarGroup heading="その他">
                <SidebarItem icon={Archive} {...item("アーカイブ")} />
                <SidebarItem icon={Settings} {...item("設定")} />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset style={{ padding: "0 var(--space-10)" }}>
            選んだページの内容がここに表示されます。
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}`,zh:`import {
  Archive,
  Calendar,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function AppWindow() {
  const [place, setPlace] = useState("今日待办");
  const item = (name: string) => ({
    current: name === place,
    onClick: () => setPlace(name),
    children: name,
  });
  return (
    <SidebarProvider collapsible resizable>
      <div style={{ background: "var(--color-desk)" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            padding: "var(--space-5) var(--space-6)",
          }}
        >
          <SidebarTrigger />
          <strong>{place}</strong>
        </header>
        <div style={{ display: "flex", height: 400 }}>
          <Sidebar label="笔记导航">
            <SidebarContent>
              <SidebarGroup heading="我的">
                <SidebarItem icon={Inbox} trailing={12} {...item("收件箱")} />
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  {...item("今日待办")}
                />
                <SidebarItem icon={NotebookPen} {...item("草稿")} />
              </SidebarGroup>
              <SidebarGroup heading="团队">
                <SidebarItem
                  icon={FileText}
                  trailing={46}
                  {...item("会议纪要")}
                />
                <SidebarItem icon={UsersRound} trailing={9} {...item("成员")} />
              </SidebarGroup>
              <SidebarGroup heading="其他">
                <SidebarItem icon={Archive} {...item("归档")} />
                <SidebarItem icon={Settings} {...item("设置")} />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset style={{ padding: "0 var(--space-10)" }}>
            选中页面的内容会显示在这里。
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}`,en:`import {
  Archive,
  Calendar,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function AppWindow() {
  const [place, setPlace] = useState("Today");
  const item = (name: string) => ({
    current: name === place,
    onClick: () => setPlace(name),
    children: name,
  });
  return (
    <SidebarProvider collapsible resizable>
      <div style={{ background: "var(--color-desk)" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            padding: "var(--space-5) var(--space-6)",
          }}
        >
          <SidebarTrigger />
          <strong>{place}</strong>
        </header>
        <div style={{ display: "flex", height: 400 }}>
          <Sidebar label="Notes">
            <SidebarContent>
              <SidebarGroup heading="Mine">
                <SidebarItem icon={Inbox} trailing={12} {...item("Inbox")} />
                <SidebarItem icon={Calendar} trailing={3} {...item("Today")} />
                <SidebarItem icon={NotebookPen} {...item("Drafts")} />
              </SidebarGroup>
              <SidebarGroup heading="Team">
                <SidebarItem
                  icon={FileText}
                  trailing={46}
                  {...item("Meeting notes")}
                />
                <SidebarItem
                  icon={UsersRound}
                  trailing={9}
                  {...item("Members")}
                />
              </SidebarGroup>
              <SidebarGroup heading="More">
                <SidebarItem icon={Archive} {...item("Archive")} />
                <SidebarItem icon={Settings} {...item("Settings")} />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset style={{ padding: "0 var(--space-10)" }}>
            The selected page appears here.
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}`,key:`sidebar.code.app-window`},needs:{parts:[],packages:[]},title:e.whole,note:e.wholeNote,flush:!0,of:G})]})}export{K as default,N as meta,P as texts};