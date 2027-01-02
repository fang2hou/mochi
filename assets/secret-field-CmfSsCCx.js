var e={texts:{basic:`Base`,saved:`Déjà enregistrée`,invalid:`Clé refusée`,disabled:`Désactivé`,sizes:`Tailles`,key:`Clé API`,save:`Enregistrer`,refused:`Le serveur a refusé cette clé. Vérifiez qu’elle a été copiée en entier.`,doNote:`Les quatre derniers caractères suffisent à identifier une clé.`,dontNote:`Une clé enregistrée n’est plus jamais réaffichée en entier.`,advice:`Bonnes pratiques`},code:{basic:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Basic() {
  return (
    <Field style={{ width: 320 }}>
      <FieldLabel>Clé API</FieldLabel>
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
        <FieldLabel>Clé API</FieldLabel>
        <SecretField saved={saved} value={key} onValueChange={setKey} />
      </Field>
      <Button type="submit" tone="primary" disabled={key.length < 8}>
        Enregistrer
      </Button>
    </form>
  );
}`,invalid:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 320 }}>
      <FieldLabel>Clé API</FieldLabel>
      <SecretField defaultValue="sample-key-7d1c" />
      <FieldMessage error="Le serveur a refusé cette clé. Vérifiez qu’elle a été copiée en entier." />
    </Field>
  );
}`,disabled:`import { Field, FieldLabel } from "./ui/field";
import { SecretField } from "./ui/secret-field";

export function Disabled() {
  return (
    <Field disabled style={{ width: 320 }}>
      <FieldLabel>Clé API</FieldLabel>
      <SecretField disabled saved="4f2a" />
    </Field>
  );
}`,sizes:`import { SecretField } from "./ui/secret-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SecretField aria-label="Clé API" size="large" saved="4f2a" />
      <SecretField aria-label="Clé API" size="regular" saved="4f2a" />
      <SecretField aria-label="Clé API" size="small" saved="4f2a" />
      <SecretField aria-label="Clé API" size="compact" saved="4f2a" />
    </div>
  );
}`}};export{e as default};