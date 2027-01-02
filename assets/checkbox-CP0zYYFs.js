var e={texts:{basic:`Exemple de base`,checked:`Cochée`,mixed:`Indéterminée`,withDescription:`Avec description`,disabledText:`Désactivée avec libellé`,statesNote:``,invalid:`Invalide`,disabled:`Désactivée`,choose:`Sélectionner`,all:`Tout sélectionner`,agree:`J’accepte`,withText:`Avec libellé`,withTextNote:`Le libellé est cliquable au même titre que la case.`,before:`Me prévenir avant la réunion`,beforeNote:`10 minutes avant, par e-mail et dans l’application`,others:`Prévenir tous les participants`,keep:`Conserver l’enregistrement`,scene:`Tout sélectionner`,sceneNote:`La case d’en-tête bascule toute la liste et affiche un état indéterminé en cas de sélection partielle.`,contents:`Tout sélectionner`,points:`Points clés`,page1:`1 page`,decisions:`Décisions et actions à suivre`,page2:`2 pages`,transcript:`Transcription`,page24:`24 pages`},code:{basic:`import { Checkbox } from "./ui/checkbox";

export function Basic() {
  return <Checkbox label="Sélectionner" />;
}`,checked:`import { Checkbox } from "./ui/checkbox";

export function Checked() {
  return <Checkbox label="Sélectionner" defaultChecked />;
}`,indeterminate:`import { Checkbox } from "./ui/checkbox";

export function Indeterminate() {
  return <Checkbox label="Tout sélectionner" indeterminate />;
}`,invalid:`import { Checkbox } from "./ui/checkbox";

export function Invalid() {
  return <Checkbox label="J’accepte" data-invalid="" />;
}`,disabled:`import { Checkbox } from "./ui/checkbox";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Checkbox label="Sélectionner" disabled />
      <Checkbox label="Sélectionner" disabled defaultChecked />
      <Checkbox label="Tout sélectionner" disabled indeterminate />
    </div>
  );
}`,"with-text":`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function WithText() {
  return (
    <FormControlLabel control={<Checkbox defaultChecked />}>
      Me prévenir avant la réunion
    </FormControlLabel>
  );
}`,"with-description":`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function WithDescription() {
  return (
    <FormControlLabel
      control={<Checkbox />}
      description="10 minutes avant, par e-mail et dans l’application"
    >
      Prévenir tous les participants
    </FormControlLabel>
  );
}`,"disabled-with-text":`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function DisabledWithText() {
  return (
    <FormControlLabel control={<Checkbox disabled />}>
      Conserver l’enregistrement
    </FormControlLabel>
  );
}`,"export-contents":`import { useState } from "react";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function ExportContents() {
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <CheckboxGroup
      aria-label="Tout sélectionner"
      value={chosen}
      onValueChange={setChosen}
      allValues={["summary", "decisions", "transcript"]}
      style={{ width: 320 }}
    >
      <FormControlLabel control={<Checkbox parent />}>
        <strong>Tout sélectionner</strong>
      </FormControlLabel>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)",
          paddingInlineStart: "var(--space-12)",
        }}
      >
        <FormControlLabel
          control={<Checkbox name="summary" value="summary" />}
          description="1 page"
        >
          Points clés
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="decisions" value="decisions" />}
          description="2 pages"
        >
          Décisions et actions à suivre
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="transcript" value="transcript" />}
          description="24 pages"
        >
          Transcription
        </FormControlLabel>
      </div>
    </CheckboxGroup>
  );
}`}};export{e as default};