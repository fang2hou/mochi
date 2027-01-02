var e={texts:{compared:`Évolution sur un mois`,comparedNote:`better indique si une hausse ou une baisse est positive. Sans cette propriété, la variation reste neutre.`,orders:`Commandes`,returns:`Retours`,visitors:`Visiteurs`,since:`sur un mois`,basic:`Exemple de base`,main:`Indicateur principal`,noted:`Avec note`,long:`Valeur longue`,loading:`Chargement`,mainNote:`Passez primary pour mettre en avant au plus une statistique clé dans un groupe.`,loadingNote:`La tuile conserve sa hauteur pendant le chargement pour éviter tout décalage autour d’elle.`,figures:`Groupe de statistiques`,month:`Ce mois-ci`,made:`Documents`,items:`créés`,time:`Temps actif`,change:`En hausse de 12 %`,hours:`heures`,cost:`Coût`,toggle:`État de chargement`,spent:`1 240 €`},code:{basic:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Basic() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value="128" unit="créés" />
        <StatTile label="Temps actif" value="46.5" unit="heures" />
      </StatGroup>
    </Card>
  );
}`,main:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Main() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value="128" unit="créés" primary />
        <StatTile label="Temps actif" value="46.5" unit="heures" />
      </StatGroup>
    </Card>
  );
}`,"with-note":`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function WithNote() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label="Temps actif"
          note="En hausse de 12 %"
          value="46.5"
          unit="heures"
        />
      </StatGroup>
    </Card>
  );
}`,compared:`import { Card } from "./ui/card";
import { StatChange } from "./ui/stat-change";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Compared() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label="Commandes"
          value="264"
          change={<StatChange value={0.12} better="up" note="sur un mois" />}
        />
        <StatTile
          label="Retours"
          value="19"
          change={<StatChange value={0.08} better="down" note="sur un mois" />}
        />
        <StatTile
          label="Visiteurs"
          value="1,820"
          change={<StatChange value={-0.034} note="sur un mois" />}
        />
      </StatGroup>
    </Card>
  );
}`,"long-value":`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function LongValue() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value="128" unit="créés" />
        <StatTile label="Coût" value="1 240 €" wrap />
      </StatGroup>
    </Card>
  );
}`,loading:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Loading() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value={undefined} unit="créés" />
        <StatTile label="Temps actif" value={undefined} unit="heures" />
      </StatGroup>
    </Card>
  );
}`,month:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Month() {
  const [loaded, setLoaded] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 620, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>Ce mois-ci</CardTitle>
        </CardHeader>
        <StatGroup>
          <StatTile
            label="Documents"
            value={loaded ? "128" : undefined}
            unit="créés"
            primary
          />
          <StatTile
            label="Temps actif"
            note="En hausse de 12 %"
            value={loaded ? "46.5" : undefined}
            unit="heures"
          />
          <StatTile label="Coût" value={loaded ? "1 240 €" : undefined} wrap />
        </StatGroup>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        État de chargement
      </Button>
    </div>
  );
}`}};export{e as default};