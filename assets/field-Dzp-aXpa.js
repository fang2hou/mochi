var e={texts:{basic:`基本用法`,optionalField:`選填欄位`,disabled:`停用`,oneLine:`錯誤訊息`,oneLineNote:`錯誤訊息會在原位與說明文字淡入淡出切換，下方版面不會跳動。`,space:`工作區名稱`,sales:`業務部`,taken:`此工作區名稱已有人使用`,everyone:`工作區內所有成員皆可看見`,optional:`選填`,display:`顯示名稱`,example:`例如：雅筑`,clear:`清除錯誤`,raise:`顯示錯誤`,validation:`欄位驗證`,validationNote:`欄位在移開焦點時執行驗證。`,postalWrong:`請輸入有效的 6 碼郵遞區號`,postalDigits:6,postalExample:`100-009`,postal:`郵遞區號`,postalHelp:`連字號可省略`,plan:`方案`,standard:`標準版`,planHelp:`如需變更方案請聯絡管理員`,scene:`邀請成員表單`,invite:`邀請成員`,email:`電子郵件`,emailWrong:`請輸入有效的電子郵件地址`,emailHelp:`邀請連結將寄送至此信箱`,role:`權限角色`,owner:`管理員`,editor:`編輯者`,viewer:`檢視者`,valid:`有效期限`,days:`天`,message:`附加訊息`,addWord:`寫幾句話給對方`,notices:`通知設定`,joined:`對方加入時通知我`,copyMe:`寄送副本給我`,send:`寄出邀請`},code:{basic:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Basic() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>工作區名稱</FieldLabel>
      <Input defaultValue="業務部" />
      <FieldMessage>工作區內所有成員皆可看見</FieldMessage>
    </Field>
  );
}`,optional:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Optional() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel note="選填">顯示名稱</FieldLabel>
      <Input placeholder="例如：雅筑" />
      <FieldMessage />
    </Field>
  );
}`,"error-in-place":`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { TextMorph } from "./ui/text-morph";

export function ErrorInPlace() {
  const [wrong, setWrong] = useState(false);
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 280 }}>
      <Field invalid={wrong} style={{ width: "100%" }}>
        <FieldLabel>工作區名稱</FieldLabel>
        <Input defaultValue="業務部" />
        <FieldMessage error={wrong ? "此工作區名稱已有人使用" : undefined}>
          工作區內所有成員皆可看見
        </FieldMessage>
      </Field>
      <Button tone="ghost" size="small" onClick={() => setWrong(!wrong)}>
        <TextMorph
          text={wrong ? "清除錯誤" : "顯示錯誤"}
          variants={["清除錯誤", "顯示錯誤"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,validation:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Validation() {
  return (
    <Field
      validationMode="onBlur"
      validate={(value) => {
        const digits = String(value).replace("-", "");
        return /^\\d+$/u.test(digits) && digits.length === 6
          ? null
          : "請輸入有效的 6 碼郵遞區號";
      }}
      style={{ width: 280 }}
    >
      <FieldLabel>郵遞區號</FieldLabel>
      <Input inputMode="numeric" placeholder="100-009" />
      <FieldMessage>連字號可省略</FieldMessage>
    </Field>
  );
}`,disabled:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Field disabled style={{ width: 280 }}>
      <FieldLabel>方案</FieldLabel>
      <Input defaultValue="標準版" />
      <FieldMessage>如需變更方案請聯絡管理員</FieldMessage>
    </Field>
  );
}`,invitation:`import { useState } from "react";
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
        <FieldsetLegend>邀請成員</FieldsetLegend>
        <Field invalid={failed}>
          <FieldLabel>電子郵件</FieldLabel>
          <Input
            type="email"
            value={email}
            onValueChange={(next) => {
              setEmail(next);
              setChecked(false);
            }}
          />
          <FieldMessage error={failed ? "請輸入有效的電子郵件地址" : undefined}>
            邀請連結將寄送至此信箱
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
            <FieldLabel>權限角色</FieldLabel>
            <Select
              label="權限角色"
              value={role}
              options={[
                { value: "owner", label: "管理員" },
                { value: "editor", label: "編輯者" },
                { value: "viewer", label: "檢視者" },
              ]}
              onValueChange={setRole}
            />
          </Field>
          <Field>
            <FieldLabel>有效期限</FieldLabel>
            <NumberField defaultValue={14} min={1} max={90} unit="天" />
          </Field>
        </div>
        <Field>
          <FieldLabel note="選填">附加訊息</FieldLabel>
          <Textarea minRows={2} placeholder="寫幾句話給對方" />
        </Field>
        <CheckboxGroup defaultValue={["notice"]} aria-label="通知設定">
          <FormControlLabel control={<Checkbox name="notice" value="notice" />}>
            對方加入時通知我
          </FormControlLabel>
          <FormControlLabel control={<Checkbox name="copy" value="copy" />}>
            寄送副本給我
          </FormControlLabel>
        </CheckboxGroup>
      </Fieldset>
      <Button tone="primary" type="submit">
        寄出邀請
      </Button>
    </form>
  );
}`}};export{e as default};