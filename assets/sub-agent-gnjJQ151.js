var e={texts:{basic:`Terminé`,basicNote:`Une fois sa tâche finie, le sous-agent affiche sa conclusion et replie ses étapes sur une ligne dépliable.`,open:`Déplié`,running:`En cours`,failed:`Échec`,scene:`Plusieurs sous-agents`,again:`Rejouer`,venue:`Salle`,venueText:`Trouver une salle de 40 places près de la gare`,collecting:`Repérage des salles à moins de dix minutes de la gare`,collected:`12 salles repérées à moins de dix minutes de la gare`,checking:`Vérification des disponibilités pour le 14 mars`,checked:`Quatre salles disponibles le 14 mars`,venueResult:`Quatre salles conviennent. La moins chère est la salle 1 de la maison des associations, à 95 € la demi-journée.`,lunch:`Déjeuner`,lunchText:`Comparer les plateaux-repas de trois traiteurs`,looking:`Recherche de traiteurs livrant 40 plateaux-repas`,looked:`Trois traiteurs trouvés pour 40 plateaux-repas`,asking:`Vérification de la prise en charge des allergies`,asked:`Prise en charge des allergies vérifiée`,comparing:`Comparaison du tarif par plateau`,compared:`Tarifs par plateau comparés`,lunchResult:`Les trois acceptent d’ajuster le nombre de convives jusqu’à la veille à midi. Un seul propose des menus sans œufs ni gluten.`,material:`Supports`,materialText:`Synthétiser les questionnaires de retour de l’an dernier`,searched:`Formulaires retrouvés dans le dossier partagé`,locked:`Impossible d’ouvrir le fichier de l’an dernier`,materialResult:`Le fichier est protégé par mot de passe. Camille l’avait créé l’an dernier et devrait pouvoir l’ouvrir.`},code:{basic:`import { Subagent } from "./ui/sub-agent";

export function Basic() {
  return (
    <Subagent
      name="Salle"
      text="Trouver une salle de 40 places près de la gare"
      state="done"
      durationMs={8700}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "12 salles repérées à moins de dix minutes de la gare",
          durationMs: 3400,
        },
        {
          id: "check",
          state: "done",
          text: "Quatre salles disponibles le 14 mars",
          durationMs: 5300,
        },
      ]}
      result="Quatre salles conviennent. La moins chère est la salle 1 de la maison des associations, à 95 € la demi-journée."
      style={{ width: 560 }}
    />
  );
}`,"held-open":`import { Subagent } from "./ui/sub-agent";

export function HeldOpen() {
  return (
    <Subagent
      defaultOpen
      name="Salle"
      text="Trouver une salle de 40 places près de la gare"
      state="done"
      durationMs={8700}
      result="Quatre salles conviennent. La moins chère est la salle 1 de la maison des associations, à 95 € la demi-journée."
      style={{ width: 560 }}
    />
  );
}`,running:`import { useState } from "react";
import { Subagent } from "./ui/sub-agent";

export function Running() {
  const [since] = useState(() => Date.now() - 4000);
  return (
    <Subagent
      name="Salle"
      text="Trouver une salle de 40 places près de la gare"
      state="running"
      since={since}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "12 salles repérées à moins de dix minutes de la gare",
          durationMs: 3400,
        },
        {
          id: "check",
          state: "running",
          text: "Vérification des disponibilités pour le 14 mars",
        },
      ]}
      style={{ width: 560 }}
    />
  );
}`,failed:`import { Subagent } from "./ui/sub-agent";

export function Failed() {
  return (
    <Subagent
      name="Supports"
      text="Synthétiser les questionnaires de retour de l’an dernier"
      state="failed"
      durationMs={6100}
      steps={[
        {
          id: "search",
          state: "done",
          text: "Formulaires retrouvés dans le dossier partagé",
        },
        {
          id: "open",
          state: "failed",
          text: "Impossible d’ouvrir le fichier de l’an dernier",
        },
      ]}
      result="Le fichier est protégé par mot de passe. Camille l’avait créé l’an dernier et devrait pouvoir l’ouvrir."
      style={{ width: 560 }}
    />
  );
}`,team:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Subagent } from "./ui/sub-agent";

export function Team() {
  const [step, setStep] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (step === 3) return undefined;
    const timer = window.setTimeout(() => setStep(step + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [step]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setStep(0);
          setSince(Date.now());
        }}
      >
        Rejouer
      </Button>
      <Subagent
        key={\`venue-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="Salle"
        text="Trouver une salle de 40 places près de la gare"
        state={step < 2 ? "running" : "done"}
        since={since}
        durationMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text:
              step < 1
                ? "Repérage des salles à moins de dix minutes de la gare"
                : "12 salles repérées à moins de dix minutes de la gare",
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "Vérification des disponibilités pour le 14 mars"
                : "Quatre salles disponibles le 14 mars",
          },
        ]}
        result={
          step < 2
            ? undefined
            : "Quatre salles conviennent. La moins chère est la salle 1 de la maison des associations, à 95 € la demi-journée."
        }
      />
      <Subagent
        key={\`lunch-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="Déjeuner"
        text="Comparer les plateaux-repas de trois traiteurs"
        state={step < 3 ? "running" : "done"}
        since={since}
        durationMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text:
              step < 2
                ? "Recherche de traiteurs livrant 40 plateaux-repas"
                : "Trois traiteurs trouvés pour 40 plateaux-repas",
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "Vérification de la prise en charge des allergies"
                : "Prise en charge des allergies vérifiée",
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text:
              step < 3
                ? "Comparaison du tarif par plateau"
                : "Tarifs par plateau comparés",
          },
        ]}
        result={
          step < 3
            ? undefined
            : "Les trois acceptent d’ajuster le nombre de convives jusqu’à la veille à midi. Un seul propose des menus sans œufs ni gluten."
        }
      />
    </div>
  );
}`}};export{e as default};