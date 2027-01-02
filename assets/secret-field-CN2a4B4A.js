var e={texts:{basic:`基本用法`,saved:`已儲存狀態`,invalid:`驗證遭拒`,disabled:`已停用`,sizes:`尺寸`,key:`API 金鑰`,save:`儲存`,refused:`伺服器拒絕了這組金鑰，請確認是否已完整複製。`,doNote:`只顯示末四碼，就足以辨識是哪一組金鑰。`,dontNote:`金鑰儲存後，絕不再回傳完整內容。`,advice:`設計建議`},code:{basic:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Basic() {
  return (
    <Field style={{ width: 320 }}>
      <FieldLabel>API 金鑰</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
    </Field>
  );
}`,saved:`import { useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Saved() {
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
        <FieldLabel>API 金鑰</FieldLabel>
        <SecretField saved={saved} value={key} onValueChange={setKey} />
      </Field>
      <Button type="submit" tone="primary" disabled={key.length < 8}>
        儲存
      </Button>
    </form>
  );
}`,invalid:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 320 }}>
      <FieldLabel>API 金鑰</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
      <FieldMessage error="伺服器拒絕了這組金鑰，請確認是否已完整複製。" />
    </Field>
  );
}`,disabled:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Disabled() {
  return (
    <Field disabled style={{ width: 320 }}>
      <FieldLabel>API 金鑰</FieldLabel>
      <SecretField disabled saved="4f2a" />
    </Field>
  );
}`,sizes:`import { SecretField } from "./ui/secret-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SecretField aria-label="API 金鑰" size="large" saved="4f2a" />
      <SecretField aria-label="API 金鑰" size="regular" saved="4f2a" />
      <SecretField aria-label="API 金鑰" size="small" saved="4f2a" />
      <SecretField aria-label="API 金鑰" size="compact" saved="4f2a" />
    </div>
  );
}`}};export{e as default};