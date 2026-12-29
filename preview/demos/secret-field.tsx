import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { SecretField } from "../../registry/ui/secret-field";
import {
  type DemoMeta,
  defineTexts,
  DemoDo,
  DemoDont,
  Advice,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "シークレット入力", zh: "密钥输入框", en: "Secret field" },
  group: "fields",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    saved: "保存済み",
    invalid: "拒否されたキー",
    disabled: "無効",
    sizes: "サイズ",
    key: "API キー",
    save: "保存",
    refused:
      "このキーはサーバーに拒否されました。省略せずすべてコピーしたか確認してください。",
    doNote: "末尾4文字だけ表示すれば、どのキーか見分けられます。",
    dontNote: "一度保存したキーの全文は二度と返しません。",
    advice: "使い方の指針",
  },
  zh: {
    basic: "基础用法",
    saved: "已保存状态",
    invalid: "验证未通过",
    disabled: "禁用状态",
    sizes: "尺寸",
    key: "API 密钥",
    save: "保存",
    refused: "服务器拒绝了此密钥，请检查是否已完整复制。",
    doNote: "仅显示末尾四位字符，就足以辨认是哪把密钥。",
    dontNote: "密钥保存后，绝不再返回完整明文。",
    advice: "设计建议",
  },
  en: {
    basic: "Basic",
    saved: "Already saved",
    invalid: "Rejected",
    disabled: "Disabled",
    sizes: "Sizes",
    key: "API key",
    save: "Save",
    refused:
      "The server rejected this key. Make sure you copied the whole key.",
    doNote: "The last four characters are enough to tell keys apart.",
    dontNote: "Once saved, a key is never sent back in full.",
    advice: "Do and don’t",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Field style={{ width: 320 }}>
      <FieldLabel>{t.key}</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
    </Field>
  );
}

function Saved() {
  const t = useTexts(texts);
  const [saved, setSaved] = useState("4f2a");
  const [key, setKey] = useState("");
  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "end",
        gap: "var(--space-8)",
        width: 320,
      }}
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(key.slice(-4));
        setKey("");
      }}
    >
      <Field style={{ width: "100%" }}>
        <FieldLabel>{t.key}</FieldLabel>
        <SecretField saved={saved} value={key} onValueChange={setKey} />
      </Field>
      <Button type="submit" tone="primary" disabled={key.length < 8}>
        {t.save}
      </Button>
    </form>
  );
}

function Invalid() {
  const t = useTexts(texts);
  return (
    <Field invalid style={{ width: 320 }}>
      <FieldLabel>{t.key}</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
      <FieldMessage error={t.refused} />
    </Field>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Field disabled style={{ width: 320 }}>
      <FieldLabel>{t.key}</FieldLabel>
      <SecretField disabled saved="4f2a" />
    </Field>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size" wide>
      <SecretField aria-label={t.key} size="large" saved="4f2a" />
      <SecretField aria-label={t.key} size="regular" saved="4f2a" />
      <SecretField aria-label={t.key} size="small" saved="4f2a" />
      <SecretField aria-label={t.key} size="compact" saved="4f2a" />
    </Variants>
  );
}

export default function SecretFieldDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.saved} of={Saved} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.sizes} of={Sizes} />
      <Advice title={t.advice}>
        <DemoDo note={t.doNote}>
          <SecretField aria-label={t.key} saved="4f2a" />
        </DemoDo>
        <DemoDont note={t.dontNote}>
          <SecretField aria-label={t.key} saved="sample-key-4f2a" />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
