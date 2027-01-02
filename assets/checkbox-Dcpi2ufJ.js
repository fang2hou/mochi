import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{An as t,Au as n,Id as r,Ji as i,b as a,jn as o,kn as s,qi as c,y as l}from"./index-CvS4EB5i.js";var u=e(r(),1),d=n(),f={title:{ja:`チェックボックス`,zh:`复选框`,en:`Checkbox`},group:`choices`},p=i({ja:{basic:`基本`,checked:`選択済み`,mixed:`一部選択`,withDescription:`説明文付き`,disabledText:`無効な項目`,statesNote:``,invalid:`エラー`,disabled:`無効`,choose:`選択する`,all:`すべて選択`,agree:`同意する`,withText:`ラベル付き`,withTextNote:`ラベルをクリックしても切り替わります。`,before:`開始前に通知する`,beforeNote:`開始の10分前に、メールとアプリの両方へ届きます`,others:`参加者にも通知する`,keep:`録音を保存する`,scene:`すべて選択`,sceneNote:`親のチェックボックスで全選択と全解除を切り替え、一部だけ選ばれているときは中間状態を表示します。`,contents:`書き出す内容`,points:`要点`,page1:`1ページ`,decisions:`決定事項とタスク`,page2:`2ページ`,transcript:`文字起こし`,page24:`24ページ`},zh:{basic:`基本用法`,checked:`已选中`,mixed:`半选`,withDescription:`带说明`,disabledText:`禁用选项`,statesNote:``,invalid:`校验未通过`,disabled:`禁用`,choose:`选择`,all:`全选`,agree:`同意`,withText:`带文字`,withTextNote:`点击文字也能勾选或取消。`,before:`会议开始前提醒我`,beforeNote:`会前 10 分钟发送邮件和应用内通知`,others:`同时提醒参会人`,keep:`保存录音`,scene:`导出内容`,sceneNote:`第一项可全选或全部取消；只勾选部分子项时显示为半选。`,contents:`导出的内容`,points:`要点`,page1:`1 页`,decisions:`定下来的事和待办`,page2:`2 页`,transcript:`逐字记录`,page24:`24 页`},en:{basic:`Basic`,checked:`Checked`,mixed:`Indeterminate`,withDescription:`With description`,disabledText:`Disabled with label`,statesNote:``,invalid:`Invalid`,disabled:`Disabled`,choose:`Select`,all:`Select all`,agree:`Agree`,withText:`With label`,withTextNote:`Click the label or the box to toggle.`,before:`Remind me before the meeting`,beforeNote:`10 minutes before, by email and in the app`,others:`Remind everyone invited`,keep:`Keep the recording`,scene:`Select all`,sceneNote:`The top checkbox toggles every item and shows an indeterminate state when only some are selected.`,contents:`Select all`,points:`Key points`,page1:`1 page`,decisions:`Decisions and follow-ups`,page2:`2 pages`,transcript:`Transcript`,page24:`24 pages`}},`checkbox.texts`);function m(){let e=c(p);return(0,d.jsx)(t,{label:e.choose})}function h(){let e=c(p);return(0,d.jsx)(t,{label:e.choose,defaultChecked:!0})}function g(){let e=c(p);return(0,d.jsx)(t,{label:e.all,indeterminate:!0})}function _(){let e=c(p);return(0,d.jsx)(t,{label:e.agree,"data-invalid":``})}function v(){let e=c(p);return(0,d.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-8)`},children:[(0,d.jsx)(t,{label:e.choose,disabled:!0}),(0,d.jsx)(t,{label:e.choose,disabled:!0,defaultChecked:!0}),(0,d.jsx)(t,{label:e.all,disabled:!0,indeterminate:!0})]})}function y(){let e=c(p);return(0,d.jsx)(s,{control:(0,d.jsx)(t,{defaultChecked:!0}),children:e.before})}function b(){let e=c(p);return(0,d.jsx)(s,{control:(0,d.jsx)(t,{}),description:e.beforeNote,children:e.others})}function x(){let e=c(p);return(0,d.jsx)(s,{control:(0,d.jsx)(t,{disabled:!0}),children:e.keep})}function S(){let e=c(p),[n,r]=(0,u.useState)([`summary`]);return(0,d.jsxs)(o,{"aria-label":e.contents,value:n,onValueChange:r,allValues:[`summary`,`decisions`,`transcript`],style:{width:320},children:[(0,d.jsx)(s,{control:(0,d.jsx)(t,{parent:!0}),children:(0,d.jsx)(`strong`,{children:e.all})}),(0,d.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--space-4)`,paddingInlineStart:`var(--space-12)`},children:[(0,d.jsx)(s,{control:(0,d.jsx)(t,{name:`summary`,value:`summary`}),description:e.page1,children:e.points}),(0,d.jsx)(s,{control:(0,d.jsx)(t,{name:`decisions`,value:`decisions`}),description:e.page2,children:e.decisions}),(0,d.jsx)(s,{control:(0,d.jsx)(t,{name:`transcript`,value:`transcript`}),description:e.page24,children:e.transcript})]})]})}function C(){let e=c(p);return(0,d.jsxs)(a,{children:[(0,d.jsx)(l,{id:`basic`,code:{ja:`import { Checkbox } from "./ui/checkbox";

export function Basic() {
  return <Checkbox label="選択する" />;
}`,zh:`import { Checkbox } from "./ui/checkbox";

export function Basic() {
  return <Checkbox label="选择" />;
}`,en:`import { Checkbox } from "./ui/checkbox";

export function Basic() {
  return <Checkbox label="Select" />;
}`,key:`checkbox.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.statesNote,of:m}),(0,d.jsx)(l,{id:`checked`,code:{ja:`import { Checkbox } from "./ui/checkbox";

export function Checked() {
  return <Checkbox label="選択する" defaultChecked />;
}`,zh:`import { Checkbox } from "./ui/checkbox";

export function Checked() {
  return <Checkbox label="选择" defaultChecked />;
}`,en:`import { Checkbox } from "./ui/checkbox";

export function Checked() {
  return <Checkbox label="Select" defaultChecked />;
}`,key:`checkbox.code.checked`},needs:{parts:[],packages:[]},title:e.checked,of:h}),(0,d.jsx)(l,{id:`indeterminate`,code:{ja:`import { Checkbox } from "./ui/checkbox";

export function Indeterminate() {
  return <Checkbox label="すべて選択" indeterminate />;
}`,zh:`import { Checkbox } from "./ui/checkbox";

export function Indeterminate() {
  return <Checkbox label="全选" indeterminate />;
}`,en:`import { Checkbox } from "./ui/checkbox";

export function Indeterminate() {
  return <Checkbox label="Select all" indeterminate />;
}`,key:`checkbox.code.indeterminate`},needs:{parts:[],packages:[]},title:e.mixed,of:g}),(0,d.jsx)(l,{id:`invalid`,code:{ja:`import { Checkbox } from "./ui/checkbox";

export function Invalid() {
  return <Checkbox label="同意する" data-invalid="" />;
}`,zh:`import { Checkbox } from "./ui/checkbox";

export function Invalid() {
  return <Checkbox label="同意" data-invalid="" />;
}`,en:`import { Checkbox } from "./ui/checkbox";

export function Invalid() {
  return <Checkbox label="Agree" data-invalid="" />;
}`,key:`checkbox.code.invalid`},needs:{parts:[],packages:[]},title:e.invalid,of:_}),(0,d.jsx)(l,{id:`disabled`,code:{ja:`import { Checkbox } from "./ui/checkbox";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Checkbox label="選択する" disabled />
      <Checkbox label="選択する" disabled defaultChecked />
      <Checkbox label="すべて選択" disabled indeterminate />
    </div>
  );
}`,zh:`import { Checkbox } from "./ui/checkbox";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Checkbox label="选择" disabled />
      <Checkbox label="选择" disabled defaultChecked />
      <Checkbox label="全选" disabled indeterminate />
    </div>
  );
}`,en:`import { Checkbox } from "./ui/checkbox";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Checkbox label="Select" disabled />
      <Checkbox label="Select" disabled defaultChecked />
      <Checkbox label="Select all" disabled indeterminate />
    </div>
  );
}`,key:`checkbox.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:v}),(0,d.jsx)(l,{id:`with-text`,code:{ja:`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function WithText() {
  return (
    <FormControlLabel control={<Checkbox defaultChecked />}>
      開始前に通知する
    </FormControlLabel>
  );
}`,zh:`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function WithText() {
  return (
    <FormControlLabel control={<Checkbox defaultChecked />}>
      会议开始前提醒我
    </FormControlLabel>
  );
}`,en:`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function WithText() {
  return (
    <FormControlLabel control={<Checkbox defaultChecked />}>
      Remind me before the meeting
    </FormControlLabel>
  );
}`,key:`checkbox.code.with-text`},needs:{parts:[`form-control-label`],packages:[]},title:e.withText,note:e.withTextNote,of:y}),(0,d.jsx)(l,{id:`with-description`,code:{ja:`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function WithDescription() {
  return (
    <FormControlLabel
      control={<Checkbox />}
      description="開始の10分前に、メールとアプリの両方へ届きます"
    >
      参加者にも通知する
    </FormControlLabel>
  );
}`,zh:`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function WithDescription() {
  return (
    <FormControlLabel
      control={<Checkbox />}
      description="会前 10 分钟发送邮件和应用内通知"
    >
      同时提醒参会人
    </FormControlLabel>
  );
}`,en:`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function WithDescription() {
  return (
    <FormControlLabel
      control={<Checkbox />}
      description="10 minutes before, by email and in the app"
    >
      Remind everyone invited
    </FormControlLabel>
  );
}`,key:`checkbox.code.with-description`},needs:{parts:[`form-control-label`],packages:[]},title:e.withDescription,of:b}),(0,d.jsx)(l,{id:`disabled-with-text`,code:{ja:`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function DisabledWithText() {
  return (
    <FormControlLabel control={<Checkbox disabled />}>
      録音を保存する
    </FormControlLabel>
  );
}`,zh:`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function DisabledWithText() {
  return (
    <FormControlLabel control={<Checkbox disabled />}>
      保存录音
    </FormControlLabel>
  );
}`,en:`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function DisabledWithText() {
  return (
    <FormControlLabel control={<Checkbox disabled />}>
      Keep the recording
    </FormControlLabel>
  );
}`,key:`checkbox.code.disabled-with-text`},needs:{parts:[`form-control-label`],packages:[]},title:e.disabledText,of:x}),(0,d.jsx)(l,{id:`export-contents`,code:{ja:`import { useState } from "react";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function ExportContents() {
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <CheckboxGroup
      aria-label="書き出す内容"
      value={chosen}
      onValueChange={setChosen}
      allValues={["summary", "decisions", "transcript"]}
      style={{ width: 320 }}
    >
      <FormControlLabel control={<Checkbox parent />}>
        <strong>すべて選択</strong>
      </FormControlLabel>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)",
          paddingInlineStart: "var(--space-12)",
        }}
      >
        <FormControlLabel
          control={<Checkbox name="summary" value="summary" />}
          description="1ページ"
        >
          要点
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="decisions" value="decisions" />}
          description="2ページ"
        >
          決定事項とタスク
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="transcript" value="transcript" />}
          description="24ページ"
        >
          文字起こし
        </FormControlLabel>
      </div>
    </CheckboxGroup>
  );
}`,zh:`import { useState } from "react";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function ExportContents() {
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <CheckboxGroup
      aria-label="导出的内容"
      value={chosen}
      onValueChange={setChosen}
      allValues={["summary", "decisions", "transcript"]}
      style={{ width: 320 }}
    >
      <FormControlLabel control={<Checkbox parent />}>
        <strong>全选</strong>
      </FormControlLabel>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)",
          paddingInlineStart: "var(--space-12)",
        }}
      >
        <FormControlLabel
          control={<Checkbox name="summary" value="summary" />}
          description="1 页"
        >
          要点
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="decisions" value="decisions" />}
          description="2 页"
        >
          定下来的事和待办
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="transcript" value="transcript" />}
          description="24 页"
        >
          逐字记录
        </FormControlLabel>
      </div>
    </CheckboxGroup>
  );
}`,en:`import { useState } from "react";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function ExportContents() {
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <CheckboxGroup
      aria-label="Select all"
      value={chosen}
      onValueChange={setChosen}
      allValues={["summary", "decisions", "transcript"]}
      style={{ width: 320 }}
    >
      <FormControlLabel control={<Checkbox parent />}>
        <strong>Select all</strong>
      </FormControlLabel>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)",
          paddingInlineStart: "var(--space-12)",
        }}
      >
        <FormControlLabel
          control={<Checkbox name="summary" value="summary" />}
          description="1 page"
        >
          Key points
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="decisions" value="decisions" />}
          description="2 pages"
        >
          Decisions and follow-ups
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="transcript" value="transcript" />}
          description="24 pages"
        >
          Transcript
        </FormControlLabel>
      </div>
    </CheckboxGroup>
  );
}`,key:`checkbox.code.export-contents`},needs:{parts:[`form-control-label`],packages:[]},title:e.scene,note:e.sceneNote,of:S})]})}export{C as default,f as meta,p as texts};