var e={texts:{basic:`Exemple de base`,arrow:`Conteneur étroit`,stacked:`Boutons empilés`,basicNote:``,arrowNote:`Quand la place manque, le bouton secondaire se replie en flèche. Son libellé réapparaît au survol ou au focus.`,back:`Retour à la liste`,start:`Démarrer`,scene:`Dans une carte`,prepare:`Prêt à démarrer`,prepareText:`Huit points à l’ordre du jour. Vous pourrez en ajouter d’autres en cours de réunion.`,width:`Autre largeur`},code:{basic:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "Retour à la liste", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Démarrer", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,"with-arrow":`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "Retour à la liste", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Démarrer", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,stacked:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "Retour à la liste", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "Démarrer", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,"in-a-card":`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        Autre largeur
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>Prêt à démarrer</CardTitle>
        </CardHeader>
        Huit points à l’ordre du jour. Vous pourrez en ajouter d’autres en cours
        de réunion.
        <ButtonPair
          first={{ label: "Retour à la liste", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "Démarrer", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`}};export{e as default};