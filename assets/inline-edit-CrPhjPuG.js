import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Ji as t,Ld as n,Yi as r,b as i,ju as a,y as o}from"./index-glnm_Mig.js";import{t as s}from"./inline-edit-Bn93GLoa.js";var c=e(n(),1),l=a(),u={title:{ja:`インライン編集`,zh:`行内编辑`,en:`Inline edit`},group:`fields`},d=r({ja:{emptyTitle:`未入力`,hint:`会議名を入力`,click:`クリックして編集`,clickNote:`クリックしても文字の位置はずれません。Enter か外側のクリックで保存し、Esc でキャンセルします。`,title:`タイトル`,wraps:`複数行`,name:`会議名`,kickoff:`新サービスの導入に向けた打ち合わせ`,point:`確認事項`,question:`導入時期と開発チームの役割分担を先方に確認する。既存システムとの連携もあわせて聞いておく。`,selection:`テキストの選択範囲`,selectionNote:``,agenda:`議題`,plans:`来期の体制と採用計画について話し合う`},zh:{emptyTitle:`占位提示`,hint:`输入会议名称`,click:`点击即编辑`,clickNote:`进入编辑时文字位置不会跳动；按 Enter 或点击外部保存，按 Esc 取消。`,title:`标题`,wraps:`多行文本`,name:`会议名称`,kickoff:`新服务上线准备会`,point:`待确认事项`,question:`跟对方确认上线时间和开发分工，顺便问清楚怎么对接现有系统。`,selection:`文本选区`,selectionNote:`选中文字时，高亮背景带圆角。`,agenda:`议题`,plans:`讨论下一季度的分工与招聘计划`},en:{emptyTitle:`Empty`,hint:`Enter meeting title`,click:`Click to edit`,clickNote:`Click to edit in place without shifting layout. Press Enter or click outside to save, or Esc to cancel.`,title:`Title`,wraps:`Multi-line text`,name:`Meeting title`,kickoff:`V2 launch kickoff`,point:`To confirm`,question:`Confirm target launch date, engineering handoff, and integration with existing systems.`,selection:`Selection`,selectionNote:`Text selection gets rounded corners instead of the browser’s default square box.`,agenda:`Topic`,plans:`Review Q3 team structure and open roles`}},`inline-edit.texts`),f={flex:1,margin:0,padding:0,border:0,background:`none`,font:`inherit`,textAlign:`start`,whiteSpace:`pre-wrap`,overflowWrap:`anywhere`,cursor:`text`};function p(){let e=t(d),[n,r]=(0,c.useState)(e.kickoff),[i,a]=(0,c.useState)(!1);return(0,l.jsx)(`div`,{style:{display:`flex`,width:420,fontSize:`var(--text-subtitle)`,lineHeight:`var(--leading-title)`,fontWeight:700},children:i?(0,l.jsx)(s,{label:e.name,initial:n,selectAll:!0,onSave:e=>{a(!1),e.trim()!==``&&r(e.trim())},onCancel:()=>a(!1)}):(0,l.jsx)(`button`,{type:`button`,className:`ui-touch ui-typed`,style:f,onClick:()=>a(!0),children:n})})}function m(){let e=t(d),[n,r]=(0,c.useState)(e.question),[i,a]=(0,c.useState)(!1);return(0,l.jsx)(`div`,{style:{display:`flex`,width:420,lineHeight:`var(--leading-heading)`},children:i?(0,l.jsx)(s,{label:e.point,initial:n,onSave:e=>{a(!1),e.trim()!==``&&r(e.trim())},onCancel:()=>a(!1)}):(0,l.jsx)(`button`,{type:`button`,className:`ui-touch ui-typed`,style:f,onClick:()=>a(!0),children:n})})}function h(){let e=t(d);return(0,l.jsx)(`div`,{style:{display:`flex`,width:420,lineHeight:`var(--leading-heading)`},children:(0,l.jsx)(s,{label:e.name,initial:``,placeholder:e.hint,focusOnMount:!1,saveOnBlur:!1})})}function g(){let e=t(d);return(0,l.jsx)(`div`,{style:{display:`flex`,width:420,lineHeight:`var(--leading-heading)`},children:(0,l.jsx)(s,{label:e.agenda,initial:e.plans,focusOnMount:!1,saveOnBlur:!1})})}function _(){let e=t(d);return(0,l.jsxs)(i,{children:[(0,l.jsx)(o,{id:`title`,code:{ja:`import { useState } from "react";
import { InlineEdit } from "./ui/inline-edit";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Title() {
  const [text, setText] = useState("新サービスの導入に向けた打ち合わせ");
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        fontSize: "var(--text-subtitle)",
        lineHeight: "var(--leading-title)",
        fontWeight: 700,
      }}
    >
      {editing ? (
        <InlineEdit
          label="会議名"
          initial={text}
          selectAll
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch ui-typed"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,zh:`import { useState } from "react";
import { InlineEdit } from "./ui/inline-edit";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Title() {
  const [text, setText] = useState("新服务上线准备会");
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        fontSize: "var(--text-subtitle)",
        lineHeight: "var(--leading-title)",
        fontWeight: 700,
      }}
    >
      {editing ? (
        <InlineEdit
          label="会议名称"
          initial={text}
          selectAll
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch ui-typed"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,en:`import { useState } from "react";
import { InlineEdit } from "./ui/inline-edit";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Title() {
  const [text, setText] = useState("V2 launch kickoff");
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        fontSize: "var(--text-subtitle)",
        lineHeight: "var(--leading-title)",
        fontWeight: 700,
      }}
    >
      {editing ? (
        <InlineEdit
          label="Meeting title"
          initial={text}
          selectAll
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch ui-typed"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,key:`inline-edit.code.title`},needs:{parts:[],packages:[]},title:e.click,note:e.clickNote,of:p}),(0,l.jsx)(o,{id:`wrapping`,code:{ja:`import { useState } from "react";
import { InlineEdit } from "./ui/inline-edit";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Wrapping() {
  const [text, setText] = useState(
    "導入時期と開発チームの役割分担を先方に確認する。既存システムとの連携もあわせて聞いておく。",
  );
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      {editing ? (
        <InlineEdit
          label="確認事項"
          initial={text}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch ui-typed"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,zh:`import { useState } from "react";
import { InlineEdit } from "./ui/inline-edit";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Wrapping() {
  const [text, setText] = useState(
    "跟对方确认上线时间和开发分工，顺便问清楚怎么对接现有系统。",
  );
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      {editing ? (
        <InlineEdit
          label="待确认事项"
          initial={text}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch ui-typed"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,en:`import { useState } from "react";
import { InlineEdit } from "./ui/inline-edit";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Wrapping() {
  const [text, setText] = useState(
    "Confirm target launch date, engineering handoff, and integration with existing systems.",
  );
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      {editing ? (
        <InlineEdit
          label="To confirm"
          initial={text}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch ui-typed"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,key:`inline-edit.code.wrapping`},needs:{parts:[],packages:[]},title:e.wraps,of:m}),(0,l.jsx)(o,{id:`empty`,code:{ja:`import { InlineEdit } from "./ui/inline-edit";

export function Empty() {
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label="会議名"
        initial=""
        placeholder="会議名を入力"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,zh:`import { InlineEdit } from "./ui/inline-edit";

export function Empty() {
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label="会议名称"
        initial=""
        placeholder="输入会议名称"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,en:`import { InlineEdit } from "./ui/inline-edit";

export function Empty() {
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label="Meeting title"
        initial=""
        placeholder="Enter meeting title"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,key:`inline-edit.code.empty`},needs:{parts:[],packages:[]},title:e.emptyTitle,of:h}),(0,l.jsx)(o,{id:`selection`,code:{ja:`import { InlineEdit } from "./ui/inline-edit";

export function Selection() {
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label="議題"
        initial="来期の体制と採用計画について話し合う"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,zh:`import { InlineEdit } from "./ui/inline-edit";

export function Selection() {
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label="议题"
        initial="讨论下一季度的分工与招聘计划"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,en:`import { InlineEdit } from "./ui/inline-edit";

export function Selection() {
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label="Topic"
        initial="Review Q3 team structure and open roles"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,key:`inline-edit.code.selection`},needs:{parts:[],packages:[]},title:e.selection,note:e.selectionNote,of:g})]})}export{_ as default,u as meta,d as texts};