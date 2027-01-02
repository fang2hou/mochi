var e={texts:{basic:`Exemple de base`,labelled:`Avec libellé et valeur`,empty:`Vide`,barely:`Proche de zéro`,complete:`Terminée`,unknown:`Indéterminée`,tones:`Teintes`,importing:`Avancement de l’import`,edges:`Cas limites`,edgesNote:`Gère proprement 0 %, les valeurs proches de zéro, 100 % et le chargement indéterminé.`,loading:`Avancement du chargement`,scene:`Import de fichiers`,sceneNote:`Les chiffres gardent une chasse fixe pour éviter tout décalage de mise en page.`,files:`Import des fichiers`,done:(e,t)=>`${e} sur ${t}`,back:`Reculer`,forward:`Avancer`},code:{basic:`import { Progress } from "./ui/progress";

export function Basic() {
  return (
    <Progress
      value={40}
      label="Avancement du chargement"
      style={{ width: 320 }}
    />
  );
}`,tones:`import { Progress } from "./ui/progress";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress tone="success" value={18} label="Avancement de l’import" />
      <Progress tone="accent" value={36} label="Avancement de l’import" />
      <Progress tone="ai" value={54} label="Avancement de l’import" />
      <Progress tone="warning" value={72} label="Avancement de l’import" />
      <Progress tone="danger" value={90} label="Avancement de l’import" />
    </div>
  );
}`,labelled:`import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function Labelled() {
  return (
    <div style={{ width: 320 }}>
      <Progress value={45}>
        <ProgressLabel>Import des fichiers</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  );
}`,empty:`import { Progress } from "./ui/progress";

export function Empty() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress
        value={0}
        label="Avancement du chargement"
        style={{ width: 320 }}
      />
    </div>
  );
}`,"barely-begun":`import { Progress } from "./ui/progress";

export function BarelyBegun() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress
        value={2}
        label="Avancement du chargement"
        style={{ width: 320 }}
      />
    </div>
  );
}`,complete:`import { Progress } from "./ui/progress";

export function Complete() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress
        value={100}
        label="Avancement du chargement"
        style={{ width: 320 }}
      />
    </div>
  );
}`,"unknown-length":`import { Progress } from "./ui/progress";

export function UnknownLength() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Progress
        value={null}
        label="Avancement du chargement"
        style={{ width: 320 }}
      />
    </div>
  );
}`,"importing-files":`import { useState } from "react";
import { Button } from "./ui/button";
import { Progress, ProgressLabel, ProgressValue } from "./ui/progress";

export function ImportingFiles() {
  const [finished, setFinished] = useState(3);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Progress value={finished} max={8}>
        <ProgressLabel>Import des fichiers</ProgressLabel>
        <ProgressValue>{() => \`\${finished} sur \${8}\`}</ProgressValue>
      </Progress>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          size="small"
          disabled={finished === 0}
          onClick={() => setFinished(finished - 1)}
        >
          Reculer
        </Button>
        <Button
          tone="primary"
          size="small"
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          Avancer
        </Button>
      </div>
    </div>
  );
}`}};export{e as default};