var e={texts:{basic:`Exemple de base`,basicNote:`Utilisez Chip pour des catégories, attributs ou filtres actifs, et Badge pour un état court.`,tones:`Teintes`,before:`Avant la réunion`,guests:`Participants`,client:`Client`,logged:`Enregistré`,unsaved:`Non enregistré`,three:`3 points`,ai:`Suggestion IA`,deeper:`Sur fond teinté`,leading:`Icône en tête`,loggedAt:`Enregistré à 14 h 32`,trailing:`Élément en fin`,name:`Clara Moreau`,scene:`État d’enregistrement`,sceneNote:`Cliquez sur le titre du document pour faire défiler les états.`,title:`Bilan d’activité T4`,editing:`Modification`,saving:`Enregistrement`,saved:`Enregistré`,remove:`Supprimable`,filters:`Filtres actifs`,filtersLabel:`Filtres`,filterSize:`Taille M`,filterColour:`Sauge`,filterPrice:`Moins de 80 €`,filterStock:`En stock`,clearAll:`Tout effacer`,restore:`Réinitialiser`},code:{basic:`import { Chip } from "./ui/chip";

export function Basic() {
  return <Chip>Avant la réunion</Chip>;
}`,tones:`import { Chip } from "./ui/chip";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Chip tone="neutral">Avant la réunion</Chip>
      <Chip tone="quiet">Participants</Chip>
      <Chip tone="accent">Client</Chip>
      <Chip tone="success">Enregistré</Chip>
      <Chip tone="warning">Non enregistré</Chip>
      <Chip tone="danger">3 points</Chip>
      <Chip tone="ai">Suggestion IA</Chip>
    </div>
  );
}`,"on-sunken":`import { Chip } from "./ui/chip";

export function OnSunken() {
  return (
    <div
      style={{
        padding: "var(--space-4)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-sunken)",
      }}
    >
      <Chip tone="white">14:30</Chip>
    </div>
  );
}`,"with-icon":`import { Building2, Check } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Chip tone="accent" leading={<Icon icon={Building2} size={14} />}>
        Client
      </Chip>
      <Chip tone="success" leading={<Icon icon={Check} size={14} />}>
        Enregistré à 14 h 32
      </Chip>
    </div>
  );
}`,trailing:`import { X } from "lucide-react";
import { Chip } from "./ui/chip";
import { Icon } from "./ui/icon";

export function Trailing() {
  return <Chip trailing={<Icon icon={X} size={14} />}>Clara Moreau</Chip>;
}`,removable:`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function Removable() {
  const [isThere, setIsThere] = useState(true);
  return isThere ? (
    <Chip onRemove={() => setIsThere(false)}>Clara Moreau</Chip>
  ) : (
    <Button tone="ghost" size="compact" onClick={() => setIsThere(true)}>
      Réinitialiser
    </Button>
  );
}`,"active-filters":`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";

export function ActiveFilters() {
  const all = ["Taille M", "Sauge", "Moins de 80 €", "En stock"];
  const [filters, setFilters] = useState(all);
  return (
    <div
      role="group"
      aria-label="Filtres"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "var(--group-gap)",
        width: 520,
      }}
    >
      {filters.map((filter) => (
        <Chip
          key={filter}
          onRemove={() => setFilters(filters.filter((each) => each !== filter))}
        >
          {filter}
        </Chip>
      ))}
      <Button
        tone="plain"
        size="compact"
        onClick={() => setFilters(filters.length > 0 ? [] : all)}
      >
        {filters.length > 0 ? "Tout effacer" : "Réinitialiser"}
      </Button>
    </div>
  );
}`,"saving-state":`import { useState } from "react";
import { Button } from "./ui/button";
import { Chip } from "./ui/chip";
import { DrawnCheck, Thinking } from "./ui/feedback";

export function SavingState() {
  const [step, setStep] = useState(0);
  const state = step % 3;
  return (
    <Button tone="plain" onClick={() => setStep(step + 1)}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          fontSize: "var(--text-lead)",
        }}
      >
        <strong>Bilan d’activité T4</strong>
        <Chip
          tone={state === 2 ? "success" : "quiet"}
          style={{ justifyContent: "center", minWidth: 120 }}
          leading={state === 2 ? <DrawnCheck size={16} /> : undefined}
        >
          {state === 0 && "Modification"}
          {state === 1 && <Thinking label="Enregistrement" />}
          {state === 2 && "Enregistré"}
        </Chip>
      </span>
    </Button>
  );
}`}};export{e as default};