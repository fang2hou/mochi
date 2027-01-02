var e={texts:{basic:`Exemple de base`,basicNote:`Les flèches incrémentent de 1, ou de 10 en maintenant Maj.`,unit:`Avec unité`,limits:`Bornes et pas`,money:`Montant`,moneyNote:`Masquez les boutons d’incrément pour la saisie de sommes élevées.`,percent:`Pourcentage`,sizes:`Tailles`,empty:`Vide`,disabled:`Désactivé`,readOnly:`Lecture seule`,invalid:`Invalide`,over:`La capacité maximale est de 30 personnes`,time:`Durée`,minutes:`min`,people:`Participants`,amount:`Montant`,rate:`Part`,limit:`Plafond`,noLimit:`Illimité`,items:`éléments`,scene:`Budget de séminaire`,persons:`personnes`,upTo:`Jusqu’à 30 personnes`,perPerson:`Tarif par personne`,price:85,yen:`€`,sum:`Total`,sign:`€`},code:{basic:`import { NumberField } from "./ui/number-field";

export function Basic() {
  return (
    <NumberField label="Participants" defaultValue={1} style={{ width: 184 }} />
  );
}`,"with-unit":`import { NumberField } from "./ui/number-field";

export function WithUnit() {
  return (
    <NumberField
      label="Durée"
      defaultValue={30}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`,limits:`import { NumberField } from "./ui/number-field";

export function Limits() {
  return (
    <NumberField
      label="Durée"
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`,money:`import { NumberField } from "./ui/number-field";

export function Money() {
  return (
    <NumberField
      label="Montant"
      defaultValue={128000}
      step={1000}
      leading="€"
      steppers={false}
      style={{ width: 184 }}
    />
  );
}`,percent:`import { NumberField } from "./ui/number-field";

export function Percent() {
  return (
    <NumberField
      label="Part"
      defaultValue={0.35}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 184 }}
    />
  );
}`,sizes:`import { NumberField } from "./ui/number-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <NumberField size="large" label="Durée" defaultValue={30} unit="min" />
      <NumberField size="regular" label="Durée" defaultValue={30} unit="min" />
      <NumberField size="small" label="Durée" defaultValue={30} unit="min" />
      <NumberField size="compact" label="Durée" defaultValue={30} unit="min" />
    </div>
  );
}`,empty:`import { NumberField } from "./ui/number-field";

export function Empty() {
  return (
    <NumberField
      label="Plafond"
      placeholder="Illimité"
      unit="éléments"
      style={{ width: 184 }}
    />
  );
}`,disabled:`import { NumberField } from "./ui/number-field";

export function Disabled() {
  return (
    <NumberField
      disabled
      label="Durée"
      defaultValue={45}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`,"read-only":`import { NumberField } from "./ui/number-field";

export function ReadOnly() {
  return (
    <NumberField
      readOnly
      label="Durée"
      defaultValue={45}
      unit="min"
      style={{ width: 184 }}
    />
  );
}`,invalid:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>Participants</FieldLabel>
      <NumberField defaultValue={42} unit="personnes" />
      <FieldMessage error="La capacité maximale est de 30 personnes" />
    </Field>
  );
}`,"room-cost":`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function RoomCost() {
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(85);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>Participants</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit="personnes"
        />
        <FieldMessage>Jusqu’à 30 personnes</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>Tarif par personne</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit="€"
        />
      </Field>
      <p
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          margin: 0,
        }}
      >
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          Total
        </span>
        <strong
          className="ui-tabular"
          style={{ fontSize: "var(--text-subtitle)" }}
        >
          {((people ?? 0) * (price ?? 0)).toLocaleString()} €
        </strong>
      </p>
    </div>
  );
}`}};export{e as default};