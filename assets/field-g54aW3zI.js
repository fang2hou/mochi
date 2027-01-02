import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{An as t,Cn as n,Jd as r,On as i,Qi as a,Sn as o,Wn as s,Zi as c,b as l,bn as u,dt as d,fu as f,ja as p,kn as m,nu as h,wn as g,x as _,xn as v,zr as y}from"./index-DU5dCm-t.js";import{t as b}from"./number-field-BgCXYnjo.js";var x=e(r(),1),S=f(),C={title:{ja:`フォームフィールド`,zh:`表单项`,en:`Field`},group:`fields`},w=a({ja:{basic:`基本`,optionalField:`任意項目`,disabled:`無効`,oneLine:`説明文とエラー`,oneLineNote:`エラーは説明文の位置に入れ替わって出るため、下の要素がずれません。`,space:`スペース名`,sales:`営業部`,taken:`同じ名前のスペースがあります`,everyone:`メンバー全員に表示されます`,optional:`任意`,display:`表示名`,example:`例：田中`,clear:`エラーを解除`,raise:`エラーを表示`,validation:`バリデーション`,validationNote:`フォーカスが外れたときに検証します。`,postalWrong:`郵便番号は7桁の数字で入力してください`,postalDigits:7,postalExample:`100-0001`,postal:`郵便番号`,postalHelp:`ハイフンはなくてもかまいません`,plan:`契約プラン`,standard:`スタンダード`,planHelp:`管理者のみ変更できます`,scene:`メンバーの招待`,invite:`メンバーを招待`,email:`メールアドレス`,emailWrong:`メールアドレスの形式をご確認ください`,emailHelp:`このアドレスに招待メールを送ります`,role:`権限`,owner:`管理者`,editor:`編集者`,viewer:`閲覧者`,valid:`有効期間`,days:`日`,message:`メッセージ`,addWord:`ひとこと添える`,notices:`通知`,joined:`参加したら通知を受け取る`,copyMe:`招待メールの控えを受け取る`,send:`招待を送る`},zh:{basic:`基本用法`,optionalField:`选填项`,disabled:`禁用`,oneLine:`说明与错误共用一行`,oneLineNote:`错误提示直接替换说明文字，不会挤动下方内容。`,space:`空间名称`,sales:`销售部`,taken:`已存在同名空间`,everyone:`所有成员可见`,optional:`选填`,display:`显示名称`,example:`例如：小林`,clear:`清除错误`,raise:`显示错误`,validation:`失焦校验`,validationNote:``,postalWrong:`请输入 7 位数字邮政编码`,postalDigits:7,postalExample:`100-0001`,postal:`邮政编码`,postalHelp:`连字符可省略`,plan:`套餐`,standard:`标准版`,planHelp:`如需更改，请联系管理员`,scene:`邀请成员`,invite:`邀请成员`,email:`邮箱地址`,emailWrong:`邮箱格式不正确`,emailHelp:`我们会发送邀请邮件`,role:`权限`,owner:`管理员`,editor:`编辑者`,viewer:`查看者`,valid:`有效期`,days:`天`,message:`留言`,addWord:`写一句话`,notices:`通知`,joined:`对方加入后通知我`,copyMe:`抄送一份邀请邮件给我`,send:`发送邀请`},en:{basic:`Basic`,optionalField:`Optional field`,disabled:`Disabled`,oneLine:`Error message`,oneLineNote:`The error crossfades with the help text in place so content below doesn’t shift.`,space:`Workspace name`,sales:`Sales`,taken:`That workspace name is already taken`,everyone:`Visible to all workspace members`,optional:`Optional`,display:`Display name`,example:`e.g., Maya`,clear:`Clear error`,raise:`Trigger error`,validation:`Validation`,validationNote:`This field validates when it loses focus.`,postalWrong:`Enter a valid 7-digit postal code`,postalDigits:7,postalExample:`100-0001`,postal:`Postal code`,postalHelp:`Dashes are optional`,plan:`Plan`,standard:`Standard`,planHelp:`Contact an admin to change plans`,scene:`Member invitation form`,invite:`Invite member`,email:`Email address`,emailWrong:`Enter a valid email address`,emailHelp:`We’ll send an invite link to this address`,role:`Role`,owner:`Admin`,editor:`Editor`,viewer:`Viewer`,valid:`Expires in`,days:`days`,message:`Message`,addWord:`Add a personal note`,notices:`Notifications`,joined:`Notify me when they join`,copyMe:`Send me a copy`,send:`Send invitation`}},`field.texts`);function T(){let e=c(w);return(0,S.jsxs)(u,{style:{width:280},children:[(0,S.jsx)(v,{children:e.space}),(0,S.jsx)(p,{defaultValue:e.sales}),(0,S.jsx)(o,{children:e.everyone})]})}function E(){let e=c(w);return(0,S.jsxs)(u,{style:{width:280},children:[(0,S.jsx)(v,{note:e.optional,children:e.display}),(0,S.jsx)(p,{placeholder:e.example}),(0,S.jsx)(o,{})]})}function D(){let e=c(w),[t,n]=(0,x.useState)(!1);return(0,S.jsxs)(`div`,{style:{display:`grid`,justifyItems:`start`,width:280},children:[(0,S.jsxs)(u,{invalid:t,style:{width:`100%`},children:[(0,S.jsx)(v,{children:e.space}),(0,S.jsx)(p,{defaultValue:e.sales}),(0,S.jsx)(o,{error:t?e.taken:void 0,children:e.everyone})]}),(0,S.jsx)(h,{tone:`ghost`,size:`small`,onClick:()=>n(!t),children:(0,S.jsx)(y,{text:t?e.clear:e.raise,variants:[e.clear,e.raise],align:`center`})})]})}function O(){let e=c(w);return(0,S.jsxs)(u,{validationMode:`onBlur`,validate:t=>{let n=String(t).replace(`-`,``);return/^\d+$/u.test(n)&&n.length===e.postalDigits?null:e.postalWrong},style:{width:280},children:[(0,S.jsx)(v,{children:e.postal}),(0,S.jsx)(p,{inputMode:`numeric`,placeholder:e.postalExample}),(0,S.jsx)(o,{children:e.postalHelp})]})}function k(){let e=c(w);return(0,S.jsxs)(u,{disabled:!0,style:{width:280},children:[(0,S.jsx)(v,{children:e.plan}),(0,S.jsx)(p,{defaultValue:e.standard}),(0,S.jsx)(o,{children:e.planHelp})]})}function A(){let e=c(w),[r,a]=(0,x.useState)(`tanaka@example`),[l,f]=(0,x.useState)(!1),[_,y]=(0,x.useState)(`editor`),C=l&&!/^\S+@\S+\.\S+$/u.test(r);return(0,S.jsxs)(`form`,{noValidate:!0,onSubmit:e=>{e.preventDefault(),f(!0)},style:{display:`grid`,justifyItems:`start`,gap:`var(--space-10)`,width:480},children:[(0,S.jsxs)(n,{style:{width:`100%`},children:[(0,S.jsx)(g,{children:e.invite}),(0,S.jsxs)(u,{invalid:C,children:[(0,S.jsx)(v,{children:e.email}),(0,S.jsx)(p,{type:`email`,value:r,onValueChange:e=>{a(e),f(!1)}}),(0,S.jsx)(o,{error:C?e.emailWrong:void 0,children:e.emailHelp})]}),(0,S.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(200px, 1fr))`,gap:`var(--space-10)`},children:[(0,S.jsxs)(u,{children:[(0,S.jsx)(v,{children:e.role}),(0,S.jsx)(d,{label:e.role,value:_,options:[{value:`owner`,label:e.owner},{value:`editor`,label:e.editor},{value:`viewer`,label:e.viewer}],onValueChange:y})]}),(0,S.jsxs)(u,{children:[(0,S.jsx)(v,{children:e.valid}),(0,S.jsx)(b,{defaultValue:14,min:1,max:90,unit:e.days})]})]}),(0,S.jsxs)(u,{children:[(0,S.jsx)(v,{note:e.optional,children:e.message}),(0,S.jsx)(s,{minRows:2,placeholder:e.addWord})]}),(0,S.jsxs)(t,{defaultValue:[`notice`],"aria-label":e.notices,children:[(0,S.jsx)(i,{control:(0,S.jsx)(m,{name:`notice`,value:`notice`}),children:e.joined}),(0,S.jsx)(i,{control:(0,S.jsx)(m,{name:`copy`,value:`copy`}),children:e.copyMe})]})]}),(0,S.jsx)(h,{tone:`primary`,type:`submit`,children:e.send})]})}function j(){let e=c(w);return(0,S.jsxs)(_,{children:[(0,S.jsx)(l,{id:`basic`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Basic() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>スペース名</FieldLabel>
      <Input defaultValue="営業部" />
      <FieldMessage>メンバー全員に表示されます</FieldMessage>
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Basic() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>空间名称</FieldLabel>
      <Input defaultValue="销售部" />
      <FieldMessage>所有成员可见</FieldMessage>
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Basic() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>Workspace name</FieldLabel>
      <Input defaultValue="Sales" />
      <FieldMessage>Visible to all workspace members</FieldMessage>
    </Field>
  );
}`,key:`field.code.basic`},needs:{parts:[`input`],packages:[]},title:e.basic,of:T}),(0,S.jsx)(l,{id:`optional`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Optional() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel note="任意">表示名</FieldLabel>
      <Input placeholder="例：田中" />
      <FieldMessage />
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Optional() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel note="选填">显示名称</FieldLabel>
      <Input placeholder="例如：小林" />
      <FieldMessage />
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Optional() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel note="Optional">Display name</FieldLabel>
      <Input placeholder="e.g., Maya" />
      <FieldMessage />
    </Field>
  );
}`,key:`field.code.optional`},needs:{parts:[`input`],packages:[]},title:e.optionalField,of:E}),(0,S.jsx)(l,{id:`error-in-place`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { TextMorph } from "./ui/text-morph";

export function ErrorInPlace() {
  const [wrong, setWrong] = useState(false);
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 280 }}>
      <Field invalid={wrong} style={{ width: "100%" }}>
        <FieldLabel>スペース名</FieldLabel>
        <Input defaultValue="営業部" />
        <FieldMessage
          error={wrong ? "同じ名前のスペースがあります" : undefined}
        >
          メンバー全員に表示されます
        </FieldMessage>
      </Field>
      <Button tone="ghost" size="small" onClick={() => setWrong(!wrong)}>
        <TextMorph
          text={wrong ? "エラーを解除" : "エラーを表示"}
          variants={["エラーを解除", "エラーを表示"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { TextMorph } from "./ui/text-morph";

export function ErrorInPlace() {
  const [wrong, setWrong] = useState(false);
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 280 }}>
      <Field invalid={wrong} style={{ width: "100%" }}>
        <FieldLabel>空间名称</FieldLabel>
        <Input defaultValue="销售部" />
        <FieldMessage error={wrong ? "已存在同名空间" : undefined}>
          所有成员可见
        </FieldMessage>
      </Field>
      <Button tone="ghost" size="small" onClick={() => setWrong(!wrong)}>
        <TextMorph
          text={wrong ? "清除错误" : "显示错误"}
          variants={["清除错误", "显示错误"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { TextMorph } from "./ui/text-morph";

export function ErrorInPlace() {
  const [wrong, setWrong] = useState(false);
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 280 }}>
      <Field invalid={wrong} style={{ width: "100%" }}>
        <FieldLabel>Workspace name</FieldLabel>
        <Input defaultValue="Sales" />
        <FieldMessage
          error={wrong ? "That workspace name is already taken" : undefined}
        >
          Visible to all workspace members
        </FieldMessage>
      </Field>
      <Button tone="ghost" size="small" onClick={() => setWrong(!wrong)}>
        <TextMorph
          text={wrong ? "Clear error" : "Trigger error"}
          variants={["Clear error", "Trigger error"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,key:`field.code.error-in-place`},needs:{parts:[`button`,`input`,`text-morph`],packages:[]},title:e.oneLine,note:e.oneLineNote,of:D}),(0,S.jsx)(l,{id:`validation`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Validation() {
  return (
    <Field
      validationMode="onBlur"
      validate={(value) => {
        const digits = String(value).replace("-", "");
        return /^\\d+$/u.test(digits) && digits.length === 7
          ? null
          : "郵便番号は7桁の数字で入力してください";
      }}
      style={{ width: 280 }}
    >
      <FieldLabel>郵便番号</FieldLabel>
      <Input inputMode="numeric" placeholder="100-0001" />
      <FieldMessage>ハイフンはなくてもかまいません</FieldMessage>
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Validation() {
  return (
    <Field
      validationMode="onBlur"
      validate={(value) => {
        const digits = String(value).replace("-", "");
        return /^\\d+$/u.test(digits) && digits.length === 7
          ? null
          : "请输入 7 位数字邮政编码";
      }}
      style={{ width: 280 }}
    >
      <FieldLabel>邮政编码</FieldLabel>
      <Input inputMode="numeric" placeholder="100-0001" />
      <FieldMessage>连字符可省略</FieldMessage>
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Validation() {
  return (
    <Field
      validationMode="onBlur"
      validate={(value) => {
        const digits = String(value).replace("-", "");
        return /^\\d+$/u.test(digits) && digits.length === 7
          ? null
          : "Enter a valid 7-digit postal code";
      }}
      style={{ width: 280 }}
    >
      <FieldLabel>Postal code</FieldLabel>
      <Input inputMode="numeric" placeholder="100-0001" />
      <FieldMessage>Dashes are optional</FieldMessage>
    </Field>
  );
}`,key:`field.code.validation`},needs:{parts:[`input`],packages:[]},title:e.validation,note:e.validationNote,of:O}),(0,S.jsx)(l,{id:`disabled`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Field disabled style={{ width: 280 }}>
      <FieldLabel>契約プラン</FieldLabel>
      <Input defaultValue="スタンダード" />
      <FieldMessage>管理者のみ変更できます</FieldMessage>
    </Field>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Field disabled style={{ width: 280 }}>
      <FieldLabel>套餐</FieldLabel>
      <Input defaultValue="标准版" />
      <FieldMessage>如需更改，请联系管理员</FieldMessage>
    </Field>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Field disabled style={{ width: 280 }}>
      <FieldLabel>Plan</FieldLabel>
      <Input defaultValue="Standard" />
      <FieldMessage>Contact an admin to change plans</FieldMessage>
    </Field>
  );
}`,key:`field.code.disabled`},needs:{parts:[`input`],packages:[]},title:e.disabled,of:k}),(0,S.jsx)(l,{id:`invitation`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "./ui/field";
import { Input } from "./ui/input";
import { NumberField } from "./ui/number-field";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";

export function Invitation() {
  const [email, setEmail] = useState("tanaka@example");
  const [checked, setChecked] = useState(false);
  const [role, setRole] = useState("editor");
  const failed = checked && !/^\\S+@\\S+\\.\\S+$/u.test(email);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-10)",
        width: 480,
      }}
    >
      <Fieldset style={{ width: "100%" }}>
        <FieldsetLegend>メンバーを招待</FieldsetLegend>
        <Field invalid={failed}>
          <FieldLabel>メールアドレス</FieldLabel>
          <Input
            type="email"
            value={email}
            onValueChange={(next) => {
              setEmail(next);
              setChecked(false);
            }}
          />
          <FieldMessage
            error={failed ? "メールアドレスの形式をご確認ください" : undefined}
          >
            このアドレスに招待メールを送ります
          </FieldMessage>
        </Field>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "var(--space-10)",
          }}
        >
          <Field>
            <FieldLabel>権限</FieldLabel>
            <Select
              label="権限"
              value={role}
              options={[
                { value: "owner", label: "管理者" },
                { value: "editor", label: "編集者" },
                { value: "viewer", label: "閲覧者" },
              ]}
              onValueChange={setRole}
            />
          </Field>
          <Field>
            <FieldLabel>有効期間</FieldLabel>
            <NumberField defaultValue={14} min={1} max={90} unit="日" />
          </Field>
        </div>
        <Field>
          <FieldLabel note="任意">メッセージ</FieldLabel>
          <Textarea minRows={2} placeholder="ひとこと添える" />
        </Field>
        <CheckboxGroup defaultValue={["notice"]} aria-label="通知">
          <FormControlLabel control={<Checkbox name="notice" value="notice" />}>
            参加したら通知を受け取る
          </FormControlLabel>
          <FormControlLabel control={<Checkbox name="copy" value="copy" />}>
            招待メールの控えを受け取る
          </FormControlLabel>
        </CheckboxGroup>
      </Fieldset>
      <Button tone="primary" type="submit">
        招待を送る
      </Button>
    </form>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "./ui/field";
import { Input } from "./ui/input";
import { NumberField } from "./ui/number-field";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";

export function Invitation() {
  const [email, setEmail] = useState("tanaka@example");
  const [checked, setChecked] = useState(false);
  const [role, setRole] = useState("editor");
  const failed = checked && !/^\\S+@\\S+\\.\\S+$/u.test(email);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-10)",
        width: 480,
      }}
    >
      <Fieldset style={{ width: "100%" }}>
        <FieldsetLegend>邀请成员</FieldsetLegend>
        <Field invalid={failed}>
          <FieldLabel>邮箱地址</FieldLabel>
          <Input
            type="email"
            value={email}
            onValueChange={(next) => {
              setEmail(next);
              setChecked(false);
            }}
          />
          <FieldMessage error={failed ? "邮箱格式不正确" : undefined}>
            我们会发送邀请邮件
          </FieldMessage>
        </Field>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "var(--space-10)",
          }}
        >
          <Field>
            <FieldLabel>权限</FieldLabel>
            <Select
              label="权限"
              value={role}
              options={[
                { value: "owner", label: "管理员" },
                { value: "editor", label: "编辑者" },
                { value: "viewer", label: "查看者" },
              ]}
              onValueChange={setRole}
            />
          </Field>
          <Field>
            <FieldLabel>有效期</FieldLabel>
            <NumberField defaultValue={14} min={1} max={90} unit="天" />
          </Field>
        </div>
        <Field>
          <FieldLabel note="选填">留言</FieldLabel>
          <Textarea minRows={2} placeholder="写一句话" />
        </Field>
        <CheckboxGroup defaultValue={["notice"]} aria-label="通知">
          <FormControlLabel control={<Checkbox name="notice" value="notice" />}>
            对方加入后通知我
          </FormControlLabel>
          <FormControlLabel control={<Checkbox name="copy" value="copy" />}>
            抄送一份邀请邮件给我
          </FormControlLabel>
        </CheckboxGroup>
      </Fieldset>
      <Button tone="primary" type="submit">
        发送邀请
      </Button>
    </form>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "./ui/field";
import { Input } from "./ui/input";
import { NumberField } from "./ui/number-field";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";

export function Invitation() {
  const [email, setEmail] = useState("tanaka@example");
  const [checked, setChecked] = useState(false);
  const [role, setRole] = useState("editor");
  const failed = checked && !/^\\S+@\\S+\\.\\S+$/u.test(email);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-10)",
        width: 480,
      }}
    >
      <Fieldset style={{ width: "100%" }}>
        <FieldsetLegend>Invite member</FieldsetLegend>
        <Field invalid={failed}>
          <FieldLabel>Email address</FieldLabel>
          <Input
            type="email"
            value={email}
            onValueChange={(next) => {
              setEmail(next);
              setChecked(false);
            }}
          />
          <FieldMessage
            error={failed ? "Enter a valid email address" : undefined}
          >
            We’ll send an invite link to this address
          </FieldMessage>
        </Field>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "var(--space-10)",
          }}
        >
          <Field>
            <FieldLabel>Role</FieldLabel>
            <Select
              label="Role"
              value={role}
              options={[
                { value: "owner", label: "Admin" },
                { value: "editor", label: "Editor" },
                { value: "viewer", label: "Viewer" },
              ]}
              onValueChange={setRole}
            />
          </Field>
          <Field>
            <FieldLabel>Expires in</FieldLabel>
            <NumberField defaultValue={14} min={1} max={90} unit="days" />
          </Field>
        </div>
        <Field>
          <FieldLabel note="Optional">Message</FieldLabel>
          <Textarea minRows={2} placeholder="Add a personal note" />
        </Field>
        <CheckboxGroup defaultValue={["notice"]} aria-label="Notifications">
          <FormControlLabel control={<Checkbox name="notice" value="notice" />}>
            Notify me when they join
          </FormControlLabel>
          <FormControlLabel control={<Checkbox name="copy" value="copy" />}>
            Send me a copy
          </FormControlLabel>
        </CheckboxGroup>
      </Fieldset>
      <Button tone="primary" type="submit">
        Send invitation
      </Button>
    </form>
  );
}`,key:`field.code.invitation`},needs:{parts:[`button`,`checkbox`,`form-control-label`,`input`,`number-field`,`select`,`textarea`],packages:[]},title:e.scene,of:A})]})}export{j as default,C as meta,w as texts};