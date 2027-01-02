var e={texts:{basic:`Exemple de base`,vertical:`Vertical`,withText:`Avec libellé`,twelve:`12 éléments`,updated:`Modifié à 14 h 32`,name:`Lucas Bernard`,day:`7 déc.`,scene:`Séparateur de connexion`,sceneNote:``,email:`Continuer par e-mail`,or:`ou`,company:`Connexion SSO`},code:{basic:`import { Separator } from "./ui/separator";

export function Basic() {
  return <Separator style={{ width: 360 }} />;
}`,vertical:`import { Separator } from "./ui/separator";

export function Vertical() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        height: 20,
        color: "var(--color-text-2)",
        fontSize: "var(--text-note)",
      }}
    >
      <span>12 éléments</span>
      <Separator orientation="vertical" />
      <span>Modifié à 14 h 32</span>
      <Separator orientation="vertical" />
      <span>Lucas Bernard</span>
    </div>
  );
}`,"with-text":`import { Separator } from "./ui/separator";

export function WithText() {
  return <Separator style={{ width: 360 }}>7 déc.</Separator>;
}`,"signing-in":`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export function SigningIn() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 300 }}>
      <Button tone="primary">Continuer par e-mail</Button>
      <Separator>ou</Separator>
      <Button tone="ghost">Connexion SSO</Button>
    </div>
  );
}`}};export{e as default};