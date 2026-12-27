import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Checkbox, CheckboxGroup } from "../../registry/ui/checkbox";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "../../registry/ui/field";
import { Input } from "../../registry/ui/input";
import { NumberField } from "../../registry/ui/number-field";
import { SimpleSelect } from "../../registry/ui/simple-select";
import { StableWidthText } from "../../registry/ui/stable-width-text";
import { Textarea } from "../../registry/ui/textarea";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "フォームフィールド", zh: "表单项", en: "Field" },
  group: "inputs",
  order: 3,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    optionalField: "任意項目",
    disabled: "無効",
    oneLine: "説明文とエラー",
    oneLineNote:
      "エラーは説明文の位置に入れ替わって出るため、下の要素がずれません。",
    space: "スペース名",
    sales: "営業部",
    taken: "同じ名前のスペースがあります",
    everyone: "メンバー全員に表示されます",
    optional: "任意",
    display: "表示名",
    example: "例：田中",
    clear: "エラーを解除",
    raise: "エラーを表示",
    validation: "バリデーション",
    validationNote: "フォーカスが外れたときに検証します。",
    postalWrong: "郵便番号は7桁の数字で入力してください",
    postalDigits: 7,
    postalExample: "100-0001",
    postal: "郵便番号",
    postalHelp: "ハイフンはなくてもかまいません",
    plan: "契約プラン",
    standard: "スタンダード",
    planHelp: "管理者のみ変更できます",
    scene: "メンバーの招待",
    invite: "メンバーを招待",
    email: "メールアドレス",
    emailWrong: "メールアドレスの形式をご確認ください",
    emailHelp: "このアドレスに招待メールを送ります",
    role: "権限",
    owner: "管理者",
    editor: "編集者",
    viewer: "閲覧者",
    valid: "有効期間",
    days: "日",
    message: "メッセージ",
    addWord: "ひとこと添える",
    notices: "通知",
    joined: "参加したら通知を受け取る",
    copyMe: "招待メールの控えを受け取る",
    send: "招待を送る",
  },
  zh: {
    basic: "基本用法",
    optionalField: "选填项",
    disabled: "禁用",
    oneLine: "说明与错误共用一行",
    oneLineNote: "错误提示直接替换说明文字，不会挤动下方内容。",
    space: "空间名称",
    sales: "销售部",
    taken: "已存在同名空间",
    everyone: "所有成员可见",
    optional: "选填",
    display: "显示名称",
    example: "例如：小林",
    clear: "清除错误",
    raise: "显示错误",
    validation: "失焦校验",
    validationNote: "",
    postalWrong: "请输入 7 位数字邮政编码",
    postalDigits: 7,
    postalExample: "100-0001",
    postal: "邮政编码",
    postalHelp: "连字符可省略",
    plan: "套餐",
    standard: "标准版",
    planHelp: "如需更改，请联系管理员",
    scene: "邀请成员",
    invite: "邀请成员",
    email: "邮箱地址",
    emailWrong: "邮箱格式不正确",
    emailHelp: "我们会发送邀请邮件",
    role: "权限",
    owner: "管理员",
    editor: "编辑者",
    viewer: "查看者",
    valid: "有效期",
    days: "天",
    message: "留言",
    addWord: "写一句话",
    notices: "通知",
    joined: "对方加入后通知我",
    copyMe: "抄送一份邀请邮件给我",
    send: "发送邀请",
  },
  en: {
    basic: "Basic",
    optionalField: "Optional field",
    disabled: "Disabled",
    oneLine: "Error message",
    oneLineNote:
      "The error crossfades with the help text in place so content below doesn’t shift.",
    space: "Workspace name",
    sales: "Sales",
    taken: "That workspace name is already taken",
    everyone: "Visible to all workspace members",
    optional: "Optional",
    display: "Display name",
    example: "e.g., Maya",
    clear: "Clear error",
    raise: "Trigger error",
    validation: "Validation",
    validationNote: "This field validates when it loses focus.",
    postalWrong: "Enter a valid 7-digit postal code",
    postalDigits: 7,
    postalExample: "100-0001",
    postal: "Postal code",
    postalHelp: "Dashes are optional",
    plan: "Plan",
    standard: "Standard",
    planHelp: "Contact an admin to change plans",
    scene: "Member invitation form",
    invite: "Invite member",
    email: "Email address",
    emailWrong: "Enter a valid email address",
    emailHelp: "We’ll send an invite link to this address",
    role: "Role",
    owner: "Admin",
    editor: "Editor",
    viewer: "Viewer",
    valid: "Expires in",
    days: "days",
    message: "Message",
    addWord: "Add a personal note",
    notices: "Notifications",
    joined: "Notify me when they join",
    copyMe: "Send me a copy",
    send: "Send invitation",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>{t.space}</FieldLabel>
      <Input defaultValue={t.sales} />
      <FieldMessage>{t.everyone}</FieldMessage>
    </Field>
  );
}

function Optional() {
  const t = useTexts(texts);
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel note={t.optional}>{t.display}</FieldLabel>
      <Input placeholder={t.example} />
      <FieldMessage />
    </Field>
  );
}

function ErrorInPlace() {
  const t = useTexts(texts);
  const [wrong, setWrong] = useState(false);
  return (
    <div style={{ display: "grid", justifyItems: "start", width: 280 }}>
      <Field invalid={wrong} style={{ width: "100%" }}>
        <FieldLabel>{t.space}</FieldLabel>
        <Input defaultValue={t.sales} />
        <FieldMessage error={wrong ? t.taken : undefined}>
          {t.everyone}
        </FieldMessage>
      </Field>
      <Button tone="ghost" size="small" onClick={() => setWrong(!wrong)}>
        <StableWidthText
          current={wrong ? t.clear : t.raise}
          variants={[t.clear, t.raise]}
          align="center"
        />
      </Button>
    </div>
  );
}

function Validation() {
  const t = useTexts(texts);
  return (
    <Field
      validationMode="onBlur"
      validate={(value) => {
        const digits = String(value).replace("-", "");
        return /^\d+$/u.test(digits) && digits.length === t.postalDigits
          ? null
          : t.postalWrong;
      }}
      style={{ width: 280 }}
    >
      <FieldLabel>{t.postal}</FieldLabel>
      <Input inputMode="numeric" placeholder={t.postalExample} />
      <FieldMessage>{t.postalHelp}</FieldMessage>
    </Field>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Field disabled style={{ width: 280 }}>
      <FieldLabel>{t.plan}</FieldLabel>
      <Input defaultValue={t.standard} />
      <FieldMessage>{t.planHelp}</FieldMessage>
    </Field>
  );
}

function Invitation() {
  const t = useTexts(texts);
  const [email, setEmail] = useState("tanaka@example");
  const [checked, setChecked] = useState(false);
  const [role, setRole] = useState("editor");
  const failed = checked && !/^\S+@\S+\.\S+$/u.test(email);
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
        <FieldsetLegend>{t.invite}</FieldsetLegend>
        <Field invalid={failed}>
          <FieldLabel>{t.email}</FieldLabel>
          <Input
            type="email"
            value={email}
            onValueChange={(next) => {
              setEmail(next);
              setChecked(false);
            }}
          />
          <FieldMessage error={failed ? t.emailWrong : undefined}>
            {t.emailHelp}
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
            <FieldLabel>{t.role}</FieldLabel>
            <SimpleSelect
              label={t.role}
              value={role}
              options={[
                { value: "owner", label: t.owner },
                { value: "editor", label: t.editor },
                { value: "viewer", label: t.viewer },
              ]}
              onValueChange={setRole}
            />
          </Field>
          <Field>
            <FieldLabel>{t.valid}</FieldLabel>
            <NumberField defaultValue={14} min={1} max={90} unit={t.days} />
          </Field>
        </div>
        <Field>
          <FieldLabel note={t.optional}>{t.message}</FieldLabel>
          <Textarea minRows={2} placeholder={t.addWord} />
        </Field>
        <CheckboxGroup defaultValue={["notice"]} aria-label={t.notices}>
          <FormControlLabel control={<Checkbox name="notice" value="notice" />}>
            {t.joined}
          </FormControlLabel>
          <FormControlLabel control={<Checkbox name="copy" value="copy" />}>
            {t.copyMe}
          </FormControlLabel>
        </CheckboxGroup>
      </Fieldset>
      <Button tone="primary" type="submit">
        {t.send}
      </Button>
    </form>
  );
}

export default function FieldDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.optionalField} of={Optional} />
      <Example title={t.oneLine} note={t.oneLineNote} of={ErrorInPlace} />
      <Example title={t.validation} note={t.validationNote} of={Validation} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} of={Invitation} />
    </Examples>
  );
}
