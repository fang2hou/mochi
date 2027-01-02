var e={texts:{shrinking:`Hauteur variable`,coloured:`Fond teinté`,sideways:`Défilement horizontal`,wheel:`Défilement horizontal à la molette`,wheelNote:`Une molette verticale suffit pour faire défiler la bande. Arrivé au bout, c’est la page qui défile.`,wheelSwitch:`Défilement horizontal à la molette`,fades:`Fondus de bord et barre de défilement`,fadesNote:``,header:`En-tête fixe et défilement horizontal`,headerNote:`L’en-tête reste fixé en haut au défilement vertical et suit les colonnes à l’horizontal.`,p1:`Nous avons passé en revue toute la feuille de route du lancement prévu au printemps.`,p2:`La conception s’achève fin décembre et le développement démarre en janvier.`,p3:`Toutes les questions passent par une adresse unique, avec réponse sous un jour ouvré.`,p4:`Le tarif comprend des frais de mise en service et un abonnement mensuel reconduit chaque année.`,p5:`Nous reprenons les trois dernières années d’historique et archivons le reste.`,p6:`Deux sessions de formation sont prévues, avec enregistrement transmis dans la foulée.`,p7:`Le premier mois suivant la mise en ligne, un point aura lieu chaque jeudi.`,p8:`Lors de la prochaine séance, nous arrêterons l’ordre de réalisation des écrans.`,d1:`Gestion des commandes`,d2:`Refonte appli magasin`,d3:`Migration intranet`,d4:`Plateforme analytique`,d5:`Traduction du site`,d6:`Audit du suivi des temps`,d7:`Facturation dématérialisée`,d8:`Synchronisation des stocks`,d9:`Espace client unifié`,d10:`Boîte support partagée`,all:`Tout afficher`,three:`Afficher trois paragraphes`,sent:`Devis envoyé`,arranging:`Planification`,active:`Actif`,preparing:`À venir`,name:`Projet`,updated:`Mis à jour`,owner:`Responsable`,progress:`Avancement`,state:`État`,day:e=>`${e} déc.`,teams:[`Équipe ventes 1`,`Équipe ventes 2`,`Équipe ventes 3`]},code:{basic:`import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

const paragraph = {
  margin: 0,
  paddingBlock: "var(--space-4)",
  lineHeight: "var(--leading-heading)",
} as const;

export function Basic() {
  return (
    <Card style={{ width: 360, height: 240 }}>
      <ScrollArea style={{ height: "100%" }}>
        <p style={paragraph}>
          Nous avons passé en revue toute la feuille de route du lancement prévu
          au printemps.
        </p>
        <p style={paragraph}>
          La conception s’achève fin décembre et le développement démarre en
          janvier.
        </p>
        <p style={paragraph}>
          Toutes les questions passent par une adresse unique, avec réponse sous
          un jour ouvré.
        </p>
        <p style={paragraph}>
          Le tarif comprend des frais de mise en service et un abonnement
          mensuel reconduit chaque année.
        </p>
        <p style={paragraph}>
          Nous reprenons les trois dernières années d’historique et archivons le
          reste.
        </p>
        <p style={paragraph}>
          Deux sessions de formation sont prévues, avec enregistrement transmis
          dans la foulée.
        </p>
        <p style={paragraph}>
          Le premier mois suivant la mise en ligne, un point aura lieu chaque
          jeudi.
        </p>
        <p style={paragraph}>
          Lors de la prochaine séance, nous arrêterons l’ordre de réalisation
          des écrans.
        </p>
      </ScrollArea>
    </Card>
  );
}`,shrinking:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { TextMorph } from "./ui/text-morph";

const paragraph = {
  margin: 0,
  paddingBlock: "var(--space-4)",
  lineHeight: "var(--leading-heading)",
} as const;

export function Shrinking() {
  const [all, setAll] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 360, maxWidth: "100%", height: 240 }}>
        <ScrollArea style={{ height: "100%" }}>
          <p style={paragraph}>
            Nous avons passé en revue toute la feuille de route du lancement
            prévu au printemps.
          </p>
          <p style={paragraph}>
            La conception s’achève fin décembre et le développement démarre en
            janvier.
          </p>
          <p style={paragraph}>
            Toutes les questions passent par une adresse unique, avec réponse
            sous un jour ouvré.
          </p>
          {all && (
            <>
              <p style={paragraph}>
                Le tarif comprend des frais de mise en service et un abonnement
                mensuel reconduit chaque année.
              </p>
              <p style={paragraph}>
                Nous reprenons les trois dernières années d’historique et
                archivons le reste.
              </p>
              <p style={paragraph}>
                Deux sessions de formation sont prévues, avec enregistrement
                transmis dans la foulée.
              </p>
              <p style={paragraph}>
                Le premier mois suivant la mise en ligne, un point aura lieu
                chaque jeudi.
              </p>
              <p style={paragraph}>
                Lors de la prochaine séance, nous arrêterons l’ordre de
                réalisation des écrans.
              </p>
            </>
          )}
        </ScrollArea>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setAll(!all)}>
        <TextMorph
          text={all ? "Afficher trois paragraphes" : "Tout afficher"}
          variants={["Afficher trois paragraphes", "Tout afficher"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,"on-colour":`import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

const paragraph = {
  margin: 0,
  paddingBlock: "var(--space-4)",
  lineHeight: "var(--leading-heading)",
} as const;

export function OnColour() {
  return (
    <Card tone="accent" style={{ width: 360, height: 240 }}>
      <ScrollArea style={{ height: "100%" }}>
        <p style={paragraph}>
          Nous avons passé en revue toute la feuille de route du lancement prévu
          au printemps.
        </p>
        <p style={paragraph}>
          La conception s’achève fin décembre et le développement démarre en
          janvier.
        </p>
        <p style={paragraph}>
          Toutes les questions passent par une adresse unique, avec réponse sous
          un jour ouvré.
        </p>
        <p style={paragraph}>
          Le tarif comprend des frais de mise en service et un abonnement
          mensuel reconduit chaque année.
        </p>
        <p style={paragraph}>
          Nous reprenons les trois dernières années d’historique et archivons le
          reste.
        </p>
        <p style={paragraph}>
          Deux sessions de formation sont prévues, avec enregistrement transmis
          dans la foulée.
        </p>
        <p style={paragraph}>
          Le premier mois suivant la mise en ligne, un point aura lieu chaque
          jeudi.
        </p>
        <p style={paragraph}>
          Lors de la prochaine séance, nous arrêterons l’ordre de réalisation
          des écrans.
        </p>
      </ScrollArea>
    </Card>
  );
}`,sideways:`import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

export function Sideways() {
  return (
    <Card style={{ width: 360 }}>
      <ScrollArea horizontal>
        <div
          style={{
            display: "flex",
            gap: "var(--group-gap)",
            width: "max-content",
          }}
        >
          <Badge>Gestion des commandes</Badge>
          <Badge>Refonte appli magasin</Badge>
          <Badge>Migration intranet</Badge>
          <Badge>Plateforme analytique</Badge>
          <Badge>Traduction du site</Badge>
          <Badge>Audit du suivi des temps</Badge>
          <Badge>Facturation dématérialisée</Badge>
          <Badge>Synchronisation des stocks</Badge>
        </div>
      </ScrollArea>
    </Card>
  );
}`,"with-wheel":`import { useState } from "react";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { FormControlLabel } from "./ui/form-control-label";
import { ScrollArea } from "./ui/scroll-area";
import { Switch } from "./ui/switch";

export function WithWheel() {
  const [isOn, setIsOn] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <FormControlLabel
        control={<Switch checked={isOn} onCheckedChange={setIsOn} />}
      >
        Défilement horizontal à la molette
      </FormControlLabel>
      <Card>
        <ScrollArea horizontal wheelSideways={isOn}>
          <div
            style={{
              display: "flex",
              gap: "var(--group-gap)",
              width: "max-content",
            }}
          >
            <Badge>Gestion des commandes</Badge>
            <Badge>Refonte appli magasin</Badge>
            <Badge>Migration intranet</Badge>
            <Badge>Plateforme analytique</Badge>
            <Badge>Traduction du site</Badge>
            <Badge>Audit du suivi des temps</Badge>
            <Badge>Facturation dématérialisée</Badge>
            <Badge>Synchronisation des stocks</Badge>
          </div>
        </ScrollArea>
      </Card>
    </div>
  );
}`,projects:`import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  ListRow,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const layout = {
  columns: "minmax(200px, 2fr) 120px 140px 220px 96px",
};

export function Projects() {
  const teams = ["Équipe ventes 1", "Équipe ventes 2", "Équipe ventes 3"];
  const projects = [
    "Gestion des commandes",
    "Refonte appli magasin",
    "Migration intranet",
    "Plateforme analytique",
    "Traduction du site",
    "Audit du suivi des temps",
    "Facturation dématérialisée",
    "Synchronisation des stocks",
    "Espace client unifié",
    "Boîte support partagée",
  ];
  return (
    <Card style={{ width: 720, height: 380 }}>
      <ScrollArea
        horizontal
        style={{ height: "100%" }}
        header={
          <ListHeader {...layout}>
            <span>Projet</span>
            <span>Mis à jour</span>
            <span>Responsable</span>
            <span>Avancement</span>
            <span>État</span>
          </ListHeader>
        }
      >
        <List divided {...layout}>
          {projects.map((project, index) => {
            const active = index % 2 === 0;
            return (
              <ListItem key={project}>
                <ListRow>
                  <ListText title={project} />
                  <ListCell>{\`\${index + 3} d\\xE9c.\`}</ListCell>
                  <ListCell>{teams[index % 3]}</ListCell>
                  <ListCell>
                    {active ? "Devis envoyé" : "Planification"}
                  </ListCell>
                  <ListCell>
                    <Badge size="row" tone={active ? "success" : "neutral"}>
                      {active ? "Actif" : "À venir"}
                    </Badge>
                  </ListCell>
                </ListRow>
              </ListItem>
            );
          })}
        </List>
      </ScrollArea>
    </Card>
  );
}`}};export{e as default};