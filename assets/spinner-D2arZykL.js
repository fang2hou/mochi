var e={texts:{sizes:`Tailles`,leading:`Avec libellé`,form:`Par défaut`,formNote:`Le spinner reprend la couleur du texte voisin et s’intègre tel quel dans un bouton, un badge ou un champ.`,enlarged:`Grand`,button:`Dans un bouton`,badge:`Dans un badge`,field:`Dans un champ`,refresh:`Actualiser l’état`,checking:`Vérification`,sending:`Envoi`,syncing:`Synchro`,address:`Code postal`,addressValue:`44000`,addressNote:`Recherche de la commune`,loading:`Chargement`,scene:`Zone en chargement`,sceneNote:`Gardez une hauteur fixe pendant la recherche pour que la page ne saute pas à l’arrivée des résultats.`,contracts:`Contrats`,search:`Relancer`,searching:`Recherche dans les contrats`,searchingText:`Parcours des accords signés sur les trois dernières années…`,none:`Aucun contrat trouvé`,noneText:`Essayez un autre nom de client ou une autre année.`},code:{basic:`import { Spinner } from "./ui/spinner";

export function Basic() {
  return <Spinner size={20} label="Chargement" />;
}`,sizes:`import { Spinner } from "./ui/spinner";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Spinner size={12} />
      <Spinner size={14} />
      <Spinner size={16} />
      <Spinner size={20} />
      <Spinner size={24} />
    </div>
  );
}`,enlarged:`import { Spinner } from "./ui/spinner";

export function Enlarged() {
  return (
    <Spinner
      size={24}
      style={{ width: 72, height: 72, color: "var(--color-accent-ink)" }}
    />
  );
}`,"in-button":`import { RefreshCw } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function InButton() {
  const { state, run } = useFeedback();
  const refresh = () => new Promise<void>((done) => setTimeout(done, 2600));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      workingLabel="Vérification"
      leading={<Icon icon={RefreshCw} />}
      onClick={() => void run(refresh)}
    >
      Actualiser l’état
    </FeedbackButton>
  );
}`,leading:`import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

export function Leading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Spinner />} disabled>
        Envoi
      </Button>
      <Button tone="ai" size="small" leading={<Spinner />}>
        Vérification
      </Button>
    </div>
  );
}`,"in-badge":`import { Badge } from "./ui/badge";
import { Spinner } from "./ui/spinner";

export function InBadge() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral" leading={<Spinner size={12} />}>
        Synchro
      </Badge>
      <Badge tone="info" leading={<Spinner size={12} />}>
        Synchro
      </Badge>
      <Badge tone="warning" leading={<Spinner size={12} />}>
        Synchro
      </Badge>
      <Badge tone="success" leading={<Spinner size={12} />}>
        Synchro
      </Badge>
      <Badge tone="ai" leading={<Spinner size={12} />}>
        Synchro
      </Badge>
      <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
        Synchro
      </Badge>
    </div>
  );
}`,"in-field":`import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

export function InField() {
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 200 }}>
      <Input
        aria-label="Code postal"
        defaultValue="44000"
        trailing={<Spinner label="Recherche de la commune" />}
      />
      <Input
        size="compact"
        aria-label="Code postal"
        defaultValue="44000"
        trailing={<Spinner size={12} label="Recherche de la commune" />}
      />
    </div>
  );
}`,"contract-search":`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

export function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), 4000);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card
      outlined
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: "100%",
        maxWidth: 420,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-6)",
        }}
      >
        <strong>Contrats</strong>
        <Button
          tone="ghost"
          size="small"
          leading={<Icon icon={Play} />}
          disabled={searching}
          focusableWhenDisabled
          onClick={() => setSearching(true)}
        >
          Relancer
        </Button>
      </div>
      {searching ? (
        <EmptyState
          key="searching"
          role="status"
          icon={<Spinner size={24} />}
          title="Recherche dans les contrats"
          description="Parcours des accords signés sur les trois dernières années…"
        />
      ) : (
        <EmptyState
          key="none"
          icon={FileSearch}
          title="Aucun contrat trouvé"
          description="Essayez un autre nom de client ou une autre année."
        />
      )}
    </Card>
  );
}`}};export{e as default};