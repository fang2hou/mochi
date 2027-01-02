var e={texts:{basic:`기본`,saved:`저장된 상태`,invalid:`거부됨`,disabled:`비활성화`,sizes:`크기`,key:`API 키`,save:`저장`,refused:`서버에서 이 키를 거부했습니다. 빠짐없이 복사했는지 확인해 주세요.`,doNote:`끝 4자리만 보여 주어도 어떤 키인지 구별할 수 있습니다.`,dontNote:`한 번 저장된 키는 전체 값을 다시 불러오지 않습니다.`,advice:`권장 사항`},code:{basic:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Basic() {
  return (
    <Field style={{ width: 320 }}>
      <FieldLabel>API 키</FieldLabel>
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
        <FieldLabel>API 키</FieldLabel>
        <SecretField saved={saved} value={key} onValueChange={setKey} />
      </Field>
      <Button type="submit" tone="primary" disabled={key.length < 8}>
        저장
      </Button>
    </form>
  );
}`,invalid:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 320 }}>
      <FieldLabel>API 키</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
      <FieldMessage error="서버에서 이 키를 거부했습니다. 빠짐없이 복사했는지 확인해 주세요." />
    </Field>
  );
}`,disabled:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Disabled() {
  return (
    <Field disabled style={{ width: 320 }}>
      <FieldLabel>API 키</FieldLabel>
      <SecretField disabled saved="4f2a" />
    </Field>
  );
}`,sizes:`import { SecretField } from "./ui/secret-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SecretField aria-label="API 키" size="large" saved="4f2a" />
      <SecretField aria-label="API 키" size="regular" saved="4f2a" />
      <SecretField aria-label="API 키" size="small" saved="4f2a" />
      <SecretField aria-label="API 키" size="compact" saved="4f2a" />
    </div>
  );
}`}};export{e as default};