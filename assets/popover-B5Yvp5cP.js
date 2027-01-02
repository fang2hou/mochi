import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Al as t,Au as n,Cs as r,Ds as i,Es as a,Id as o,Ji as s,Os as c,Pd as l,Sn as u,Ts as d,Ul as f,Vo as p,Wl as m,Yu as h,ai as g,b as _,ei as v,hi as y,kd as b,ni as x,qi as S,td as C,va as w,ws as T,xn as E,y as D}from"./index-CipTsyGi.js";import{t as O}from"./letter-b-BVcrwrr2.js";import{t as k}from"./message-square-Cze5daGQ.js";import{t as A}from"./plus-BpzqUdAK.js";import{n as j,t as M}from"./selection-drawing-DRpEz-Z_.js";var N={name:`highlighter`,size:24,node:[[`path`,{d:`m9 11-6 6v3h9l3-3`,key:`1a3l36`}],[`path`,{d:`m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4`,key:`14a9rk`}]]};N.node;var P=l(N),F=e(o(),1);function I(e){let t=e.ownerDocument.getSelection();if(t===null||t.rangeCount===0)return;let n=t.getRangeAt(0);if(n.collapsed||!n.intersectsNode(e))return;let r=n.cloneRange();return e.contains(n.startContainer)||r.setStart(e,0),e.contains(n.endContainer)||r.setEnd(e,e.childNodes.length),r}var L=(e,t)=>e===t||e!==void 0&&t!==void 0&&e.startContainer===t.startContainer&&e.startOffset===t.startOffset&&e.endContainer===t.endContainer&&e.endOffset===t.endOffset,R=`ui-round-selection`;function z(e){if(typeof Highlight>`u`)return()=>void 0;let t=CSS.highlights.get(R)??new Highlight;return CSS.highlights.set(R,t),t.add(e),()=>t.delete(e)}function B(e,{held:t=!1}={}){let n=(0,F.useRef)(t),r=(0,F.useRef)(void 0);(0,F.useLayoutEffect)(()=>{n.current=t,r.current?.()},[t]),(0,F.useEffect)(()=>{let t=e.current;if(t===null)return;let i=t.ownerDocument.createElement(`span`);i.className=`ui-round-selection`,i.setAttribute(`aria-hidden`,`true`),t.dataset.roundSelection=``;let a,o,s=()=>{a===void 0?i.remove():i.parentNode!==t&&t.append(i),M(i,a)},c=()=>{let e=I(t),r=e===void 0&&!t.contains(t.ownerDocument.getSelection()?.anchorNode??null);n.current&&r&&a!==void 0?o??=z(a):(o?.(),o=void 0,L(a,e)||(a=e,s()))},l=()=>{a!==void 0&&s()},u=p(()=>()=>{l()});u.observe(t);let d=j(t.ownerDocument,c,l);return r.current=c,c(),()=>{r.current=void 0,o?.(),d(),u.disconnect(),i.remove(),delete t.dataset.roundSelection}},[e])}var V=n(),H={title:{ja:`ポップオーバー`,zh:`气泡卡片`,en:`Popover`},group:`overlays`},U=s({ja:{basic:`基本`,side:`表示方向`,align:`揃え位置`,emptyText:`空の状態`,sidesNote:``,top:`上`,bottom:`下`,left:`左`,right:`右`,start:`先頭`,center:`中央`,end:`末尾`,notices:`通知`,two:`新しい議事録が2件あります。`,padded:`テキストやフォームを入れる`,paddedNote:`デフォルトの余白はリスト向けの4pxです。テキストや入力欄を置くときは padded を指定して余白を広げます。`,view:`表示の設定`,viewText:`一覧に表示する期間を指定します。`,days:`過去の日数`,apply:`適用する`,none:`通知はありません`,noneText:`会議が終わると、議事録の通知がここに届きます。`,grows:`表示方向の固定`,growsNote:`lockSide を指定すると、開いたあとに中身が増えても反対側へ反転しません。`,addGuests:`参加者を追加`,guests:`参加者`,oneMore:`もう1人追加`,sato:`佐藤 美咲`,tanaka:`田中 健`,suzuki:`鈴木 遥`,takahashi:`高橋 悠`,ito:`伊藤 葵`,app:`要素を指定して開く`,appNote:`基準にする要素を anchor に渡して開閉します。Esc キーで閉じるとフォーカスは元のボタンに戻ります。`,draft:`外側クリックで閉じない`,draftNote:`disablePointerDismissal を指定すると、外側をクリックしても閉じません。`,menu:`メニューから開く`,text:`テキスト選択ツールバー`,textNote:``,remove:`会議を削除`,removeTitle:`この会議を削除しますか？`,which:`3月の定例会議`,cancel:`キャンセル`,removeIt:`削除する`,saveTemplate:`テンプレートとして保存`,templateName:`テンプレート名`,weekly:`週次の定例`,giveUp:`キャンセル`,save:`保存する`,actions:`操作`,addComment:`コメントを付ける`,comment:`コメント`,commentText:`メニューから開いた場合も、フォーカスはこのパネルへ移ります。`,passage:`見積もりは、利用者40名、契約1年を前提に作り直すことになりました。導入は4月の第2週から始め、最初の2週間は営業部だけで使います。テキストを選択すると、その位置にツールバーが表示されます。`,chosen:`選んだ文字`,bold:`太字`,marker:`ハイライト`,menuNote:`メニューからコメント欄を開く例です。initialFocus でボタンに戻さず入力欄へすぐフォーカスを移します。`},zh:{basic:`基本用法`,side:`弹出方向`,align:`对齐方式`,emptyText:`空状态`,sidesNote:``,top:`上`,bottom:`下`,left:`左`,right:`右`,start:`首端`,center:`居中`,end:`末端`,notices:`通知`,two:`有 2 份新的会议纪要。`,padded:`内嵌文本与表单`,paddedNote:`默认只有和菜单一样的 4 px 内边距；放文字或表单控件时加上 padded 留出空间。`,view:`显示设置`,viewText:`设置列表展示最近多少天的会议。`,days:`展示天数`,apply:`应用`,none:`没有通知`,noneText:`会议结束后，生成的纪要会显示在这里。`,grows:`展开后内容变高`,growsNote:`加上 lockSide 后，内容变高时面板仍留在弹出的一侧，不会翻到另一侧。`,addGuests:`添加参会人`,guests:`参会人`,oneMore:`再加一人`,sato:`林晓雯`,tanaka:`陈宇`,suzuki:`赵一帆`,takahashi:`王思远`,ito:`周可欣`,app:`受控打开与定位`,appNote:`何时打开、贴在哪个元素旁都由代码控制；按 Esc 关闭后焦点回到原按钮。`,draft:`点击外部不关闭`,draftNote:`适合带输入的面板，避免误点外部关闭面板而丢失已填内容。`,menu:`从菜单触发`,text:`跟随选中的文字`,textNote:`用鼠标选中一段文字，面板会出现在选区上方。`,remove:`删除会议`,removeTitle:`要删除这次会议吗？`,which:`3 月例会`,cancel:`取消`,removeIt:`删除`,saveTemplate:`存为模板`,templateName:`模板名称`,weekly:`每周例会`,giveUp:`放弃`,save:`保存`,actions:`操作`,addComment:`添加评论`,comment:`评论`,commentText:`从菜单打开时，焦点也会移到这个面板。`,passage:`报价单按 40 个账号、一年合同期重新出一版。4 月第二周上线，前两周先在销售部试用。试着选中这里的一段文字，上方就会弹出操作面板。`,chosen:`选中的文字`,bold:`粗体`,marker:`高亮`,menuNote:`从菜单项打开评论框时传入 initialFocus，让焦点直接进入输入框而非回到菜单按钮。`},en:{basic:`Basic`,side:`Side`,align:`Alignment`,emptyText:`Empty state`,sidesNote:``,top:`Top`,bottom:`Bottom`,left:`Left`,right:`Right`,start:`Start`,center:`Center`,end:`End`,notices:`Notifications`,two:`Two new sets of meeting notes are ready.`,padded:`Padded content`,paddedNote:`Pass padded for text and form controls; default padding is 4 px to fit menu-like lists.`,view:`View settings`,viewText:`Choose how many days of activity to show.`,days:`Days back`,apply:`Apply`,none:`No notifications`,noneText:`Meeting notes appear here once a call ends.`,grows:`Locking the side`,growsNote:`Set lockSide to prevent the popover from flipping sides as its content grows.`,addGuests:`Add attendees`,guests:`Attendees`,oneMore:`Add another`,sato:`Maya Reed`,tanaka:`Owen Clarke`,suzuki:`Ines Duarte`,takahashi:`Theo Lang`,ito:`Ruth Okoye`,app:`Custom anchor`,appNote:`Open the popover in code against any element; pressing Esc closes it and restores focus.`,draft:`With a form`,draftNote:`Clicking outside won’t close the popover, so typed input isn’t lost.`,menu:`Opened from a menu`,text:`Text selection`,textNote:`Select text to anchor the popover above the selection.`,remove:`Delete meeting`,removeTitle:`Delete this meeting?`,which:`The March meeting`,cancel:`Cancel`,removeIt:`Delete`,saveTemplate:`Save as template`,templateName:`Template name`,weekly:`Weekly meeting`,giveUp:`Cancel`,save:`Save`,actions:`Actions`,addComment:`Add a comment`,comment:`Comment`,commentText:`Focus lands right here after the menu closes.`,passage:`We’ll update the quote for 40 users on a one-year contract. Rollout starts the second week of April, beginning with Sales for the first two weeks. Highlight any text here to try the formatting toolbar.`,chosen:`Selected text`,bold:`Bold`,marker:`Highlight`,menuNote:`A menu item opens a comment box. Pass initialFocus to focus the field on open rather than the menu button.`}},`popover.texts`);function W(){let e=S(U);return(0,V.jsxs)(r,{children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`secondary`}),children:e.notices}),(0,V.jsxs)(d,{children:[(0,V.jsx)(i,{children:e.notices}),(0,V.jsx)(a,{children:e.two})]})]})}function G(){let e=S(U);return(0,V.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:[(0,V.jsxs)(r,{children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`secondary`}),children:e.top}),(0,V.jsxs)(d,{side:`top`,children:[(0,V.jsx)(i,{children:e.notices}),(0,V.jsx)(a,{children:e.two})]})]}),(0,V.jsxs)(r,{children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`secondary`}),children:e.bottom}),(0,V.jsxs)(d,{side:`bottom`,children:[(0,V.jsx)(i,{children:e.notices}),(0,V.jsx)(a,{children:e.two})]})]}),(0,V.jsxs)(r,{children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`secondary`}),children:e.left}),(0,V.jsxs)(d,{side:`left`,children:[(0,V.jsx)(i,{children:e.notices}),(0,V.jsx)(a,{children:e.two})]})]}),(0,V.jsxs)(r,{children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`secondary`}),children:e.right}),(0,V.jsxs)(d,{side:`right`,children:[(0,V.jsx)(i,{children:e.notices}),(0,V.jsx)(a,{children:e.two})]})]})]})}function K(){let e=S(U);return(0,V.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:[(0,V.jsxs)(r,{children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`secondary`}),children:e.start}),(0,V.jsxs)(d,{align:`start`,children:[(0,V.jsx)(i,{children:e.notices}),(0,V.jsx)(a,{children:e.two})]})]}),(0,V.jsxs)(r,{children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`secondary`}),children:e.center}),(0,V.jsxs)(d,{align:`center`,children:[(0,V.jsx)(i,{children:e.notices}),(0,V.jsx)(a,{children:e.two})]})]}),(0,V.jsxs)(r,{children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`secondary`}),children:e.end}),(0,V.jsxs)(d,{align:`end`,children:[(0,V.jsx)(i,{children:e.notices}),(0,V.jsx)(a,{children:e.two})]})]})]})}function q(){let e=S(U);return(0,V.jsxs)(r,{children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`secondary`,leading:(0,V.jsx)(t,{icon:C})}),children:e.view}),(0,V.jsxs)(d,{padded:!0,align:`start`,children:[(0,V.jsx)(i,{children:e.view}),(0,V.jsx)(a,{children:e.viewText}),(0,V.jsxs)(E,{children:[(0,V.jsx)(u,{children:e.days}),(0,V.jsx)(w,{inputMode:`numeric`,defaultValue:`30`})]}),(0,V.jsx)(T,{render:(0,V.jsx)(f,{tone:`primary`,size:`small`}),children:e.apply})]})]})}function J(){let e=S(U);return(0,V.jsxs)(r,{children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`ghost`,leading:(0,V.jsx)(t,{icon:b})}),children:e.notices}),(0,V.jsxs)(d,{padded:!0,children:[(0,V.jsx)(i,{children:e.none}),(0,V.jsx)(a,{children:e.noneText})]})]})}function Y(){let e=S(U),n=[e.sato,e.tanaka,e.suzuki,e.takahashi,e.ito],[a,o]=(0,F.useState)(1);return(0,V.jsxs)(r,{onOpenChange:e=>e&&o(1),children:[(0,V.jsx)(c,{render:(0,V.jsx)(f,{tone:`secondary`,leading:(0,V.jsx)(t,{icon:A})}),children:e.addGuests}),(0,V.jsxs)(d,{padded:!0,lockSide:!0,align:`start`,children:[(0,V.jsx)(i,{children:e.guests}),(0,V.jsx)(`ul`,{style:{display:`grid`,gap:`var(--space-4)`,margin:0,padding:0,listStyle:`none`},children:n.slice(0,a).map(e=>(0,V.jsx)(`li`,{style:{padding:`var(--space-4) var(--space-6)`,borderRadius:`var(--radius-button)`,cornerShape:`squircle`,background:`var(--color-subtle)`},children:e},e))}),(0,V.jsx)(f,{tone:`ghost`,size:`small`,disabled:a===n.length,onClick:()=>o(a+1),children:e.oneMore})]})]})}function X(){let e=S(U),[n,i]=(0,F.useState)(!1),a=(0,F.useRef)(null);return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(f,{ref:a,tone:`danger-soft`,leading:(0,V.jsx)(t,{icon:h}),"aria-expanded":n,onClick:()=>i(!n),children:e.remove}),(0,V.jsx)(r,{open:n,onOpenChange:i,children:(0,V.jsx)(d,{anchor:a,"aria-label":e.removeTitle,align:`start`,children:(0,V.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-4)`,width:280,padding:`var(--space-6)`},children:[(0,V.jsx)(`strong`,{children:e.removeTitle}),(0,V.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-note)`},children:e.which}),(0,V.jsxs)(`div`,{style:{display:`grid`,gridAutoFlow:`column`,gridAutoColumns:`minmax(0, 1fr)`,gap:`var(--space-4)`},children:[(0,V.jsx)(f,{tone:`ghost`,size:`small`,autoFocus:!0,onClick:()=>i(!1),children:e.cancel}),(0,V.jsx)(f,{tone:`danger`,size:`small`,onClick:()=>i(!1),children:e.removeIt})]})]})})})]})}function Z(){let e=S(U),[t,n]=(0,F.useState)(!1),[i,a]=(0,F.useState)(``),o=(0,F.useRef)(null);return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(f,{ref:o,tone:`secondary`,"aria-expanded":t,onClick:()=>n(!t),children:e.saveTemplate}),(0,V.jsx)(r,{open:t,onOpenChange:n,disablePointerDismissal:!0,children:(0,V.jsx)(d,{anchor:o,"aria-label":e.saveTemplate,side:`top`,align:`start`,children:(0,V.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-4)`,width:280,padding:`var(--space-6)`},children:[(0,V.jsxs)(E,{children:[(0,V.jsx)(u,{children:e.templateName}),(0,V.jsx)(w,{value:i,placeholder:e.weekly,autoFocus:!0,onValueChange:a})]}),(0,V.jsxs)(`div`,{style:{display:`grid`,gridAutoFlow:`column`,gridAutoColumns:`minmax(0, 1fr)`,gap:`var(--space-4)`},children:[(0,V.jsx)(f,{tone:`ghost`,size:`small`,onClick:()=>n(!1),children:e.giveUp}),(0,V.jsx)(f,{tone:`primary`,size:`small`,disabled:i.trim()===``,onClick:()=>n(!1),children:e.save})]})]})})})]})}function Q(){let e=S(U),[n,i]=(0,F.useState)(!1),a=(0,F.useRef)(null);return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(v,{children:[(0,V.jsx)(y,{ref:a,render:(0,V.jsx)(f,{tone:`secondary`}),children:e.actions}),(0,V.jsx)(x,{align:`start`,children:(0,V.jsxs)(g,{onClick:()=>i(!0),children:[(0,V.jsx)(t,{icon:k}),e.addComment]})})]}),(0,V.jsx)(r,{open:n,onOpenChange:i,children:(0,V.jsx)(d,{anchor:a,"aria-label":e.comment,align:`start`,initialFocus:!0,children:(0,V.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-4)`,width:280,padding:`var(--space-6)`},children:[(0,V.jsx)(`strong`,{children:e.comment}),(0,V.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-note)`},children:e.commentText})]})})})]})}function $(){let e=S(U),[n,i]=(0,F.useState)(!1),a=(0,F.useRef)(null),o=(0,F.useRef)(null);B(o,{held:n});let s=()=>{let e=document.getSelection();if(e===null||e.isCollapsed||!o.current?.contains(e.anchorNode)){i(!1);return}let t=e.getRangeAt(0).cloneRange();a.current={getBoundingClientRect:()=>t.getBoundingClientRect(),getClientRects:()=>t.getClientRects(),contextElement:o.current},i(!0)};return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(`p`,{ref:o,onPointerUp:s,onKeyUp:e=>e.key.startsWith(`Arrow`)&&s(),style:{maxWidth:560,margin:0,lineHeight:`var(--leading-subtitle)`},children:e.passage}),(0,V.jsx)(r,{open:n,onOpenChange:i,children:(0,V.jsx)(d,{anchor:()=>a.current,"aria-label":e.chosen,side:`top`,sideOffset:8,children:(0,V.jsxs)(`div`,{style:{display:`flex`,gap:`var(--control-gap)`},children:[(0,V.jsx)(m,{label:e.bold,size:`small`,onClick:()=>i(!1),children:(0,V.jsx)(t,{icon:O})}),(0,V.jsx)(m,{label:e.marker,size:`small`,onClick:()=>i(!1),children:(0,V.jsx)(t,{icon:P})}),(0,V.jsx)(m,{label:e.comment,size:`small`,onClick:()=>i(!1),children:(0,V.jsx)(t,{icon:k})})]})})})]})}function ee(){let e=S(U);return(0,V.jsxs)(_,{children:[(0,V.jsx)(D,{id:`basic`,code:{ja:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Basic() {
  return (
    <Popover>
      <PopoverTrigger render={<Button tone="secondary" />}>通知</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>通知</PopoverTitle>
        <PopoverDescription>新しい議事録が2件あります。</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,zh:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Basic() {
  return (
    <Popover>
      <PopoverTrigger render={<Button tone="secondary" />}>通知</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>通知</PopoverTitle>
        <PopoverDescription>有 2 份新的会议纪要。</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,en:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Basic() {
  return (
    <Popover>
      <PopoverTrigger render={<Button tone="secondary" />}>
        Notifications
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Notifications</PopoverTitle>
        <PopoverDescription>
          Two new sets of meeting notes are ready.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,key:`popover.code.basic`},needs:{parts:[`button`],packages:[]},title:e.basic,note:e.sidesNote,of:W}),(0,V.jsx)(D,{id:`sides`,code:{ja:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>上</PopoverTrigger>
        <PopoverContent side="top">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>新しい議事録が2件あります。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>下</PopoverTrigger>
        <PopoverContent side="bottom">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>新しい議事録が2件あります。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>左</PopoverTrigger>
        <PopoverContent side="left">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>新しい議事録が2件あります。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>右</PopoverTrigger>
        <PopoverContent side="right">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>新しい議事録が2件あります。</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>上</PopoverTrigger>
        <PopoverContent side="top">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>有 2 份新的会议纪要。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>下</PopoverTrigger>
        <PopoverContent side="bottom">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>有 2 份新的会议纪要。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>左</PopoverTrigger>
        <PopoverContent side="left">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>有 2 份新的会议纪要。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>右</PopoverTrigger>
        <PopoverContent side="right">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>有 2 份新的会议纪要。</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Top
        </PopoverTrigger>
        <PopoverContent side="top">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Two new sets of meeting notes are ready.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Bottom
        </PopoverTrigger>
        <PopoverContent side="bottom">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Two new sets of meeting notes are ready.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Left
        </PopoverTrigger>
        <PopoverContent side="left">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Two new sets of meeting notes are ready.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Right
        </PopoverTrigger>
        <PopoverContent side="right">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Two new sets of meeting notes are ready.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,key:`popover.code.sides`},needs:{parts:[`button`],packages:[]},title:e.side,of:G}),(0,V.jsx)(D,{id:`alignment`,code:{ja:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Alignment() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          先頭
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>新しい議事録が2件あります。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          中央
        </PopoverTrigger>
        <PopoverContent align="center">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>新しい議事録が2件あります。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          末尾
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>新しい議事録が2件あります。</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Alignment() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          首端
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>有 2 份新的会议纪要。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          居中
        </PopoverTrigger>
        <PopoverContent align="center">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>有 2 份新的会议纪要。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          末端
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>有 2 份新的会议纪要。</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Alignment() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Start
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Two new sets of meeting notes are ready.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Center
        </PopoverTrigger>
        <PopoverContent align="center">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Two new sets of meeting notes are ready.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          End
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Two new sets of meeting notes are ready.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,key:`popover.code.alignment`},needs:{parts:[`button`],packages:[]},title:e.align,of:K}),(0,V.jsx)(D,{id:`view-settings`,code:{ja:`import { SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function ViewSettings() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            tone="secondary"
            leading={<Icon icon={SlidersHorizontal} />}
          />
        }
      >
        表示の設定
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>表示の設定</PopoverTitle>
        <PopoverDescription>
          一覧に表示する期間を指定します。
        </PopoverDescription>
        <Field>
          <FieldLabel>過去の日数</FieldLabel>
          <Input inputMode="numeric" defaultValue="30" />
        </Field>
        <PopoverClose render={<Button tone="primary" size="small" />}>
          適用する
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}`,zh:`import { SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function ViewSettings() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            tone="secondary"
            leading={<Icon icon={SlidersHorizontal} />}
          />
        }
      >
        显示设置
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>显示设置</PopoverTitle>
        <PopoverDescription>设置列表展示最近多少天的会议。</PopoverDescription>
        <Field>
          <FieldLabel>展示天数</FieldLabel>
          <Input inputMode="numeric" defaultValue="30" />
        </Field>
        <PopoverClose render={<Button tone="primary" size="small" />}>
          应用
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}`,en:`import { SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function ViewSettings() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            tone="secondary"
            leading={<Icon icon={SlidersHorizontal} />}
          />
        }
      >
        View settings
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>View settings</PopoverTitle>
        <PopoverDescription>
          Choose how many days of activity to show.
        </PopoverDescription>
        <Field>
          <FieldLabel>Days back</FieldLabel>
          <Input inputMode="numeric" defaultValue="30" />
        </Field>
        <PopoverClose render={<Button tone="primary" size="small" />}>
          Apply
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}`,key:`popover.code.view-settings`},needs:{parts:[`button`,`field`,`icon`,`input`],packages:[]},title:e.padded,note:e.paddedNote,of:q}),(0,V.jsx)(D,{id:`empty`,code:{ja:`import { Bell } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Empty() {
  return (
    <Popover>
      <PopoverTrigger
        render={<Button tone="ghost" leading={<Icon icon={Bell} />} />}
      >
        通知
      </PopoverTrigger>
      <PopoverContent padded>
        <PopoverTitle>通知はありません</PopoverTitle>
        <PopoverDescription>
          会議が終わると、議事録の通知がここに届きます。
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,zh:`import { Bell } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Empty() {
  return (
    <Popover>
      <PopoverTrigger
        render={<Button tone="ghost" leading={<Icon icon={Bell} />} />}
      >
        通知
      </PopoverTrigger>
      <PopoverContent padded>
        <PopoverTitle>没有通知</PopoverTitle>
        <PopoverDescription>
          会议结束后，生成的纪要会显示在这里。
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,en:`import { Bell } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Empty() {
  return (
    <Popover>
      <PopoverTrigger
        render={<Button tone="ghost" leading={<Icon icon={Bell} />} />}
      >
        Notifications
      </PopoverTrigger>
      <PopoverContent padded>
        <PopoverTitle>No notifications</PopoverTitle>
        <PopoverDescription>
          Meeting notes appear here once a call ends.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,key:`popover.code.empty`},needs:{parts:[`button`,`icon`],packages:[]},title:e.emptyText,of:J}),(0,V.jsx)(D,{id:`growing`,code:{ja:`import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Growing() {
  const people = ["佐藤 美咲", "田中 健", "鈴木 遥", "高橋 悠", "伊藤 葵"];
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        参加者を追加
      </PopoverTrigger>
      <PopoverContent padded lockSide align="start">
        <PopoverTitle>参加者</PopoverTitle>
        <ul
          style={{
            display: "grid",
            gap: "var(--space-4)",
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {people.slice(0, shown).map((name) => (
            <li
              key={name}
              style={{
                padding: "var(--space-4) var(--space-6)",
                borderRadius: "var(--radius-button)",
                cornerShape: "squircle",
                background: "var(--color-subtle)",
              }}
            >
              {name}
            </li>
          ))}
        </ul>
        <Button
          tone="ghost"
          size="small"
          disabled={shown === people.length}
          onClick={() => setShown(shown + 1)}
        >
          もう1人追加
        </Button>
      </PopoverContent>
    </Popover>
  );
}`,zh:`import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Growing() {
  const people = ["林晓雯", "陈宇", "赵一帆", "王思远", "周可欣"];
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        添加参会人
      </PopoverTrigger>
      <PopoverContent padded lockSide align="start">
        <PopoverTitle>参会人</PopoverTitle>
        <ul
          style={{
            display: "grid",
            gap: "var(--space-4)",
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {people.slice(0, shown).map((name) => (
            <li
              key={name}
              style={{
                padding: "var(--space-4) var(--space-6)",
                borderRadius: "var(--radius-button)",
                cornerShape: "squircle",
                background: "var(--color-subtle)",
              }}
            >
              {name}
            </li>
          ))}
        </ul>
        <Button
          tone="ghost"
          size="small"
          disabled={shown === people.length}
          onClick={() => setShown(shown + 1)}
        >
          再加一人
        </Button>
      </PopoverContent>
    </Popover>
  );
}`,en:`import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Growing() {
  const people = [
    "Maya Reed",
    "Owen Clarke",
    "Ines Duarte",
    "Theo Lang",
    "Ruth Okoye",
  ];
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        Add attendees
      </PopoverTrigger>
      <PopoverContent padded lockSide align="start">
        <PopoverTitle>Attendees</PopoverTitle>
        <ul
          style={{
            display: "grid",
            gap: "var(--space-4)",
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {people.slice(0, shown).map((name) => (
            <li
              key={name}
              style={{
                padding: "var(--space-4) var(--space-6)",
                borderRadius: "var(--radius-button)",
                cornerShape: "squircle",
                background: "var(--color-subtle)",
              }}
            >
              {name}
            </li>
          ))}
        </ul>
        <Button
          tone="ghost"
          size="small"
          disabled={shown === people.length}
          onClick={() => setShown(shown + 1)}
        >
          Add another
        </Button>
      </PopoverContent>
    </Popover>
  );
}`,key:`popover.code.growing`},needs:{parts:[`button`,`icon`],packages:[]},title:e.grows,note:e.growsNote,of:Y}),(0,V.jsx)(D,{id:`confirm`,code:{ja:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent } from "./ui/popover";

export function Confirm() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="danger-soft"
        leading={<Icon icon={Trash2} />}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        会議を削除
      </Button>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="この会議を削除しますか？"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>この会議を削除しますか？</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              3月の定例会議
            </span>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button
                tone="ghost"
                size="small"
                autoFocus
                onClick={() => setOpen(false)}
              >
                キャンセル
              </Button>
              <Button tone="danger" size="small" onClick={() => setOpen(false)}>
                削除する
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,zh:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent } from "./ui/popover";

export function Confirm() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="danger-soft"
        leading={<Icon icon={Trash2} />}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        删除会议
      </Button>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="要删除这次会议吗？"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>要删除这次会议吗？</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              3 月例会
            </span>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button
                tone="ghost"
                size="small"
                autoFocus
                onClick={() => setOpen(false)}
              >
                取消
              </Button>
              <Button tone="danger" size="small" onClick={() => setOpen(false)}>
                删除
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,en:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent } from "./ui/popover";

export function Confirm() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="danger-soft"
        leading={<Icon icon={Trash2} />}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Delete meeting
      </Button>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="Delete this meeting?"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>Delete this meeting?</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              The March meeting
            </span>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button
                tone="ghost"
                size="small"
                autoFocus
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button tone="danger" size="small" onClick={() => setOpen(false)}>
                Delete
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,key:`popover.code.confirm`},needs:{parts:[`button`,`icon`],packages:[]},title:e.app,note:e.appNote,of:X}),(0,V.jsx)(D,{id:`draft`,code:{ja:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Popover, PopoverContent } from "./ui/popover";

export function Draft() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        テンプレートとして保存
      </Button>
      <Popover open={open} onOpenChange={setOpen} disablePointerDismissal>
        <PopoverContent
          anchor={trigger}
          aria-label="テンプレートとして保存"
          side="top"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <Field>
              <FieldLabel>テンプレート名</FieldLabel>
              <Input
                value={name}
                placeholder="週次の定例"
                autoFocus
                onValueChange={setName}
              />
            </Field>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
                キャンセル
              </Button>
              <Button
                tone="primary"
                size="small"
                disabled={name.trim() === ""}
                onClick={() => setOpen(false)}
              >
                保存する
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,zh:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Popover, PopoverContent } from "./ui/popover";

export function Draft() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        存为模板
      </Button>
      <Popover open={open} onOpenChange={setOpen} disablePointerDismissal>
        <PopoverContent
          anchor={trigger}
          aria-label="存为模板"
          side="top"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <Field>
              <FieldLabel>模板名称</FieldLabel>
              <Input
                value={name}
                placeholder="每周例会"
                autoFocus
                onValueChange={setName}
              />
            </Field>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
                放弃
              </Button>
              <Button
                tone="primary"
                size="small"
                disabled={name.trim() === ""}
                onClick={() => setOpen(false)}
              >
                保存
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,en:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Popover, PopoverContent } from "./ui/popover";

export function Draft() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Save as template
      </Button>
      <Popover open={open} onOpenChange={setOpen} disablePointerDismissal>
        <PopoverContent
          anchor={trigger}
          aria-label="Save as template"
          side="top"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <Field>
              <FieldLabel>Template name</FieldLabel>
              <Input
                value={name}
                placeholder="Weekly meeting"
                autoFocus
                onValueChange={setName}
              />
            </Field>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                tone="primary"
                size="small"
                disabled={name.trim() === ""}
                onClick={() => setOpen(false)}
              >
                Save
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,key:`popover.code.draft`},needs:{parts:[`button`,`field`,`input`],packages:[]},title:e.draft,note:e.draftNote,of:Z}),(0,V.jsx)(D,{id:`from-menu`,code:{ja:`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { Popover, PopoverContent } from "./ui/popover";

export function FromMenu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          操作
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            コメントを付ける
          </MenuItem>
        </MenuContent>
      </Menu>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="コメント"
          align="start"
          initialFocus
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>コメント</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              メニューから開いた場合も、フォーカスはこのパネルへ移ります。
            </span>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,zh:`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { Popover, PopoverContent } from "./ui/popover";

export function FromMenu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          操作
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            添加评论
          </MenuItem>
        </MenuContent>
      </Menu>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="评论"
          align="start"
          initialFocus
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>评论</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              从菜单打开时，焦点也会移到这个面板。
            </span>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,en:`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { Popover, PopoverContent } from "./ui/popover";

export function FromMenu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          Actions
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            Add a comment
          </MenuItem>
        </MenuContent>
      </Menu>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="Comment"
          align="start"
          initialFocus
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>Comment</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              Focus lands right here after the menu closes.
            </span>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,key:`popover.code.from-menu`},needs:{parts:[`button`,`icon`,`menu`],packages:[]},title:e.menu,note:e.menuNote,of:Q}),(0,V.jsx)(D,{id:`at-text`,code:{ja:`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent } from "./ui/popover";
import { useRoundSelection } from "./ui/round-selection";

export function AtText() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<VirtualElement | null>(null);
  const text = useRef<HTMLParagraphElement>(null);
  useRoundSelection(text, { held: open });
  const place = () => {
    const selection = document.getSelection();
    if (
      selection === null ||
      selection.isCollapsed ||
      !text.current?.contains(selection.anchorNode)
    ) {
      setOpen(false);
      return;
    }
    const range = selection.getRangeAt(0).cloneRange();
    anchor.current = {
      getBoundingClientRect: () => range.getBoundingClientRect(),
      getClientRects: () => range.getClientRects(),
      contextElement: text.current,
    };
    setOpen(true);
  };
  return (
    <>
      <p
        ref={text}
        onPointerUp={place}
        onKeyUp={(event) => event.key.startsWith("Arrow") && place()}
        style={{
          maxWidth: 560,
          margin: 0,
          lineHeight: "var(--leading-subtitle)",
        }}
      >
        見積もりは、利用者40名、契約1年を前提に作り直すことになりました。導入は4月の第2週から始め、最初の2週間は営業部だけで使います。テキストを選択すると、その位置にツールバーが表示されます。
      </p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={() => anchor.current}
          aria-label="選んだ文字"
          side="top"
          sideOffset={8}
        >
          <div style={{ display: "flex", gap: "var(--control-gap)" }}>
            <IconButton
              label="太字"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Bold} />
            </IconButton>
            <IconButton
              label="ハイライト"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Highlighter} />
            </IconButton>
            <IconButton
              label="コメント"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={MessageSquare} />
            </IconButton>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,zh:`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent } from "./ui/popover";
import { useRoundSelection } from "./ui/round-selection";

export function AtText() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<VirtualElement | null>(null);
  const text = useRef<HTMLParagraphElement>(null);
  useRoundSelection(text, { held: open });
  const place = () => {
    const selection = document.getSelection();
    if (
      selection === null ||
      selection.isCollapsed ||
      !text.current?.contains(selection.anchorNode)
    ) {
      setOpen(false);
      return;
    }
    const range = selection.getRangeAt(0).cloneRange();
    anchor.current = {
      getBoundingClientRect: () => range.getBoundingClientRect(),
      getClientRects: () => range.getClientRects(),
      contextElement: text.current,
    };
    setOpen(true);
  };
  return (
    <>
      <p
        ref={text}
        onPointerUp={place}
        onKeyUp={(event) => event.key.startsWith("Arrow") && place()}
        style={{
          maxWidth: 560,
          margin: 0,
          lineHeight: "var(--leading-subtitle)",
        }}
      >
        报价单按 40 个账号、一年合同期重新出一版。4
        月第二周上线，前两周先在销售部试用。试着选中这里的一段文字，上方就会弹出操作面板。
      </p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={() => anchor.current}
          aria-label="选中的文字"
          side="top"
          sideOffset={8}
        >
          <div style={{ display: "flex", gap: "var(--control-gap)" }}>
            <IconButton
              label="粗体"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Bold} />
            </IconButton>
            <IconButton
              label="高亮"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Highlighter} />
            </IconButton>
            <IconButton
              label="评论"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={MessageSquare} />
            </IconButton>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,en:`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent } from "./ui/popover";
import { useRoundSelection } from "./ui/round-selection";

export function AtText() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<VirtualElement | null>(null);
  const text = useRef<HTMLParagraphElement>(null);
  useRoundSelection(text, { held: open });
  const place = () => {
    const selection = document.getSelection();
    if (
      selection === null ||
      selection.isCollapsed ||
      !text.current?.contains(selection.anchorNode)
    ) {
      setOpen(false);
      return;
    }
    const range = selection.getRangeAt(0).cloneRange();
    anchor.current = {
      getBoundingClientRect: () => range.getBoundingClientRect(),
      getClientRects: () => range.getClientRects(),
      contextElement: text.current,
    };
    setOpen(true);
  };
  return (
    <>
      <p
        ref={text}
        onPointerUp={place}
        onKeyUp={(event) => event.key.startsWith("Arrow") && place()}
        style={{
          maxWidth: 560,
          margin: 0,
          lineHeight: "var(--leading-subtitle)",
        }}
      >
        We’ll update the quote for 40 users on a one-year contract. Rollout
        starts the second week of April, beginning with Sales for the first two
        weeks. Highlight any text here to try the formatting toolbar.
      </p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={() => anchor.current}
          aria-label="Selected text"
          side="top"
          sideOffset={8}
        >
          <div style={{ display: "flex", gap: "var(--control-gap)" }}>
            <IconButton
              label="Bold"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Bold} />
            </IconButton>
            <IconButton
              label="Highlight"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Highlighter} />
            </IconButton>
            <IconButton
              label="Comment"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={MessageSquare} />
            </IconButton>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,key:`popover.code.at-text`},needs:{parts:[`button`,`icon`,`round-selection`],packages:[]},title:e.text,note:e.textNote,of:$})]})}export{ee as default,H as meta,U as texts};