var e={texts:{basic:`Modèle seul`,effort:`Modèle et effort de réflexion`,effortNote:`Le déclencheur garde une largeur fixe d’un choix à l’autre pour ne pas décaler les boutons voisins.`,disabled:`Désactivé`,standard:`Standard`,standardNote:`Pour les tâches courantes`,fast:`Rapide`,fastNote:`Réponses brèves aux questions simples`,deep:`Approfondi`,deepNote:`Prend plus de temps sur les dossiers complexes`,short:`Faible`,shortNote:`Répond sans délai`,medium:`Moyen`,mediumNote:`Réfléchit selon le besoin`,long:`Élevé`,longNote:`Vérifie son travail sur les cas difficiles`},code:{basic:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function Basic() {
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        {
          value: "standard",
          label: "Standard",
          note: "Pour les tâches courantes",
        },
        {
          value: "fast",
          label: "Rapide",
          note: "Réponses brèves aux questions simples",
        },
        {
          value: "deep",
          label: "Approfondi",
          note: "Prend plus de temps sur les dossiers complexes",
        },
      ]}
      model={model}
      onModelChange={setModel}
    />
  );
}`,"with-effort":`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function WithEffort() {
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <ModelPicker
      models={[
        {
          value: "standard",
          label: "Standard",
          note: "Pour les tâches courantes",
        },
        {
          value: "fast",
          label: "Rapide",
          note: "Réponses brèves aux questions simples",
        },
        {
          value: "deep",
          label: "Approfondi",
          note: "Prend plus de temps sur les dossiers complexes",
        },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: "Faible", note: "Répond sans délai" },
        { value: "medium", label: "Moyen", note: "Réfléchit selon le besoin" },
        {
          value: "long",
          label: "Élevé",
          note: "Vérifie son travail sur les cas difficiles",
        },
      ]}
      effort={effort}
      onEffortChange={setEffort}
    />
  );
}`,disabled:`import { ModelPicker } from "./ui/model-picker";

export function Disabled() {
  return (
    <ModelPicker
      disabled
      models={[{ value: "standard", label: "Standard" }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: "Moyen" }]}
      effort="medium"
    />
  );
}`}};export{e as default};