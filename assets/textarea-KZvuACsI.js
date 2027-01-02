import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$l as t,Ji as n,Wd as r,Wn as i,Yi as a,b as o,lu as s,x as c}from"./index-CM4ERr-A.js";var l=e(r(),1),u=s(),d={title:{ja:`テキストエリア`,zh:`多行输入框`,en:`Textarea`},group:`fields`},f=a({ja:{basic:`基本`,memo:`先方は来月の導入を希望している。
見積もりは2案で提出し、保守の範囲を分けて書く。
次回は開発チームも同席する。`,grows:`最大行数の指定`,growsNote:`maxRows まで伸び、超えた分はスクロールで表示します。`,fromOne:`1行から伸びる`,note:`メモ`,notePlaceholder:`気づいたことを入力`,short:`ひとこと`,oneLine:`資料の差し替え版を金曜までに共有します。`,minutes:`議事メモ`,invalid:`エラー`,reason:`理由`,undecided:`未定`,readOnly:`読み取り専用`,lastNotes:`前回のメモ`,disabled:`無効`,locked:`会議が終わると書き込めます。`,scene:`コメント投稿`,sceneNote:`⌘ + Enter で送信します。`,comment:`コメント`,write:`コメントを書く`,send:`送信`,none:`まだコメントはありません`,left:e=>`残り${e}字`},zh:{basic:`基本用法`,memo:`对方希望下个月上线。
报价给两个方案，维护范围单独写清楚。
下次开发团队也一起参加。`,grows:`自适应高度`,growsNote:`超过最大行数后变为框内滚动。`,fromOne:`初始单行`,note:`备忘`,notePlaceholder:`写下要点或待办`,short:`一句话`,oneLine:`默认显示一行，内容多了自动变高。`,minutes:`会议记录`,invalid:`校验未通过`,reason:`修改原因`,undecided:`待定`,readOnly:`只读`,lastNotes:`上次会议记录`,disabled:`禁用`,locked:`会议结束后可填写。`,scene:`发表评论`,sceneNote:`按 ⌘ + Enter 发送。`,comment:`评论`,write:`写评论`,send:`发送`,none:`还没有评论`,left:e=>`还可以输入 ${e} 字`},en:{basic:`Basic`,memo:`They want to launch next month.
Send two quote options and break out maintenance separately.
Include engineering in the next sync.`,grows:`Auto-resize`,growsNote:`The field grows as you type up to maxRows, then scrolls.`,fromOne:`Single-line start`,note:`Notes`,notePlaceholder:`Jot down a note`,short:`Short message`,oneLine:`Starts at one row and expands as you type.`,minutes:`Meeting notes`,invalid:`Invalid`,reason:`Reason`,undecided:`TBD`,readOnly:`Read-only`,lastNotes:`Previous notes`,disabled:`Disabled`,locked:`Available once the meeting ends.`,scene:`Comment box`,sceneNote:`Press ⌘ + Enter to submit.`,comment:`Comment`,write:`Write a comment`,send:`Send`,none:`No comments yet`,left:e=>`${e} left`}},`textarea.texts`);function p(){let e=n(f);return(0,u.jsx)(i,{"aria-label":e.note,placeholder:e.notePlaceholder,style:{width:440}})}function m(){let e=n(f);return(0,u.jsx)(i,{"aria-label":e.short,minRows:1,maxRows:5,defaultValue:e.oneLine,style:{width:440}})}function h(){let e=n(f);return(0,u.jsx)(i,{"aria-label":e.minutes,maxRows:5,defaultValue:[e.memo,e.memo,e.memo].join(`
`),style:{width:440}})}function g(){let e=n(f);return(0,u.jsx)(i,{"aria-label":e.reason,"aria-invalid":!0,minRows:2,defaultValue:e.undecided,style:{width:440}})}function _(){let e=n(f);return(0,u.jsx)(i,{"aria-label":e.lastNotes,readOnly:!0,minRows:2,defaultValue:e.memo,style:{width:440}})}function v(){let e=n(f);return(0,u.jsx)(i,{"aria-label":e.note,disabled:!0,minRows:2,defaultValue:e.locked,style:{width:440}})}function y(){let e=n(f),[r,a]=(0,l.useState)(``),[o,s]=(0,l.useState)(),c=()=>{r.trim()!==``&&(s(r.trim()),a(``))};return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,width:480},children:[(0,u.jsx)(i,{"aria-label":e.comment,placeholder:e.write,minRows:2,maxRows:8,maxLength:200,value:r,onValueChange:a,onSubmit:c,footer:(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`span`,{className:`ui-tabular`,children:e.left(200-r.length)}),(0,u.jsx)(t,{tone:`primary`,size:`small`,disabled:r.trim()===``,onClick:c,children:e.send})]})}),(0,u.jsx)(`p`,{"aria-live":`polite`,style:{margin:0,padding:`0 var(--space-6)`,color:`var(--color-text-2)`,fontSize:`var(--text-note)`,whiteSpace:`pre-wrap`},children:o??e.none})]})}function b(){let e=n(f);return(0,u.jsxs)(c,{children:[(0,u.jsx)(o,{id:`basic`,code:{ja:`import { Textarea } from "./ui/textarea";

export function Basic() {
  return (
    <Textarea
      aria-label="メモ"
      placeholder="気づいたことを入力"
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function Basic() {
  return (
    <Textarea
      aria-label="备忘"
      placeholder="写下要点或待办"
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function Basic() {
  return (
    <Textarea
      aria-label="Notes"
      placeholder="Jot down a note"
      style={{ width: 440 }}
    />
  );
}`,key:`textarea.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:p}),(0,u.jsx)(o,{id:`from-one-row`,code:{ja:`import { Textarea } from "./ui/textarea";

export function FromOneRow() {
  return (
    <Textarea
      aria-label="ひとこと"
      minRows={1}
      maxRows={5}
      defaultValue="資料の差し替え版を金曜までに共有します。"
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function FromOneRow() {
  return (
    <Textarea
      aria-label="一句话"
      minRows={1}
      maxRows={5}
      defaultValue="默认显示一行，内容多了自动变高。"
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function FromOneRow() {
  return (
    <Textarea
      aria-label="Short message"
      minRows={1}
      maxRows={5}
      defaultValue="Starts at one row and expands as you type."
      style={{ width: 440 }}
    />
  );
}`,key:`textarea.code.from-one-row`},needs:{parts:[],packages:[]},title:e.fromOne,of:m}),(0,u.jsx)(o,{id:`scrolling`,code:{ja:`import { Textarea } from "./ui/textarea";

export function Scrolling() {
  return (
    <Textarea
      aria-label="議事メモ"
      maxRows={5}
      defaultValue={[
        "先方は来月の導入を希望している。\\n見積もりは2案で提出し、保守の範囲を分けて書く。\\n次回は開発チームも同席する。",
        "先方は来月の導入を希望している。\\n見積もりは2案で提出し、保守の範囲を分けて書く。\\n次回は開発チームも同席する。",
        "先方は来月の導入を希望している。\\n見積もりは2案で提出し、保守の範囲を分けて書く。\\n次回は開発チームも同席する。",
      ].join("\\n")}
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function Scrolling() {
  return (
    <Textarea
      aria-label="会议记录"
      maxRows={5}
      defaultValue={[
        "对方希望下个月上线。\\n报价给两个方案，维护范围单独写清楚。\\n下次开发团队也一起参加。",
        "对方希望下个月上线。\\n报价给两个方案，维护范围单独写清楚。\\n下次开发团队也一起参加。",
        "对方希望下个月上线。\\n报价给两个方案，维护范围单独写清楚。\\n下次开发团队也一起参加。",
      ].join("\\n")}
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function Scrolling() {
  return (
    <Textarea
      aria-label="Meeting notes"
      maxRows={5}
      defaultValue={[
        "They want to launch next month.\\nSend two quote options and break out maintenance separately.\\nInclude engineering in the next sync.",
        "They want to launch next month.\\nSend two quote options and break out maintenance separately.\\nInclude engineering in the next sync.",
        "They want to launch next month.\\nSend two quote options and break out maintenance separately.\\nInclude engineering in the next sync.",
      ].join("\\n")}
      style={{ width: 440 }}
    />
  );
}`,key:`textarea.code.scrolling`},needs:{parts:[],packages:[]},title:e.grows,note:e.growsNote,of:h}),(0,u.jsx)(o,{id:`invalid`,code:{ja:`import { Textarea } from "./ui/textarea";

export function Invalid() {
  return (
    <Textarea
      aria-label="理由"
      aria-invalid
      minRows={2}
      defaultValue="未定"
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function Invalid() {
  return (
    <Textarea
      aria-label="修改原因"
      aria-invalid
      minRows={2}
      defaultValue="待定"
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function Invalid() {
  return (
    <Textarea
      aria-label="Reason"
      aria-invalid
      minRows={2}
      defaultValue="TBD"
      style={{ width: 440 }}
    />
  );
}`,key:`textarea.code.invalid`},needs:{parts:[],packages:[]},title:e.invalid,of:g}),(0,u.jsx)(o,{id:`read-only`,code:{ja:`import { Textarea } from "./ui/textarea";

export function ReadOnly() {
  return (
    <Textarea
      aria-label="前回のメモ"
      readOnly
      minRows={2}
      defaultValue={
        "先方は来月の導入を希望している。\\n見積もりは2案で提出し、保守の範囲を分けて書く。\\n次回は開発チームも同席する。"
      }
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function ReadOnly() {
  return (
    <Textarea
      aria-label="上次会议记录"
      readOnly
      minRows={2}
      defaultValue={
        "对方希望下个月上线。\\n报价给两个方案，维护范围单独写清楚。\\n下次开发团队也一起参加。"
      }
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function ReadOnly() {
  return (
    <Textarea
      aria-label="Previous notes"
      readOnly
      minRows={2}
      defaultValue={
        "They want to launch next month.\\nSend two quote options and break out maintenance separately.\\nInclude engineering in the next sync."
      }
      style={{ width: 440 }}
    />
  );
}`,key:`textarea.code.read-only`},needs:{parts:[],packages:[]},title:e.readOnly,of:_}),(0,u.jsx)(o,{id:`disabled`,code:{ja:`import { Textarea } from "./ui/textarea";

export function Disabled() {
  return (
    <Textarea
      aria-label="メモ"
      disabled
      minRows={2}
      defaultValue="会議が終わると書き込めます。"
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function Disabled() {
  return (
    <Textarea
      aria-label="备忘"
      disabled
      minRows={2}
      defaultValue="会议结束后可填写。"
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function Disabled() {
  return (
    <Textarea
      aria-label="Notes"
      disabled
      minRows={2}
      defaultValue="Available once the meeting ends."
      style={{ width: 440 }}
    />
  );
}`,key:`textarea.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:v}),(0,u.jsx)(o,{id:`commenting`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

export function Commenting() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 480 }}>
      <Textarea
        aria-label="コメント"
        placeholder="コメントを書く"
        minRows={2}
        maxRows={8}
        maxLength={200}
        value={text}
        onValueChange={setText}
        onSubmit={send}
        footer={
          <>
            <span className="ui-tabular">{\`残り\${200 - text.length}字\`}</span>
            <Button
              tone="primary"
              size="small"
              disabled={text.trim() === ""}
              onClick={send}
            >
              送信
            </Button>
          </>
        }
      />
      <p
        aria-live="polite"
        style={{
          margin: 0,
          padding: "0 var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          whiteSpace: "pre-wrap",
        }}
      >
        {sent ?? "まだコメントはありません"}
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

export function Commenting() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 480 }}>
      <Textarea
        aria-label="评论"
        placeholder="写评论"
        minRows={2}
        maxRows={8}
        maxLength={200}
        value={text}
        onValueChange={setText}
        onSubmit={send}
        footer={
          <>
            <span className="ui-tabular">{\`还可以输入 \${200 - text.length} 字\`}</span>
            <Button
              tone="primary"
              size="small"
              disabled={text.trim() === ""}
              onClick={send}
            >
              发送
            </Button>
          </>
        }
      />
      <p
        aria-live="polite"
        style={{
          margin: 0,
          padding: "0 var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          whiteSpace: "pre-wrap",
        }}
      >
        {sent ?? "还没有评论"}
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

export function Commenting() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 480 }}>
      <Textarea
        aria-label="Comment"
        placeholder="Write a comment"
        minRows={2}
        maxRows={8}
        maxLength={200}
        value={text}
        onValueChange={setText}
        onSubmit={send}
        footer={
          <>
            <span className="ui-tabular">{\`\${200 - text.length} left\`}</span>
            <Button
              tone="primary"
              size="small"
              disabled={text.trim() === ""}
              onClick={send}
            >
              Send
            </Button>
          </>
        }
      />
      <p
        aria-live="polite"
        style={{
          margin: 0,
          padding: "0 var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          whiteSpace: "pre-wrap",
        }}
      >
        {sent ?? "No comments yet"}
      </p>
    </div>
  );
}`,key:`textarea.code.commenting`},needs:{parts:[`button`],packages:[]},title:e.scene,note:e.sceneNote,of:y})]})}export{b as default,d as meta,f as texts};