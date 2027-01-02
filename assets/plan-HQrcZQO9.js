var e={texts:{basic:`Avant de démarrer`,basicNote:`Le plan annonce les tâches à venir dès le départ et se replie d’un clic sur l’en-tête.`,stuck:`Bloqué`,finished:`Terminé`,finishedNote:`Passez defaultOpen={false} pour n’afficher que la ligne d’avancement tant qu’on ne déplie pas le bloc.`,named:`Titre personnalisé`,scene:`Avancement pas à pas`,again:`Rejouer`,title:`Arrivée des recrues`,check:`Confirmer l’équipe d’affectation des trois arrivants`,order:`Demander les ordinateurs et les badges aux services généraux`,account:`Créer les accès aux outils internes`,mail:`Préparer l’e-mail de bienvenue du premier jour`,tell:`Envoyer le programme du premier jour aux responsables`,missing:`En attente du matricule RH de l’un des arrivants. Je terminerai la création de ses accès dès qu’il sera attribué.`},code:{basic:`import { Plan } from "./ui/plan";

export function Basic() {
  return (
    <Plan
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "waiting",
          text: "Confirmer l’équipe d’affectation des trois arrivants",
        },
        {
          id: "order",
          state: "waiting",
          text: "Demander les ordinateurs et les badges aux services généraux",
        },
        {
          id: "account",
          state: "waiting",
          text: "Créer les accès aux outils internes",
        },
      ]}
    />
  );
}`,"with-title":`import { Plan } from "./ui/plan";

export function WithTitle() {
  return (
    <Plan
      title="Arrivée des recrues"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "Confirmer l’équipe d’affectation des trois arrivants",
        },
        {
          id: "order",
          state: "running",
          text: "Demander les ordinateurs et les badges aux services généraux",
        },
        {
          id: "account",
          state: "waiting",
          text: "Créer les accès aux outils internes",
        },
      ]}
    />
  );
}`,stuck:`import { Plan } from "./ui/plan";

export function Stuck() {
  return (
    <Plan
      title="Arrivée des recrues"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "Confirmer l’équipe d’affectation des trois arrivants",
        },
        {
          id: "order",
          state: "done",
          text: "Demander les ordinateurs et les badges aux services généraux",
        },
        {
          id: "account",
          state: "failed",
          text: "Créer les accès aux outils internes",
          detail:
            "En attente du matricule RH de l’un des arrivants. Je terminerai la création de ses accès dès qu’il sera attribué.",
        },
        {
          id: "mail",
          state: "waiting",
          text: "Préparer l’e-mail de bienvenue du premier jour",
        },
        {
          id: "tell",
          state: "waiting",
          text: "Envoyer le programme du premier jour aux responsables",
        },
      ]}
    />
  );
}`,finished:`import { Plan } from "./ui/plan";

export function Finished() {
  return (
    <Plan
      title="Arrivée des recrues"
      defaultOpen={false}
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "Confirmer l’équipe d’affectation des trois arrivants",
        },
        {
          id: "order",
          state: "done",
          text: "Demander les ordinateurs et les badges aux services généraux",
        },
        {
          id: "account",
          state: "done",
          text: "Créer les accès aux outils internes",
        },
        {
          id: "mail",
          state: "done",
          text: "Préparer l’e-mail de bienvenue du premier jour",
        },
        {
          id: "tell",
          state: "done",
          text: "Envoyer le programme du premier jour aux responsables",
        },
      ]}
    />
  );
}`,"at-work":`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Plan } from "./ui/plan";

export function AtWork() {
  const items = [
    "Confirmer l’équipe d’affectation des trois arrivants",
    "Demander les ordinateurs et les badges aux services généraux",
    "Créer les accès aux outils internes",
    "Préparer l’e-mail de bienvenue du premier jour",
    "Envoyer le programme du premier jour aux responsables",
  ];
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1800);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setDone(0)}>
        Rejouer
      </Button>
      <Plan
        title="Arrivée des recrues"
        style={{ justifySelf: "stretch" }}
        steps={items.map((text, index) => ({
          id: text,
          text,
          state: index < done ? "done" : index === done ? "running" : "waiting",
        }))}
      />
    </div>
  );
}`}};export{e as default};