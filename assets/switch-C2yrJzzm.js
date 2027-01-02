import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Jd as t,On as n,Qi as r,S as i,Zi as a,b as o,fu as s,ut as c,x as l}from"./index-DU5dCm-t.js";var u=e(t(),1),d=s(),f={title:{ja:`スイッチ`,zh:`开关`,en:`Switch`},group:`choices`},p=r({ja:{basic:`基本`,sizeTitle:`サイズ`,readOnly:`読み取り専用`,withText:`ラベルと説明文`,sizes:`サイズと状態`,sizesNote:``,notices:`通知`,disabled:`無効`,scene:`会議の設定`,transcript:`文字起こし`,transcriptNote:`発言をリアルタイムでテキストにします`,mail:`要約メール`,mailNote:`会議の終了後に要点をメールで送ります`,share:`外部との共有`,shareNote:`管理者の許可が必要です`},zh:{basic:`基本用法`,sizeTitle:`尺寸`,readOnly:`只读`,withText:`带说明`,sizes:`尺寸与状态`,sizesNote:``,notices:`通知`,disabled:`禁用`,scene:`会议设置`,transcript:`实时转写`,transcriptNote:`发言内容实时转为文字`,mail:`摘要邮件`,mailNote:`会议结束后自动把要点发到邮箱`,share:`对外分享`,shareNote:`需管理员开启后才能使用`},en:{basic:`Basic`,sizeTitle:`Sizes`,readOnly:`Read-only`,withText:`With label`,sizes:`Sizes and states`,sizesNote:``,notices:`Notifications`,disabled:`Disabled`,scene:`Meeting settings`,transcript:`Live transcript`,transcriptNote:`Transcribes the conversation in real time`,mail:`Email summary`,mailNote:`Emails key takeaways once the meeting ends`,share:`External sharing`,shareNote:`Available once an admin allows it`}},`switch.texts`);function m(){let e=a(p),[t,n]=(0,u.useState)(!0);return(0,d.jsx)(c,{label:e.notices,checked:t,onCheckedChange:n})}function h(){let e=a(p);return(0,d.jsxs)(i,{by:`size`,children:[(0,d.jsx)(c,{label:e.notices,size:`regular`,defaultChecked:!0}),(0,d.jsx)(c,{label:e.notices,size:`small`,defaultChecked:!0})]})}function g(){let e=a(p);return(0,d.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-6)`},children:[(0,d.jsx)(c,{label:e.notices,disabled:!0}),(0,d.jsx)(c,{label:e.notices,disabled:!0,defaultChecked:!0})]})}function _(){let e=a(p);return(0,d.jsx)(c,{label:e.notices,readOnly:!0,defaultChecked:!0})}function v(){let e=a(p);return(0,d.jsx)(n,{control:(0,d.jsx)(c,{}),description:e.mailNote,children:e.mail})}function y(){let e=a(p);return(0,d.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:420},children:[(0,d.jsx)(n,{controlAtEnd:!0,control:(0,d.jsx)(c,{defaultChecked:!0}),description:e.transcriptNote,children:e.transcript}),(0,d.jsx)(n,{controlAtEnd:!0,control:(0,d.jsx)(c,{}),description:e.mailNote,children:e.mail}),(0,d.jsx)(n,{controlAtEnd:!0,control:(0,d.jsx)(c,{disabled:!0}),description:e.shareNote,children:e.share})]})}function b(){let e=a(p);return(0,d.jsxs)(l,{children:[(0,d.jsx)(o,{id:`basic`,code:{ja:`import { useState } from "react";
import { Switch } from "./ui/switch";

export function Basic() {
  const [on, setOn] = useState(true);
  return <Switch label="通知" checked={on} onCheckedChange={setOn} />;
}`,zh:`import { useState } from "react";
import { Switch } from "./ui/switch";

export function Basic() {
  const [on, setOn] = useState(true);
  return <Switch label="通知" checked={on} onCheckedChange={setOn} />;
}`,en:`import { useState } from "react";
import { Switch } from "./ui/switch";

export function Basic() {
  const [on, setOn] = useState(true);
  return <Switch label="Notifications" checked={on} onCheckedChange={setOn} />;
}`,key:`switch.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:m}),(0,d.jsx)(o,{id:`sizes`,code:{ja:`import { Switch } from "./ui/switch";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Switch label="通知" size="regular" defaultChecked />
      <Switch label="通知" size="small" defaultChecked />
    </div>
  );
}`,zh:`import { Switch } from "./ui/switch";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Switch label="通知" size="regular" defaultChecked />
      <Switch label="通知" size="small" defaultChecked />
    </div>
  );
}`,en:`import { Switch } from "./ui/switch";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Switch label="Notifications" size="regular" defaultChecked />
      <Switch label="Notifications" size="small" defaultChecked />
    </div>
  );
}`,key:`switch.code.sizes`},needs:{parts:[],packages:[]},title:e.sizeTitle,note:e.sizesNote,of:h}),(0,d.jsx)(o,{id:`disabled`,code:{ja:`import { Switch } from "./ui/switch";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label="通知" disabled />
      <Switch label="通知" disabled defaultChecked />
    </div>
  );
}`,zh:`import { Switch } from "./ui/switch";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label="通知" disabled />
      <Switch label="通知" disabled defaultChecked />
    </div>
  );
}`,en:`import { Switch } from "./ui/switch";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label="Notifications" disabled />
      <Switch label="Notifications" disabled defaultChecked />
    </div>
  );
}`,key:`switch.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:g}),(0,d.jsx)(o,{id:`read-only`,code:{ja:`import { Switch } from "./ui/switch";

export function ReadOnly() {
  return <Switch label="通知" readOnly defaultChecked />;
}`,zh:`import { Switch } from "./ui/switch";

export function ReadOnly() {
  return <Switch label="通知" readOnly defaultChecked />;
}`,en:`import { Switch } from "./ui/switch";

export function ReadOnly() {
  return <Switch label="Notifications" readOnly defaultChecked />;
}`,key:`switch.code.read-only`},needs:{parts:[],packages:[]},title:e.readOnly,of:_}),(0,d.jsx)(o,{id:`with-text`,code:{ja:`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function WithText() {
  return (
    <FormControlLabel
      control={<Switch />}
      description="会議の終了後に要点をメールで送ります"
    >
      要約メール
    </FormControlLabel>
  );
}`,zh:`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function WithText() {
  return (
    <FormControlLabel
      control={<Switch />}
      description="会议结束后自动把要点发到邮箱"
    >
      摘要邮件
    </FormControlLabel>
  );
}`,en:`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function WithText() {
  return (
    <FormControlLabel
      control={<Switch />}
      description="Emails key takeaways once the meeting ends"
    >
      Email summary
    </FormControlLabel>
  );
}`,key:`switch.code.with-text`},needs:{parts:[`form-control-label`],packages:[]},title:e.withText,of:v}),(0,d.jsx)(o,{id:`meeting-settings`,code:{ja:`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function MeetingSettings() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <FormControlLabel
        controlAtEnd
        control={<Switch defaultChecked />}
        description="発言をリアルタイムでテキストにします"
      >
        文字起こし
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch />}
        description="会議の終了後に要点をメールで送ります"
      >
        要約メール
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch disabled />}
        description="管理者の許可が必要です"
      >
        外部との共有
      </FormControlLabel>
    </div>
  );
}`,zh:`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function MeetingSettings() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <FormControlLabel
        controlAtEnd
        control={<Switch defaultChecked />}
        description="发言内容实时转为文字"
      >
        实时转写
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch />}
        description="会议结束后自动把要点发到邮箱"
      >
        摘要邮件
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch disabled />}
        description="需管理员开启后才能使用"
      >
        对外分享
      </FormControlLabel>
    </div>
  );
}`,en:`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function MeetingSettings() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <FormControlLabel
        controlAtEnd
        control={<Switch defaultChecked />}
        description="Transcribes the conversation in real time"
      >
        Live transcript
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch />}
        description="Emails key takeaways once the meeting ends"
      >
        Email summary
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch disabled />}
        description="Available once an admin allows it"
      >
        External sharing
      </FormControlLabel>
    </div>
  );
}`,key:`switch.code.meeting-settings`},needs:{parts:[`form-control-label`],packages:[]},title:e.scene,of:y})]})}export{b as default,f as meta,p as texts};