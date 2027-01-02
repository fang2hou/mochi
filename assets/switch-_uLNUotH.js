var e={texts:{basic:`Exemple de base`,sizeTitle:`Tailles`,readOnly:`Lecture seule`,withText:`Avec libellé`,sizes:`Tailles et états`,sizesNote:``,notices:`Notifications`,disabled:`Désactivé`,scene:`Paramètres de réunion`,transcript:`Transcription en direct`,transcriptNote:`Retranscrit les échanges en temps réel`,mail:`Résumé par e-mail`,mailNote:`Envoie l’essentiel dès la fin de la réunion`,share:`Partage externe`,shareNote:`Disponible après activation par un administrateur`},code:{basic:`import { useState } from "react";
import { Switch } from "./ui/switch";

export function Basic() {
  const [on, setOn] = useState(true);
  return <Switch label="Notifications" checked={on} onCheckedChange={setOn} />;
}`,sizes:`import { Switch } from "./ui/switch";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Switch label="Notifications" size="regular" defaultChecked />
      <Switch label="Notifications" size="small" defaultChecked />
    </div>
  );
}`,disabled:`import { Switch } from "./ui/switch";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label="Notifications" disabled />
      <Switch label="Notifications" disabled defaultChecked />
    </div>
  );
}`,"read-only":`import { Switch } from "./ui/switch";

export function ReadOnly() {
  return <Switch label="Notifications" readOnly defaultChecked />;
}`,"with-text":`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function WithText() {
  return (
    <FormControlLabel
      control={<Switch />}
      description="Envoie l’essentiel dès la fin de la réunion"
    >
      Résumé par e-mail
    </FormControlLabel>
  );
}`,"meeting-settings":`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function MeetingSettings() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <FormControlLabel
        controlAtEnd
        control={<Switch defaultChecked />}
        description="Retranscrit les échanges en temps réel"
      >
        Transcription en direct
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch />}
        description="Envoie l’essentiel dès la fin de la réunion"
      >
        Résumé par e-mail
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch disabled />}
        description="Disponible après activation par un administrateur"
      >
        Partage externe
      </FormControlLabel>
    </div>
  );
}`}};export{e as default};