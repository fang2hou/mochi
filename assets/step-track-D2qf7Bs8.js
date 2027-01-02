var e={texts:{way:`En cours d’acheminement`,wayNote:`current désigne l’étape en cours. Les étapes précédentes sont marquées comme terminées.`,moving:`Avancement étape par étape`,move:`Étape suivante`,restart:`Recommencer`,cancelled:`Commande annulée`,label:`Suivi du colis`,ordered:`Commandé`,packed:`Préparé`,shipped:`Expédié`,delivered:`Livré`,orderedAt:`19 janv.`,packedAt:`20 janv.`,shippedAt:`20 janv.`,deliveredAt:`21 janv.`,withFacts:`Avec les détails de la commande`,number:`N° de commande`,arrival:`Livraison prévue`,sendTo:`Adresse`,address:`14 rue des Martyrs, 75009 Paris`,press:`Revenir à une étape`,pressNote:`Les étapes jusqu’à reached sont cliquables et onCurrentChange permet d’y revenir.`,checkout:`Commande`,addressStep:`Adresse`,shippingStep:`Livraison`,paymentStep:`Paiement`,checkStep:`Résumé`,place:`Lyon 6e`,speed:`Express`,failedTitle:`Étape en échec`,declined:`Carte refusée`,retry:`Changer de carte`,form:`Formulaire par étapes`,claim:`Note de frais`,tripStep:`Voyage`,costsStep:`Frais`,receiptsStep:`Reçus`,sendStep:`Envoi`,next:`Continuer`,back:`Retour`},code:{"on-its-way":`import { StepTrack } from "./ui/step-track";

export function OnItsWay() {
  return (
    <StepTrack
      style={{ width: 460 }}
      label="Suivi du colis"
      current="shipped"
      steps={[
        { id: "ordered", label: "Commandé", note: "19 janv." },
        { id: "packed", label: "Préparé", note: "20 janv." },
        { id: "shipped", label: "Expédié", note: "20 janv." },
        { id: "delivered", label: "Livré", note: "21 janv." },
      ]}
    />
  );
}`,"moving-on":`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function MovingOn() {
  const [at, setAt] = useState(0);
  const steps = [
    { id: "ordered", label: "Commandé" },
    { id: "packed", label: "Préparé" },
    { id: "shipped", label: "Expédié" },
    { id: "delivered", label: "Livré" },
  ];
  const isLast = at === steps.length - 1;
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <Button tone="secondary" onClick={() => setAt(isLast ? 0 : at + 1)}>
        {isLast ? "Recommencer" : "Étape suivante"}
      </Button>
      <StepTrack
        style={{ width: "100%" }}
        label="Suivi du colis"
        current={steps[at]?.id ?? "ordered"}
        steps={steps}
      />
    </div>
  );
}`,"going-back":`import { useState } from "react";
import { StepTrack } from "./ui/step-track";

export function GoingBack() {
  const [current, setCurrent] = useState("payment");
  return (
    <StepTrack
      style={{ width: 460 }}
      label="Commande"
      current={current}
      reached="payment"
      onCurrentChange={setCurrent}
      steps={[
        { id: "address", label: "Adresse", note: "Lyon 6e" },
        { id: "shipping", label: "Livraison", note: "Express" },
        { id: "payment", label: "Paiement" },
        { id: "check", label: "Résumé" },
      ]}
    />
  );
}`,"form-in-steps":`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function FormInSteps() {
  const [at, setAt] = useState(1);
  const [furthest, setFurthest] = useState(1);
  const steps = [
    { id: "trip", label: "Voyage" },
    { id: "costs", label: "Frais" },
    { id: "receipts", label: "Reçus" },
    { id: "send", label: "Envoi" },
  ];
  const goTo = (next: number) => {
    setAt(next);
    setFurthest(Math.max(furthest, next));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="ghost" disabled={at === 0} onClick={() => goTo(at - 1)}>
          Retour
        </Button>
        <Button
          tone="primary"
          disabled={at === steps.length - 1}
          onClick={() => goTo(at + 1)}
        >
          Continuer
        </Button>
      </div>
      <StepTrack
        label="Note de frais"
        current={steps[at]?.id ?? "trip"}
        reached={steps[furthest]?.id}
        onCurrentChange={(id) =>
          goTo(steps.findIndex((step) => step.id === id))
        }
        steps={steps}
      />
    </div>
  );
}`,"failed-step":`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function FailedStep() {
  const [current, setCurrent] = useState("payment");
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <StepTrack
        style={{ width: "100%" }}
        label="Commande"
        current={current}
        reached="payment"
        onCurrentChange={setCurrent}
        steps={[
          { id: "address", label: "Adresse", note: "Lyon 6e" },
          { id: "shipping", label: "Livraison", note: "Express" },
          {
            id: "payment",
            label: "Paiement",
            note: "Carte refusée",
            failed: true,
          },
          { id: "check", label: "Résumé" },
        ]}
      />
      <Button tone="secondary">Changer de carte</Button>
    </div>
  );
}`,cancelled:`import { StepTrack } from "./ui/step-track";

export function Cancelled() {
  return (
    <StepTrack
      cancelled
      style={{ width: 460 }}
      label="Suivi du colis"
      current="packed"
      steps={[
        { id: "ordered", label: "Commandé" },
        { id: "packed", label: "Préparé" },
        { id: "shipped", label: "Expédié" },
        { id: "delivered", label: "Livré" },
      ]}
    />
  );
}`,"with-order-details":`import { Fragment } from "react";
import { CopyButton } from "./ui/copy-button";
import { DescriptionList } from "./ui/metadata";
import { StepTrack } from "./ui/step-track";

export function WithOrderDetails() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <StepTrack
        label="Suivi du colis"
        current="ordered"
        steps={[
          { id: "ordered", label: "Commandé", note: "19 janv." },
          { id: "packed", label: "Préparé", note: "20 janv." },
          { id: "shipped", label: "Expédié" },
          { id: "delivered", label: "Livré", note: "21 janv." },
        ]}
      />
      <DescriptionList
        items={[
          [
            "N° de commande",
            <Fragment key="number">
              <span>KM-70596</span>
              <CopyButton text="KM-70596" />
            </Fragment>,
          ],
          ["Livraison prévue", "21 janv."],
          ["Adresse", "14 rue des Martyrs, 75009 Paris"],
        ]}
      />
    </div>
  );
}`}};export{e as default};