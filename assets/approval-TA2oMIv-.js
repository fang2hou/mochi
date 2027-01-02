var e={texts:{allowed:`Autorisé`,allowedAlways:`Toujours autorisé`,refused:`Refusé`,scene:`Demande d’approbation`,sceneNote:`L’utilisateur autorise ou refuse en un clic, ou saisit d’abord une consigne différente.`,instead:`ex. seulement pour ce mois-ci`,again:`Redemander`,mail:`Je souhaite envoyer un rappel par e-mail à trois clients pour une facture échue.`,mailFacts:[[`À`,`Service comptabilité des trois clients`],[`Objet`,`Votre facture de novembre`],[`Envoi`,`Aujourd’hui à 15 h`]],always:`Option « Toujours autoriser »`,alwaysNote:`Proposez cette option sur les actions récurrentes qu’on ne veut pas revalider à chaque fois.`,command:`Je dois exécuter cette commande pour mettre à jour le bilan des ventes.`,consent:`Oui ou non uniquement`,consentNote:`Passez hideReply pour masquer le champ texte quand seule une réponse binaire a du sens, comme l’accord d’enregistrement.`,record:`Je souhaite enregistrer la réunion afin de préparer le compte rendu.`,calendar:`Je souhaite déplacer la réunion d’équipe de la semaine prochaine du mardi 10 h au jeudi 14 h.`,calendarFacts:[[`Participants`,`Camille Moreau, Thomas Bernard et quatre autres`]],share:`Je souhaite partager le dossier des devis avec des personnes extérieures à l’entreprise.`,shareFacts:[[`Accès`,`Toute personne disposant du lien`]],folder:`Je souhaite enregistrer le compte rendu dans le dossier « Préparation 2026 ».`,said:`Envoie plutôt à chaque client son propre devis en PDF.`,by:`Camille Moreau`},code:{basic:`import { useState } from "react";
import { Approval, type Decision } from "./ui/approval";
import { Button } from "./ui/button";

export function Basic() {
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-6)",
        width: 560,
      }}
    >
      <Approval
        key={round}
        request="Je souhaite envoyer un rappel par e-mail à trois clients pour une facture échue."
        facts={[
          ["À", "Service comptabilité des trois clients"],
          ["Objet", "Votre facture de novembre"],
          ["Envoi", "Aujourd’hui à 15 h"],
        ]}
        decision={decision}
        onDecide={setDecision}
      />
      <Button
        tone="quiet"
        size="compact"
        disabled={decision === undefined}
        onClick={() => {
          setDecision(undefined);
          setRound(round + 1);
        }}
      >
        Redemander
      </Button>
    </div>
  );
}`,"with-always":`import { Approval } from "./ui/approval";
import { CodeCommand } from "./ui/code-block";

export function WithAlways() {
  return (
    <Approval
      request="Je dois exécuter cette commande pour mettre à jour le bilan des ventes."
      allowAlways
      insteadPlaceholder="ex. seulement pour ce mois-ci"
      style={{ width: 560 }}
    >
      <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
    </Approval>
  );
}`,"yes-or-no":`import { Approval } from "./ui/approval";

export function YesOrNo() {
  return (
    <Approval
      request="Je souhaite enregistrer la réunion afin de préparer le compte rendu."
      hideReply
      style={{ width: 560 }}
    />
  );
}`,allowed:`import { Approval } from "./ui/approval";

export function Allowed() {
  return (
    <Approval
      request="Je souhaite déplacer la réunion d’équipe de la semaine prochaine du mardi 10 h au jeudi 14 h."
      facts={[
        ["Participants", "Camille Moreau, Thomas Bernard et quatre autres"],
      ]}
      decision="allowed"
      decidedBy={["Camille Moreau", "14:32"]}
      style={{ width: 560 }}
    />
  );
}`,"allowed-always":`import { Approval } from "./ui/approval";

export function AllowedAlways() {
  return (
    <Approval
      request="Je souhaite enregistrer le compte rendu dans le dossier « Préparation 2026 »."
      decision="always"
      style={{ width: 560 }}
    />
  );
}`,refused:`import { Approval } from "./ui/approval";

export function Refused() {
  return (
    <Approval
      request="Je souhaite partager le dossier des devis avec des personnes extérieures à l’entreprise."
      facts={[["Accès", "Toute personne disposant du lien"]]}
      decision="refused"
      reply="Envoie plutôt à chaque client son propre devis en PDF."
      decidedBy={["Camille Moreau", "14:35"]}
      style={{ width: 560 }}
    />
  );
}`}};export{e as default};