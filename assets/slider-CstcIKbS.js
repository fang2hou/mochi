var e={texts:{basic:`Exemple de base`,withValue:`Avec libellé et valeur`,percent:`Pourcentage`,disabled:`Désactivé`,volume:`Volume`,share:`Part`,light:`Luminosité`,range:`Plage`,hours:`Plage ouvrée`,from:`Début`,to:`Fin`,scene:`Taille de lecture`,textSize:`Taille du texte`,text:`Ajustez le corps du texte pour une lecture confortable.`},code:{basic:`import { Slider } from "./ui/slider";

export function Basic() {
  return (
    <Slider aria-label="Volume" defaultValue={60} style={{ width: 360 }} />
  );
}`,"with-value":`import { Slider } from "./ui/slider";

export function WithValue() {
  return (
    <Slider label="Volume" showValue defaultValue={40} style={{ width: 360 }} />
  );
}`,percent:`import { Slider } from "./ui/slider";

export function Percent() {
  return (
    <Slider
      label="Part"
      showValue
      defaultValue={0.25}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 360 }}
    />
  );
}`,range:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function Range() {
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <Slider
      label="Plage ouvrée"
      showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
      thumbLabels={["Début", "Fin"]}
      min={0}
      max={24}
      minStepsBetweenValues={1}
      value={hours}
      onValueChange={setHours}
      style={{ width: 360 }}
    />
  );
}`,disabled:`import { Slider } from "./ui/slider";

export function Disabled() {
  return (
    <Slider
      label="Luminosité"
      showValue
      defaultValue={70}
      disabled
      style={{ width: 360 }}
    />
  );
}`,"reading-size":`import { useState } from "react";
import { Slider } from "./ui/slider";

export function ReadingSize() {
  const [size, setSize] = useState(18);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Slider
        label="Taille du texte"
        showValue={(_, [value]) => \`\${value}px\`}
        min={12}
        max={28}
        value={size}
        onValueChange={setSize}
      />
      <p style={{ height: 80, margin: 0, lineHeight: 1.5, fontSize: size }}>
        Ajustez le corps du texte pour une lecture confortable.
      </p>
    </div>
  );
}`}};export{e as default};