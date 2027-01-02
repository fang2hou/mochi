var e={texts:{basic:`Exemple de base`,atRest:`Au repos`,workingTitle:`En cours`,doneTitle:`Terminé`,failedTitle:`Échec`,failedNote:`Annonce l’échec aux lecteurs d’écran et permet de réessayer aussitôt.`,notSaved:`Impossible d’enregistrer`,thinking:`Points d’attente`,check:`Coche animée`,states:`États`,statesNote:`Le bouton conserve la même largeur au repos, pendant l’action et une fois terminé, sans décaler ses voisins.`,saveChanges:`Enregistrer`,copy:`Copier`,rewrite:`Reformuler`,alone:`Seuls`,drafting:`Rédaction`,working:`En cours`,again:`Rejouer`,scene:`Actions asynchrones`,sceneNote:`Cliquez sur un bouton pour voir le spinner, la coche et l’impulsion de bordure en fin d’action.`,saving:`Enregistrement`,saved:`Enregistré`,copyMinutes:`Copier les notes`,copying:`Copie`,copied:`Copié`,summarise:`Résumer`,writing:`Synthèse`,written:`Terminé`},code:{basic:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Basic() {
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1400));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      Enregistrer
    </FeedbackButton>
  );
}`,"at-rest":`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function AtRest() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="idle"
        leading={<Icon icon={Save} />}
      >
        Enregistrer
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="idle"
        leading={<Icon icon={Copy} />}
      >
        Copier
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="idle"
        trailing={<Icon icon={ArrowRight} />}
      >
        Reformuler
      </FeedbackButton>
    </div>
  );
}`,working:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Working() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="working"
        leading={<Icon icon={Save} />}
      >
        Enregistrer
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="working"
        leading={<Icon icon={Copy} />}
      >
        Copier
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="working"
        trailing={<Icon icon={ArrowRight} />}
      >
        Reformuler
      </FeedbackButton>
    </div>
  );
}`,done:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Done() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="done"
        leading={<Icon icon={Save} />}
      >
        Enregistrer
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="done"
        leading={<Icon icon={Copy} />}
      >
        Copier
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="done"
        trailing={<Icon icon={ArrowRight} />}
      >
        Reformuler
      </FeedbackButton>
    </div>
  );
}`,failed:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Failed() {
  const { state, run } = useFeedback();
  const save = async () => {
    await new Promise<void>((done) => setTimeout(done, 1400));
    throw new Error("No connection");
  };
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      failedLabel="Impossible d’enregistrer"
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      Enregistrer
    </FeedbackButton>
  );
}`,"thinking-dots":`import { Thinking } from "./ui/feedback";

export function ThinkingDots() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Thinking label="Rédaction" />
      <Thinking aria-label="En cours" />
    </div>
  );
}`,check:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Check() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
      }}
    >
      <span
        key={round}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          color: "var(--color-success)",
        }}
      >
        <DrawnCheck size={16} />
        <DrawnCheck />
      </span>
      <Button
        tone="quiet"
        size="compact"
        leading={<Icon icon={RefreshCw} />}
        onClick={() => setRound(round + 1)}
      >
        Rejouer
      </Button>
    </div>
  );
}`,"to-the-end":`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function ToTheEnd() {
  const saving = useFeedback();
  const copying = useFeedback();
  const writing = useFeedback();
  const wait = (ms: number) =>
    new Promise<void>((done) => setTimeout(done, ms));
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback={saving.state}
        workingLabel="Enregistrement"
        doneLabel="Enregistré"
        leading={<Icon icon={Save} />}
        onClick={() => void saving.run(() => wait(1400))}
      >
        Enregistrer
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        feedback={copying.state}
        workingLabel="Copie"
        doneLabel="Copié"
        leading={<Icon icon={Copy} />}
        onClick={() => void copying.run(() => wait(200))}
      >
        Copier les notes
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        feedback={writing.state}
        workingLabel="Synthèse"
        doneLabel="Terminé"
        onClick={() => void writing.run(() => wait(2400))}
      >
        Résumer
      </FeedbackButton>
    </div>
  );
}`}};export{e as default};