var e={texts:{basic:`Terminé`,basicNote:`Une fois l’exécution finie, la liste se replie sur une ligne de résumé dépliable au clic.`,running:`En cours`,failed:`Échec`,list:`Liste seule`,listNote:`Utilisez AgentStepList seul lorsque le conteneur parent affiche déjà un en-tête.`,scene:`Exécution en direct`,again:`Rejouer`,export:`Factures de novembre exportées`,compare:`Rapprochement effectué avec les règlements reçus`,comparing:`Rapprochement avec les règlements reçus`,find:`Trois factures échues identifiées`,finding:`Recherche des factures échues`,looked:`Coordonnées clients récupérées`,drafted:`Brouillon de relance préparé`,lookup:`Récupérer les coordonnées clients`,lost:`Impossible d’accéder aux coordonnées clients`,draft:`Préparer un e-mail de relance`,found:`125 factures sur 128 sont réglées. Les trois restantes ont plus de 30 jours de retard.`,noAccess:`Je n’ai pas accès aux fiches clients. Dès qu’un administrateur m’aura ouvert les droits, je pourrai reprendre ici.`},code:{basic:`import { CodeCommand } from "./ui/code-block";
import { AgentSteps } from "./ui/agent-steps";

export function Basic() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Factures de novembre exportées",
          durationMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        {
          id: "compare",
          state: "done",
          text: "Rapprochement effectué avec les règlements reçus",
          durationMs: 14_300,
        },
        {
          id: "find",
          state: "done",
          text: "Trois factures échues identifiées",
          durationMs: 4100,
          detail:
            "125 factures sur 128 sont réglées. Les trois restantes ont plus de 30 jours de retard.",
        },
        {
          id: "lookup",
          state: "done",
          text: "Coordonnées clients récupérées",
          durationMs: 7600,
        },
        {
          id: "draft",
          state: "done",
          text: "Brouillon de relance préparé",
          durationMs: 5800,
        },
      ]}
    />
  );
}`,running:`import { useState } from "react";
import { AgentSteps } from "./ui/agent-steps";

export function Running() {
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <AgentSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Factures de novembre exportées",
          durationMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "Rapprochement avec les règlements reçus",
        },
        {
          id: "lookup",
          state: "waiting",
          text: "Récupérer les coordonnées clients",
        },
      ]}
    />
  );
}`,failed:`import { AgentSteps } from "./ui/agent-steps";

export function Failed() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={24_600}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Factures de novembre exportées",
          durationMs: 6200,
        },
        {
          id: "lookup",
          state: "failed",
          text: "Impossible d’accéder aux coordonnées clients",
          detail:
            "Je n’ai pas accès aux fiches clients. Dès qu’un administrateur m’aura ouvert les droits, je pourrai reprendre ici.",
        },
        {
          id: "draft",
          state: "waiting",
          text: "Préparer un e-mail de relance",
        },
      ]}
    />
  );
}`,"list-only":`import { AgentStepList } from "./ui/agent-steps";

export function ListOnly() {
  return (
    <AgentStepList
      style={{ width: 560 }}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Factures de novembre exportées",
          durationMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "Rapprochement avec les règlements reçus",
        },
        {
          id: "draft",
          state: "waiting",
          text: "Préparer un e-mail de relance",
        },
      ]}
    />
  );
}`,"at-work":`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { AgentSteps } from "./ui/agent-steps";

export function AtWork() {
  const [done, setDone] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1700);
    return () => window.clearTimeout(timer);
  }, [done]);
  const stateOf = (index: number) =>
    index < done ? "done" : index === done ? "running" : "waiting";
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
          setDone(0);
          setSince(Date.now());
        }}
      >
        Rejouer
      </Button>
      <AgentSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        durationMs={done === 5 ? 8500 : undefined}
        steps={[
          {
            id: "export",
            state: stateOf(0),
            text: "Factures de novembre exportées",
          },
          {
            id: "compare",
            state: stateOf(1),
            text:
              done > 1
                ? "Rapprochement effectué avec les règlements reçus"
                : "Rapprochement avec les règlements reçus",
          },
          {
            id: "find",
            state: stateOf(2),
            text:
              done > 2
                ? "Trois factures échues identifiées"
                : "Recherche des factures échues",
          },
          {
            id: "lookup",
            state: stateOf(3),
            text:
              done > 3
                ? "Coordonnées clients récupérées"
                : "Récupérer les coordonnées clients",
          },
          {
            id: "draft",
            state: stateOf(4),
            text:
              done > 4
                ? "Brouillon de relance préparé"
                : "Préparer un e-mail de relance",
          },
        ]}
      />
    </div>
  );
}`}};export{e as default};