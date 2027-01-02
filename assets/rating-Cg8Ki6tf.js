var e={texts:{read:`Moyenne`,readNote:`Les étoiles sont arrondies au demi-point près et count affiche la moyenne exacte à côté.`,single:`Un seul avis`,give:`Donner une note`,howWas:`Que pensez-vous de cette chemise ?`,sizes:`Tailles`,none:`Aucune note`,disabled:`Désactivé`,shirt:`Chemise en lin`},code:{average:`import { Rating } from "./ui/rating";

export function Average() {
  return <Rating value={4.3} count={128} />;
}`,"one-review":`import { Rating } from "./ui/rating";

export function OneReview() {
  return <Rating value={4} />;
}`,give:`import { useState } from "react";
import { Rating } from "./ui/rating";

export function Give() {
  const [value, setValue] = useState<number | null>(null);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-3)" }}
    >
      <strong>Que pensez-vous de cette chemise ?</strong>
      <Rating
        label="Que pensez-vous de cette chemise ?"
        value={value}
        onValueChange={setValue}
      />
    </div>
  );
}`,sizes:`import { Rating } from "./ui/rating";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Rating size="small" value={3.5} count={42} />
      <Rating size="regular" value={3.5} count={42} />
      <Rating size="large" value={3.5} count={42} />
    </div>
  );
}`,"no-ratings":`import { Rating } from "./ui/rating";

export function NoRatings() {
  return <Rating value={null} count={0} />;
}`,disabled:`import { Rating } from "./ui/rating";

export function Disabled() {
  return (
    <Rating
      disabled
      label="Chemise en lin"
      value={4}
      onValueChange={() => undefined}
    />
  );
}`}};export{e as default};