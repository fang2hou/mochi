var e={texts:{basic:`Exemple de base`,optionalField:`Champ facultatif`,disabled:`Désactivé`,oneLine:`Message d’erreur`,oneLineNote:`L’erreur remplace le texte d’aide en fondu sur place, sans décalage de mise en page.`,space:`Nom de l’espace`,sales:`Commercial`,taken:`Ce nom d’espace est déjà utilisé`,everyone:`Visible par tous les membres de l’espace`,optional:`Facultatif`,display:`Nom affiché`,example:`Par ex. Claire`,clear:`Effacer l’erreur`,raise:`Simuler l’erreur`,validation:`Validation`,validationNote:`La vérification se déclenche quand le champ perd le focus.`,postalWrong:`Saisissez un code postal à 5 chiffres`,postalDigits:5,postalExample:`75011`,postal:`Code postal`,postalHelp:`Cinq chiffres sans espace`,plan:`Forfait`,standard:`Standard`,planHelp:`Contactez un administrateur pour changer de forfait`,scene:`Formulaire d’invitation`,invite:`Inviter un membre`,email:`Adresse e-mail`,emailWrong:`Saisissez une adresse e-mail valide`,emailHelp:`Un lien d’invitation sera envoyé à cette adresse`,role:`Rôle`,owner:`Administrateur`,editor:`Éditeur`,viewer:`Lecteur`,valid:`Validité`,days:`jours`,message:`Message`,addWord:`Ajouter un mot personnel`,notices:`Notifications`,joined:`M’avertir dès son arrivée`,copyMe:`M’envoyer une copie`,send:`Envoyer l’invitation`},code:{basic:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Basic() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel>Nom de l’espace</FieldLabel>
      <Input defaultValue="Commercial" />
      <FieldMessage>Visible par tous les membres de l’espace</FieldMessage>
    </Field>
  );
}`,optional:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Optional() {
  return (
    <Field style={{ width: 280 }}>
      <FieldLabel note="Facultatif">Nom affiché</FieldLabel>
      <Input placeholder="Par ex. Claire" />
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
        <FieldLabel>Nom de l’espace</FieldLabel>
        <Input defaultValue="Commercial" />
        <FieldMessage
          error={wrong ? "Ce nom d’espace est déjà utilisé" : undefined}
        >
          Visible par tous les membres de l’espace
        </FieldMessage>
      </Field>
      <Button tone="ghost" size="small" onClick={() => setWrong(!wrong)}>
        <TextMorph
          text={wrong ? "Effacer l’erreur" : "Simuler l’erreur"}
          variants={["Effacer l’erreur", "Simuler l’erreur"]}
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
        return /^\\d+$/u.test(digits) && digits.length === 5
          ? null
          : "Saisissez un code postal à 5 chiffres";
      }}
      style={{ width: 280 }}
    >
      <FieldLabel>Code postal</FieldLabel>
      <Input inputMode="numeric" placeholder="75011" />
      <FieldMessage>Cinq chiffres sans espace</FieldMessage>
    </Field>
  );
}`,disabled:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Field disabled style={{ width: 280 }}>
      <FieldLabel>Forfait</FieldLabel>
      <Input defaultValue="Standard" />
      <FieldMessage>
        Contactez un administrateur pour changer de forfait
      </FieldMessage>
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
        <FieldsetLegend>Inviter un membre</FieldsetLegend>
        <Field invalid={failed}>
          <FieldLabel>Adresse e-mail</FieldLabel>
          <Input
            type="email"
            value={email}
            onValueChange={(next) => {
              setEmail(next);
              setChecked(false);
            }}
          />
          <FieldMessage
            error={failed ? "Saisissez une adresse e-mail valide" : undefined}
          >
            Un lien d’invitation sera envoyé à cette adresse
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
            <FieldLabel>Rôle</FieldLabel>
            <Select
              label="Rôle"
              value={role}
              options={[
                { value: "owner", label: "Administrateur" },
                { value: "editor", label: "Éditeur" },
                { value: "viewer", label: "Lecteur" },
              ]}
              onValueChange={setRole}
            />
          </Field>
          <Field>
            <FieldLabel>Validité</FieldLabel>
            <NumberField defaultValue={14} min={1} max={90} unit="jours" />
          </Field>
        </div>
        <Field>
          <FieldLabel note="Facultatif">Message</FieldLabel>
          <Textarea minRows={2} placeholder="Ajouter un mot personnel" />
        </Field>
        <CheckboxGroup defaultValue={["notice"]} aria-label="Notifications">
          <FormControlLabel control={<Checkbox name="notice" value="notice" />}>
            M’avertir dès son arrivée
          </FormControlLabel>
          <FormControlLabel control={<Checkbox name="copy" value="copy" />}>
            M’envoyer une copie
          </FormControlLabel>
        </CheckboxGroup>
      </Fieldset>
      <Button tone="primary" type="submit">
        Envoyer l’invitation
      </Button>
    </form>
  );
}`}};export{e as default};