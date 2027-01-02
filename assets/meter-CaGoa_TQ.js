var e={texts:{basic:`Exemple de base`,withLabel:`Avec libellé et valeur`,tones:`Teintes`,tonesNote:`Utilisez Meter pour une part d’un quota fixe, et Progress pour une tâche qui avance.`,usage:`Utilisation`,scene:`Espace de stockage`,sceneNote:`Chaque catégorie dispose d’un quota de 50 Go.`,audio:`Enregistrements`,attached:`Pièces jointes`,exported:`Exports`},code:{basic:`import { Meter } from "./ui/meter";

export function Basic() {
  return <Meter value={60} label="Utilisation" style={{ width: 320 }} />;
}`,tones:`import { Meter } from "./ui/meter";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Meter
        tone="accent"
        value={20}
        label="Utilisation"
        style={{ width: 200 }}
      />
      <Meter
        tone="success"
        value={36}
        label="Utilisation"
        style={{ width: 200 }}
      />
      <Meter tone="ai" value={52} label="Utilisation" style={{ width: 200 }} />
      <Meter
        tone="warning"
        value={68}
        label="Utilisation"
        style={{ width: 200 }}
      />
      <Meter
        tone="danger"
        value={84}
        label="Utilisation"
        style={{ width: 200 }}
      />
    </div>
  );
}`,"with-label":`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function WithLabel() {
  return (
    <Meter value={41.2} max={50} style={{ width: 360 }}>
      <MeterLabel>Pièces jointes</MeterLabel>
      <MeterValue>{() => "41.2 GB"}</MeterValue>
    </Meter>
  );
}`,storage:`import { Meter, MeterLabel, MeterValue } from "./ui/meter";

export function Storage() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Meter value={18.4} max={50} tone="accent">
        <MeterLabel>Enregistrements</MeterLabel>
        <MeterValue>{() => "18.4 GB"}</MeterValue>
      </Meter>
      <Meter value={41.2} max={50} tone="warning">
        <MeterLabel>Pièces jointes</MeterLabel>
        <MeterValue>{() => "41.2 GB"}</MeterValue>
      </Meter>
      <Meter value={2.6} max={50} tone="success">
        <MeterLabel>Exports</MeterLabel>
        <MeterValue>{() => "2.6 GB"}</MeterValue>
      </Meter>
    </div>
  );
}`}};export{e as default};