import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./archive-DR13OUYJ.js";import{Al as n,An as r,Au as i,Id as a,Ji as o,Pd as s,Wl as c,Yu as l,b as u,bd as d,pd as f,qi as p,x as m,y as h}from"./index-BQNLF7kw.js";import{t as g}from"./inbox-CQj8CTuy.js";import{t as _}from"./list-checks-CDJJdyDL.js";import{t as v}from"./message-square-text-Jj_incCH.js";import{t as y}from"./send-D7hia0nK.js";import{t as b}from"./resizable-frame-CmEDW7OH.js";import{i as x,n as S,r as C,t as w}from"./tabs-Cd9kOZal.js";var T={name:`sticky-note`,size:24,node:[[`path`,{d:`M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z`,key:`1dfntj`}],[`path`,{d:`M15 3v5a1 1 0 0 0 1 1h5`,key:`6s6qgf`}]]};T.node;var E=s(T),D=e(a(),1),O=i(),k={title:{ja:`タブ`,zh:`标签页`,en:`Tabs`},group:`navigation`},A=o({ja:{sizes:`サイズ`,basic:`基本`,basicNote:`左右キーでタブを切り替え、Tab キーでパネル内のコンテンツへ進みます。`,switch:`表示の切り替え`,withDisabled:`無効なタブ`,shortNames:`短い名前`,shortIcons:`アイコンに短縮`,shortening:`短縮のしかた`,listShort:`リスト`,talkShort:`文字`,scene:`サイドパネル`,sceneNote:`タブに fill を指定するとパネルの幅いっぱいに均等に広がり、端のハンドルをドラッグして変化を確かめられます。`,info:`会議の情報`,list:`確認リスト`,listText:`導入時期、役割分担、既存システムとの連携の3点を確認します。`,digest:`要点`,digestText:`来月の導入に向けて、見積もりを2案で提出することになりました。`,talk:`文字起こし`,talkText:`本日はお時間をいただきありがとうございます。まずは現場で困っている点から伺えますか。`,memo:`メモ`,memoText:`次回は開発チームにも声をかける。`,three:`3件の確認事項があります。`,later:`要点は会議の終了後に作成されます。`,tabsRoom:`空きスペースへの適応`,tabsRoomNote:`選択項目への操作ボタンが現れると、右側のタブが自動でアイコン表示に縮まります。`,selectAll:`すべて選択`,archive:`アーカイブ`,remove:`削除`,mails:`メッセージ`,inbox:`受信トレイ`,unread:`未読`,sent:`送信済み`,inboxText:`高橋さんから来月のデザインレビューの日程案が届いています。`,unreadText:`鈴木さんが新しいアイコンセットの試作案を共有しました。`,sentText:`経理チームへ先月分の交通費精算書を送りました。`},zh:{sizes:`尺寸`,basic:`基本用法`,basicNote:`按左右方向键切换标签，按 Tab 键时整排标签只占一次焦点。`,switch:`切换视图`,withDisabled:`禁用单个标签`,shortNames:`短名称`,shortIcons:`缩短为图标`,shortening:`何时缩短`,listShort:`清单`,talkShort:`记录`,scene:`侧边面板`,sceneNote:`开启 fill 后标签会均分面板的整个宽度，拖拽边缘的手柄即可查看效果。`,info:`会议信息`,list:`确认清单`,listText:`有三件事要确认：上线时间、团队分工，还有怎么对接现有系统。`,digest:`要点`,digestText:`为了赶在下个月上线，会上定下先出两套报价方案。`,talk:`逐字记录`,talkText:`一开场就有人提议：“咱们先听听一线同事怎么说。”`,memo:`备忘`,memoText:`下次开会记得叫上开发团队。`,three:`有 3 项需要确认。`,later:`会后会自动生成要点。`,tabsRoom:`适应可用空间`,tabsRoomNote:`当选中项的操作按钮出现时，右侧标签会自动收起为图标。`,selectAll:`全选`,archive:`归档`,remove:`删除`,mails:`消息`,inbox:`收件箱`,unread:`未读`,sent:`已发送`,inboxText:`陈默发来了下周设计评审的议程草案。`,unreadText:`周楠分享了新版配色方案的对比截图。`,sentText:`已向财务组发送上个月的差旅报销单。`},en:{sizes:`Sizes`,basic:`Basic`,basicNote:`Press Tab once to focus the tab list, then use the arrow keys to switch tabs.`,switch:`Switch view`,withDisabled:`Disabled tab`,shortNames:`Short names`,shortIcons:`Shortened to icons`,shortening:`When names shorten`,listShort:`List`,talkShort:`Script`,scene:`Side panel`,sceneNote:`With fill, the tabs divide the full width of the panel evenly; drag the handle on the edge to see them adjust.`,info:`About the meeting`,list:`Checklist`,listText:`Three items to confirm: the launch date, owners for each workstream, and integration with existing tools.`,digest:`Key points`,digestText:`We agreed to send two quotes ahead of next month’s launch.`,talk:`Transcript`,talkText:`The call opened with: “Let’s hear from actual users first.”`,memo:`Notes`,memoText:`Loop in engineering for the next sync.`,three:`Three items to confirm before launch.`,later:`Key points appear after the meeting.`,tabsRoom:`Adapting to available space`,tabsRoomNote:`When actions for the selected items appear, the tabs collapse into icons on their own.`,selectAll:`Select all`,archive:`Archive`,remove:`Delete`,mails:`Messages`,inbox:`Inbox`,unread:`Unread`,sent:`Sent`,inboxText:`Maya sent over the agenda for Tuesday’s design review.`,unreadText:`Devon shared updated mockups for the billing settings page.`,sentText:`You sent October’s travel receipts to the finance team.`}},`tabs.texts`);function j(){let e=p(A);return(0,O.jsxs)(w,{defaultValue:`digest`,style:{width:420},children:[(0,O.jsxs)(S,{label:e.switch,widths:`own`,shorten:`auto`,children:[(0,O.jsx)(x,{value:`list`,short:_,children:e.list}),(0,O.jsx)(x,{value:`digest`,short:d,children:e.digest}),(0,O.jsx)(x,{value:`talk`,short:v,children:e.talk}),(0,O.jsx)(x,{value:`memo`,short:E,children:e.memo})]}),(0,O.jsx)(C,{value:`list`,children:e.listText}),(0,O.jsx)(C,{value:`digest`,children:e.digestText}),(0,O.jsx)(C,{value:`talk`,children:e.talkText}),(0,O.jsx)(C,{value:`memo`,children:e.memoText})]})}function M({size:e}){let t=p(A);return(0,O.jsx)(w,{defaultValue:`list`,children:(0,O.jsxs)(S,{label:t.switch,size:e,children:[(0,O.jsx)(x,{value:`list`,children:t.list}),(0,O.jsx)(x,{value:`digest`,children:t.digest})]})})}function N(){return(0,O.jsxs)(m,{by:`size`,wide:!0,children:[(0,O.jsx)(M,{size:`large`}),(0,O.jsx)(M,{size:`regular`}),(0,O.jsx)(M,{size:`compact`})]})}function P(){let e=p(A);return(0,O.jsxs)(w,{defaultValue:`digest`,style:{width:420},children:[(0,O.jsxs)(S,{label:e.switch,shorten:`all`,widths:`own`,children:[(0,O.jsx)(x,{value:`list`,short:e.listShort,children:e.list}),(0,O.jsx)(x,{value:`digest`,children:e.digest}),(0,O.jsx)(x,{value:`talk`,short:e.talkShort,children:e.talk}),(0,O.jsx)(x,{value:`memo`,children:e.memo})]}),(0,O.jsx)(C,{value:`list`,children:e.listText}),(0,O.jsx)(C,{value:`digest`,children:e.digestText}),(0,O.jsx)(C,{value:`talk`,children:e.talkText}),(0,O.jsx)(C,{value:`memo`,children:e.memoText})]})}function F(){let e=p(A);return(0,O.jsxs)(w,{defaultValue:`digest`,style:{width:420},children:[(0,O.jsxs)(S,{label:e.switch,shorten:`others`,widths:`own`,children:[(0,O.jsx)(x,{value:`list`,short:_,children:e.list}),(0,O.jsx)(x,{value:`digest`,short:d,children:e.digest}),(0,O.jsx)(x,{value:`talk`,short:v,children:e.talk}),(0,O.jsx)(x,{value:`memo`,short:E,children:e.memo})]}),(0,O.jsx)(C,{value:`list`,children:e.listText}),(0,O.jsx)(C,{value:`digest`,children:e.digestText}),(0,O.jsx)(C,{value:`talk`,children:e.talkText}),(0,O.jsx)(C,{value:`memo`,children:e.memoText})]})}function I({shorten:e}){let t=p(A);return(0,O.jsx)(w,{defaultValue:`digest`,style:{width:`100%`},children:(0,O.jsxs)(S,{label:t.switch,shorten:e,widths:`own`,children:[(0,O.jsx)(x,{value:`list`,short:_,children:t.list}),(0,O.jsx)(x,{value:`digest`,short:d,children:t.digest}),(0,O.jsx)(x,{value:`talk`,short:v,children:t.talk}),(0,O.jsx)(x,{value:`memo`,short:E,children:t.memo})]})})}function L(){return(0,O.jsx)(b,{defaultSize:{width:300},minSize:{width:200},style:{padding:`var(--space-10)`},children:(0,O.jsxs)(m,{by:`shorten`,wide:!0,children:[(0,O.jsx)(I,{shorten:`never`}),(0,O.jsx)(I,{shorten:`auto`}),(0,O.jsx)(I,{shorten:`others`}),(0,O.jsx)(I,{shorten:`all`})]})})}function R(){let e=p(A);return(0,O.jsxs)(w,{defaultValue:`list`,style:{width:420},children:[(0,O.jsxs)(S,{label:e.switch,size:`compact`,widths:`own`,children:[(0,O.jsx)(x,{value:`list`,children:e.list}),(0,O.jsx)(x,{value:`digest`,children:e.digest}),(0,O.jsx)(x,{value:`talk`,disabled:!0,children:e.talk})]}),(0,O.jsx)(C,{value:`list`,children:e.three}),(0,O.jsx)(C,{value:`digest`,children:e.later})]})}function z(){let e=p(A),[i,a]=(0,D.useState)(!1);return(0,O.jsx)(b,{defaultSize:{width:372},minSize:{width:260},style:{padding:`var(--space-8)`},children:(0,O.jsxs)(w,{defaultValue:`inbox`,children:[(0,O.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-6)`},children:[(0,O.jsx)(r,{"aria-label":e.selectAll,checked:i,onCheckedChange:a}),(0,O.jsx)(`div`,{inert:!i,style:{display:`grid`,flex:`none`,gridTemplateColumns:i?`minmax(0, 1fr)`:`minmax(0, 0fr)`,marginInlineEnd:`auto`,opacity:+!!i,transition:`grid-template-columns var(--duration-screen) var(--ease-move), opacity var(--fade-in)`},children:(0,O.jsxs)(`div`,{style:{display:`flex`,gap:`var(--group-gap)`,overflow:`clip`,overflowClipMargin:4},children:[(0,O.jsx)(c,{label:e.archive,children:(0,O.jsx)(n,{icon:t})}),(0,O.jsx)(c,{label:e.remove,children:(0,O.jsx)(n,{icon:l})})]})}),(0,O.jsxs)(S,{label:e.mails,shorten:`auto`,children:[(0,O.jsx)(x,{value:`inbox`,short:g,children:e.inbox}),(0,O.jsx)(x,{value:`unread`,short:f,children:e.unread}),(0,O.jsx)(x,{value:`sent`,short:y,children:e.sent})]})]}),(0,O.jsx)(C,{value:`inbox`,children:e.inboxText}),(0,O.jsx)(C,{value:`unread`,children:e.unreadText}),(0,O.jsx)(C,{value:`sent`,children:e.sentText})]})})}function B(){let e=p(A),[t,n]=(0,D.useState)(`digest`);return(0,O.jsx)(b,{defaultSize:{width:400},minSize:{width:240},style:{height:160,padding:`var(--space-8)`},children:(0,O.jsxs)(w,{value:t,onValueChange:n,children:[(0,O.jsxs)(S,{label:e.info,fill:!0,widths:`own`,shorten:`auto`,children:[(0,O.jsx)(x,{value:`list`,short:_,children:e.list}),(0,O.jsx)(x,{value:`digest`,short:d,children:e.digest}),(0,O.jsx)(x,{value:`talk`,short:v,children:e.talk}),(0,O.jsx)(x,{value:`memo`,short:E,children:e.memo})]}),(0,O.jsx)(C,{value:`list`,children:e.listText}),(0,O.jsx)(C,{value:`digest`,children:e.digestText}),(0,O.jsx)(C,{value:`talk`,children:e.talkText}),(0,O.jsx)(C,{value:`memo`,children:e.memoText})]})})}function V(){let e=p(A);return(0,O.jsxs)(u,{children:[(0,O.jsx)(h,{id:`basic`,code:{ja:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="表示の切り替え" widths="own" shorten="auto">
        <TabsTab value="list" short={ListChecks}>
          確認リスト
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          要点
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          文字起こし
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          メモ
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        導入時期、役割分担、既存システムとの連携の3点を確認します。
      </TabsPanel>
      <TabsPanel value="digest">
        来月の導入に向けて、見積もりを2案で提出することになりました。
      </TabsPanel>
      <TabsPanel value="talk">
        本日はお時間をいただきありがとうございます。まずは現場で困っている点から伺えますか。
      </TabsPanel>
      <TabsPanel value="memo">次回は開発チームにも声をかける。</TabsPanel>
    </Tabs>
  );
}`,zh:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="切换视图" widths="own" shorten="auto">
        <TabsTab value="list" short={ListChecks}>
          确认清单
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          要点
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          逐字记录
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          备忘
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        有三件事要确认：上线时间、团队分工，还有怎么对接现有系统。
      </TabsPanel>
      <TabsPanel value="digest">
        为了赶在下个月上线，会上定下先出两套报价方案。
      </TabsPanel>
      <TabsPanel value="talk">
        一开场就有人提议：“咱们先听听一线同事怎么说。”
      </TabsPanel>
      <TabsPanel value="memo">下次开会记得叫上开发团队。</TabsPanel>
    </Tabs>
  );
}`,en:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="Switch view" widths="own" shorten="auto">
        <TabsTab value="list" short={ListChecks}>
          Checklist
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          Key points
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          Transcript
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          Notes
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        Three items to confirm: the launch date, owners for each workstream, and
        integration with existing tools.
      </TabsPanel>
      <TabsPanel value="digest">
        We agreed to send two quotes ahead of next month’s launch.
      </TabsPanel>
      <TabsPanel value="talk">
        The call opened with: “Let’s hear from actual users first.”
      </TabsPanel>
      <TabsPanel value="memo">Loop in engineering for the next sync.</TabsPanel>
    </Tabs>
  );
}`,key:`tabs.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:j}),(0,O.jsx)(h,{id:`sizes`,code:{ja:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="表示の切り替え" size={size}>
        <TabsTab value="list">確認リスト</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`,zh:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="切换视图" size={size}>
        <TabsTab value="list">确认清单</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`,en:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="Switch view" size={size}>
        <TabsTab value="list">Checklist</TabsTab>
        <TabsTab value="digest">Key points</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`,key:`tabs.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:N}),(0,O.jsx)(h,{id:`short-names`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortNames() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="表示の切り替え" shorten="all" widths="own">
        <TabsTab value="list" short="リスト">
          確認リスト
        </TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk" short="文字">
          文字起こし
        </TabsTab>
        <TabsTab value="memo">メモ</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        導入時期、役割分担、既存システムとの連携の3点を確認します。
      </TabsPanel>
      <TabsPanel value="digest">
        来月の導入に向けて、見積もりを2案で提出することになりました。
      </TabsPanel>
      <TabsPanel value="talk">
        本日はお時間をいただきありがとうございます。まずは現場で困っている点から伺えますか。
      </TabsPanel>
      <TabsPanel value="memo">次回は開発チームにも声をかける。</TabsPanel>
    </Tabs>
  );
}`,zh:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortNames() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="切换视图" shorten="all" widths="own">
        <TabsTab value="list" short="清单">
          确认清单
        </TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk" short="记录">
          逐字记录
        </TabsTab>
        <TabsTab value="memo">备忘</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        有三件事要确认：上线时间、团队分工，还有怎么对接现有系统。
      </TabsPanel>
      <TabsPanel value="digest">
        为了赶在下个月上线，会上定下先出两套报价方案。
      </TabsPanel>
      <TabsPanel value="talk">
        一开场就有人提议：“咱们先听听一线同事怎么说。”
      </TabsPanel>
      <TabsPanel value="memo">下次开会记得叫上开发团队。</TabsPanel>
    </Tabs>
  );
}`,en:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortNames() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="Switch view" shorten="all" widths="own">
        <TabsTab value="list" short="List">
          Checklist
        </TabsTab>
        <TabsTab value="digest">Key points</TabsTab>
        <TabsTab value="talk" short="Script">
          Transcript
        </TabsTab>
        <TabsTab value="memo">Notes</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        Three items to confirm: the launch date, owners for each workstream, and
        integration with existing tools.
      </TabsPanel>
      <TabsPanel value="digest">
        We agreed to send two quotes ahead of next month’s launch.
      </TabsPanel>
      <TabsPanel value="talk">
        The call opened with: “Let’s hear from actual users first.”
      </TabsPanel>
      <TabsPanel value="memo">Loop in engineering for the next sync.</TabsPanel>
    </Tabs>
  );
}`,key:`tabs.code.short-names`},needs:{parts:[],packages:[]},title:e.shortNames,of:P}),(0,O.jsx)(h,{id:`short-icons`,code:{ja:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortIcons() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="表示の切り替え" shorten="others" widths="own">
        <TabsTab value="list" short={ListChecks}>
          確認リスト
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          要点
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          文字起こし
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          メモ
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        導入時期、役割分担、既存システムとの連携の3点を確認します。
      </TabsPanel>
      <TabsPanel value="digest">
        来月の導入に向けて、見積もりを2案で提出することになりました。
      </TabsPanel>
      <TabsPanel value="talk">
        本日はお時間をいただきありがとうございます。まずは現場で困っている点から伺えますか。
      </TabsPanel>
      <TabsPanel value="memo">次回は開発チームにも声をかける。</TabsPanel>
    </Tabs>
  );
}`,zh:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortIcons() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="切换视图" shorten="others" widths="own">
        <TabsTab value="list" short={ListChecks}>
          确认清单
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          要点
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          逐字记录
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          备忘
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        有三件事要确认：上线时间、团队分工，还有怎么对接现有系统。
      </TabsPanel>
      <TabsPanel value="digest">
        为了赶在下个月上线，会上定下先出两套报价方案。
      </TabsPanel>
      <TabsPanel value="talk">
        一开场就有人提议：“咱们先听听一线同事怎么说。”
      </TabsPanel>
      <TabsPanel value="memo">下次开会记得叫上开发团队。</TabsPanel>
    </Tabs>
  );
}`,en:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortIcons() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="Switch view" shorten="others" widths="own">
        <TabsTab value="list" short={ListChecks}>
          Checklist
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          Key points
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          Transcript
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          Notes
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        Three items to confirm: the launch date, owners for each workstream, and
        integration with existing tools.
      </TabsPanel>
      <TabsPanel value="digest">
        We agreed to send two quotes ahead of next month’s launch.
      </TabsPanel>
      <TabsPanel value="talk">
        The call opened with: “Let’s hear from actual users first.”
      </TabsPanel>
      <TabsPanel value="memo">Loop in engineering for the next sync.</TabsPanel>
    </Tabs>
  );
}`,key:`tabs.code.short-icons`},needs:{parts:[],packages:[]},title:e.shortIcons,of:F}),(0,O.jsx)(h,{id:`beside-actions`,code:{ja:`import { Archive, Inbox, Mail, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function BesideActions() {
  const [chosen, setChosen] = useState(false);
  return (
    <ResizableFrame
      defaultSize={{ width: 372 }}
      minSize={{ width: 260 }}
      style={{ padding: "var(--space-8)" }}
    >
      <Tabs defaultValue="inbox">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-6)",
          }}
        >
          <Checkbox
            aria-label="すべて選択"
            checked={chosen}
            onCheckedChange={setChosen}
          />
          <div
            inert={!chosen}
            style={{
              display: "grid",
              flex: "none",
              gridTemplateColumns: chosen ? "minmax(0, 1fr)" : "minmax(0, 0fr)",
              marginInlineEnd: "auto",
              opacity: chosen ? 1 : 0,
              transition:
                "grid-template-columns var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "var(--group-gap)",
                overflow: "clip",
                overflowClipMargin: 4,
              }}
            >
              <IconButton label="アーカイブ">
                <Icon icon={Archive} />
              </IconButton>
              <IconButton label="削除">
                <Icon icon={Trash2} />
              </IconButton>
            </div>
          </div>
          <TabsList label="メッセージ" shorten="auto">
            <TabsTab value="inbox" short={Inbox}>
              受信トレイ
            </TabsTab>
            <TabsTab value="unread" short={Mail}>
              未読
            </TabsTab>
            <TabsTab value="sent" short={Send}>
              送信済み
            </TabsTab>
          </TabsList>
        </div>
        <TabsPanel value="inbox">
          高橋さんから来月のデザインレビューの日程案が届いています。
        </TabsPanel>
        <TabsPanel value="unread">
          鈴木さんが新しいアイコンセットの試作案を共有しました。
        </TabsPanel>
        <TabsPanel value="sent">
          経理チームへ先月分の交通費精算書を送りました。
        </TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`,zh:`import { Archive, Inbox, Mail, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function BesideActions() {
  const [chosen, setChosen] = useState(false);
  return (
    <ResizableFrame
      defaultSize={{ width: 372 }}
      minSize={{ width: 260 }}
      style={{ padding: "var(--space-8)" }}
    >
      <Tabs defaultValue="inbox">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-6)",
          }}
        >
          <Checkbox
            aria-label="全选"
            checked={chosen}
            onCheckedChange={setChosen}
          />
          <div
            inert={!chosen}
            style={{
              display: "grid",
              flex: "none",
              gridTemplateColumns: chosen ? "minmax(0, 1fr)" : "minmax(0, 0fr)",
              marginInlineEnd: "auto",
              opacity: chosen ? 1 : 0,
              transition:
                "grid-template-columns var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "var(--group-gap)",
                overflow: "clip",
                overflowClipMargin: 4,
              }}
            >
              <IconButton label="归档">
                <Icon icon={Archive} />
              </IconButton>
              <IconButton label="删除">
                <Icon icon={Trash2} />
              </IconButton>
            </div>
          </div>
          <TabsList label="消息" shorten="auto">
            <TabsTab value="inbox" short={Inbox}>
              收件箱
            </TabsTab>
            <TabsTab value="unread" short={Mail}>
              未读
            </TabsTab>
            <TabsTab value="sent" short={Send}>
              已发送
            </TabsTab>
          </TabsList>
        </div>
        <TabsPanel value="inbox">陈默发来了下周设计评审的议程草案。</TabsPanel>
        <TabsPanel value="unread">周楠分享了新版配色方案的对比截图。</TabsPanel>
        <TabsPanel value="sent">已向财务组发送上个月的差旅报销单。</TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`,en:`import { Archive, Inbox, Mail, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function BesideActions() {
  const [chosen, setChosen] = useState(false);
  return (
    <ResizableFrame
      defaultSize={{ width: 372 }}
      minSize={{ width: 260 }}
      style={{ padding: "var(--space-8)" }}
    >
      <Tabs defaultValue="inbox">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-6)",
          }}
        >
          <Checkbox
            aria-label="Select all"
            checked={chosen}
            onCheckedChange={setChosen}
          />
          <div
            inert={!chosen}
            style={{
              display: "grid",
              flex: "none",
              gridTemplateColumns: chosen ? "minmax(0, 1fr)" : "minmax(0, 0fr)",
              marginInlineEnd: "auto",
              opacity: chosen ? 1 : 0,
              transition:
                "grid-template-columns var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "var(--group-gap)",
                overflow: "clip",
                overflowClipMargin: 4,
              }}
            >
              <IconButton label="Archive">
                <Icon icon={Archive} />
              </IconButton>
              <IconButton label="Delete">
                <Icon icon={Trash2} />
              </IconButton>
            </div>
          </div>
          <TabsList label="Messages" shorten="auto">
            <TabsTab value="inbox" short={Inbox}>
              Inbox
            </TabsTab>
            <TabsTab value="unread" short={Mail}>
              Unread
            </TabsTab>
            <TabsTab value="sent" short={Send}>
              Sent
            </TabsTab>
          </TabsList>
        </div>
        <TabsPanel value="inbox">
          Maya sent over the agenda for Tuesday’s design review.
        </TabsPanel>
        <TabsPanel value="unread">
          Devon shared updated mockups for the billing settings page.
        </TabsPanel>
        <TabsPanel value="sent">
          You sent October’s travel receipts to the finance team.
        </TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`,key:`tabs.code.beside-actions`},needs:{parts:[`button`,`checkbox`,`resizable-frame`],packages:[]},title:e.tabsRoom,note:e.tabsRoomNote,of:z}),(0,O.jsx)(h,{id:`shortening`,code:{ja:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function ShorteningTabs({
  shorten,
}: {
  readonly shorten: "never" | "auto" | "others" | "all";
}) {
  return (
    <Tabs defaultValue="digest" style={{ width: "100%" }}>
      <TabsList label="表示の切り替え" shorten={shorten} widths="own">
        <TabsTab value="list" short={ListChecks}>
          確認リスト
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          要点
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          文字起こし
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          メモ
        </TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Shortening() {
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <ShorteningTabs shorten="never" />
        <ShorteningTabs shorten="auto" />
        <ShorteningTabs shorten="others" />
        <ShorteningTabs shorten="all" />
      </div>
    </ResizableFrame>
  );
}`,zh:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function ShorteningTabs({
  shorten,
}: {
  readonly shorten: "never" | "auto" | "others" | "all";
}) {
  return (
    <Tabs defaultValue="digest" style={{ width: "100%" }}>
      <TabsList label="切换视图" shorten={shorten} widths="own">
        <TabsTab value="list" short={ListChecks}>
          确认清单
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          要点
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          逐字记录
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          备忘
        </TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Shortening() {
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <ShorteningTabs shorten="never" />
        <ShorteningTabs shorten="auto" />
        <ShorteningTabs shorten="others" />
        <ShorteningTabs shorten="all" />
      </div>
    </ResizableFrame>
  );
}`,en:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function ShorteningTabs({
  shorten,
}: {
  readonly shorten: "never" | "auto" | "others" | "all";
}) {
  return (
    <Tabs defaultValue="digest" style={{ width: "100%" }}>
      <TabsList label="Switch view" shorten={shorten} widths="own">
        <TabsTab value="list" short={ListChecks}>
          Checklist
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          Key points
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          Transcript
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          Notes
        </TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Shortening() {
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <ShorteningTabs shorten="never" />
        <ShorteningTabs shorten="auto" />
        <ShorteningTabs shorten="others" />
        <ShorteningTabs shorten="all" />
      </div>
    </ResizableFrame>
  );
}`,key:`tabs.code.shortening`},needs:{parts:[`resizable-frame`],packages:[]},title:e.shortening,of:L}),(0,O.jsx)(h,{id:`disabled`,code:{ja:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="表示の切り替え" size="compact" widths="own">
        <TabsTab value="list">確認リスト</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk" disabled>
          文字起こし
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">3件の確認事項があります。</TabsPanel>
      <TabsPanel value="digest">要点は会議の終了後に作成されます。</TabsPanel>
    </Tabs>
  );
}`,zh:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="切换视图" size="compact" widths="own">
        <TabsTab value="list">确认清单</TabsTab>
        <TabsTab value="digest">要点</TabsTab>
        <TabsTab value="talk" disabled>
          逐字记录
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">有 3 项需要确认。</TabsPanel>
      <TabsPanel value="digest">会后会自动生成要点。</TabsPanel>
    </Tabs>
  );
}`,en:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="Switch view" size="compact" widths="own">
        <TabsTab value="list">Checklist</TabsTab>
        <TabsTab value="digest">Key points</TabsTab>
        <TabsTab value="talk" disabled>
          Transcript
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">Three items to confirm before launch.</TabsPanel>
      <TabsPanel value="digest">Key points appear after the meeting.</TabsPanel>
    </Tabs>
  );
}`,key:`tabs.code.disabled`},needs:{parts:[],packages:[]},title:e.withDisabled,of:R}),(0,O.jsx)(h,{id:`side-panel`,code:{ja:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <ResizableFrame
      defaultSize={{ width: 400 }}
      minSize={{ width: 240 }}
      style={{ height: 160, padding: "var(--space-8)" }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="会議の情報" fill widths="own" shorten="auto">
          <TabsTab value="list" short={ListChecks}>
            確認リスト
          </TabsTab>
          <TabsTab value="digest" short={FileText}>
            要点
          </TabsTab>
          <TabsTab value="talk" short={MessageSquareText}>
            文字起こし
          </TabsTab>
          <TabsTab value="memo" short={StickyNote}>
            メモ
          </TabsTab>
        </TabsList>
        <TabsPanel value="list">
          導入時期、役割分担、既存システムとの連携の3点を確認します。
        </TabsPanel>
        <TabsPanel value="digest">
          来月の導入に向けて、見積もりを2案で提出することになりました。
        </TabsPanel>
        <TabsPanel value="talk">
          本日はお時間をいただきありがとうございます。まずは現場で困っている点から伺えますか。
        </TabsPanel>
        <TabsPanel value="memo">次回は開発チームにも声をかける。</TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`,zh:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <ResizableFrame
      defaultSize={{ width: 400 }}
      minSize={{ width: 240 }}
      style={{ height: 160, padding: "var(--space-8)" }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="会议信息" fill widths="own" shorten="auto">
          <TabsTab value="list" short={ListChecks}>
            确认清单
          </TabsTab>
          <TabsTab value="digest" short={FileText}>
            要点
          </TabsTab>
          <TabsTab value="talk" short={MessageSquareText}>
            逐字记录
          </TabsTab>
          <TabsTab value="memo" short={StickyNote}>
            备忘
          </TabsTab>
        </TabsList>
        <TabsPanel value="list">
          有三件事要确认：上线时间、团队分工，还有怎么对接现有系统。
        </TabsPanel>
        <TabsPanel value="digest">
          为了赶在下个月上线，会上定下先出两套报价方案。
        </TabsPanel>
        <TabsPanel value="talk">
          一开场就有人提议：“咱们先听听一线同事怎么说。”
        </TabsPanel>
        <TabsPanel value="memo">下次开会记得叫上开发团队。</TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`,en:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <ResizableFrame
      defaultSize={{ width: 400 }}
      minSize={{ width: 240 }}
      style={{ height: 160, padding: "var(--space-8)" }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="About the meeting" fill widths="own" shorten="auto">
          <TabsTab value="list" short={ListChecks}>
            Checklist
          </TabsTab>
          <TabsTab value="digest" short={FileText}>
            Key points
          </TabsTab>
          <TabsTab value="talk" short={MessageSquareText}>
            Transcript
          </TabsTab>
          <TabsTab value="memo" short={StickyNote}>
            Notes
          </TabsTab>
        </TabsList>
        <TabsPanel value="list">
          Three items to confirm: the launch date, owners for each workstream,
          and integration with existing tools.
        </TabsPanel>
        <TabsPanel value="digest">
          We agreed to send two quotes ahead of next month’s launch.
        </TabsPanel>
        <TabsPanel value="talk">
          The call opened with: “Let’s hear from actual users first.”
        </TabsPanel>
        <TabsPanel value="memo">
          Loop in engineering for the next sync.
        </TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`,key:`tabs.code.side-panel`},needs:{parts:[`resizable-frame`],packages:[]},title:e.scene,note:e.sceneNote,of:B})]})}export{V as default,k as meta,A as texts};