var e={texts:{basic:`Exemple de base`,panes:`Deux volets`,whole:`Écran complet`,wholeNote:`Chaque volet défile indépendamment sous un en-tête de page fixe.`,entry:`Carte centrée`,entryNote:`Convient aux pages de connexion, d’erreur ou 404.`,title:`Version printemps`,untitled:`Sans titre`,active:`Actif`,switch:`Changer de vue`,tasks:`Tâches`,settings:`Paramètres`,add:`Ajouter`,sort:`Trier`,progress:`Avancement`,done:`Terminées`,left:`Restantes`,items:`tâches`,memo:`Notes`,memoText:`Le lancement est fixé au 10 mars.`,missing:`Page introuvable`,missingText:`Elle a peut-être été supprimée ou son adresse a changé.`,home:`Retour à l’accueil`,t1:`Relire le devis`,t2:`Envoyer le modèle de contrat`,t3:`Réserver une salle de réunion`,t4:`Cadrer la migration des données`,t5:`Répartir la rédaction de la FAQ`,t6:`Annoncer la date de lancement`,t7:`Régler les droits d’enregistrement`,t8:`Préparer le questionnaire`},code:{basic:`import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={FolderOpen} title="Version printemps" />
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            Le lancement est fixé au 10 mars.
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,panes:`import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";

export function Panes() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageBody columns="minmax(0, 1fr) minmax(0, 1fr)">
          <Card>
            <CardHeader>
              <CardTitle>Tâches</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            Le lancement est fixé au 10 mars.
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,"single-card":`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CenteredPage } from "./ui/page";

export function SingleCard() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <CenteredPage>
        <Card size="large">
          <CardHeader>
            <CardTitle>Page introuvable</CardTitle>
          </CardHeader>
          Elle a peut-être été supprimée ou son adresse a changé.
          <Button tone="primary" style={{ alignSelf: "flex-start" }}>
            Retour à l’accueil
          </Button>
        </Card>
      </CenteredPage>
    </div>
  );
}`,"whole-screen":`import { FolderOpen, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Page, PageBody, PageColumn } from "./ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { StatGroup, StatTile } from "./ui/stat-tile";

function Task({ title }: { readonly title: string }) {
  return (
    <ListItem>
      <ListRow>
        <ListText title={title} />
      </ListRow>
    </ListItem>
  );
}

export function WholeScreen() {
  const [title, setTitle] = useState("Version printemps");
  return (
    <div style={{ width: "100%", height: 560 }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={FolderOpen}
            title={title}
            placeholder="Sans titre"
            status={<Badge tone="success">Actif</Badge>}
            onRename={setTitle}
          />
          <PageHeaderNav aria-label="Changer de vue">
            <Button tone="quiet" size="small">
              Tâches
            </Button>
          </PageHeaderNav>
          <PageHeaderActions>
            <IconButton label="Paramètres" tone="ghost" tooltipAlign="end">
              <Icon icon={Settings} size={20} />
            </IconButton>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              Ajouter
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 1fr) 300px">
          <Card>
            <CardHeader>
              <CardTitle>Tâches</CardTitle>
              <CardActions>
                <Button tone="ghost" size="small">
                  Trier
                </Button>
              </CardActions>
            </CardHeader>
            <ScrollArea>
              <List>
                <Task title="Relire le devis" />
                <Task title="Envoyer le modèle de contrat" />
                <Task title="Réserver une salle de réunion" />
                <Task title="Cadrer la migration des données" />
                <Task title="Répartir la rédaction de la FAQ" />
                <Task title="Annoncer la date de lancement" />
                <Task title="Régler les droits d’enregistrement" />
                <Task title="Préparer le questionnaire" />
              </List>
            </ScrollArea>
          </Card>
          <PageColumn>
            <Card>
              <CardHeader>
                <CardTitle>Avancement</CardTitle>
              </CardHeader>
              <StatGroup>
                <StatTile label="Terminées" value="12" unit="tâches" primary />
                <StatTile label="Restantes" value="8" unit="tâches" />
              </StatGroup>
            </Card>
            <Card data-fill="">
              <CardHeader>
                <CardTitle>Notes</CardTitle>
              </CardHeader>
              Le lancement est fixé au 10 mars.
            </Card>
          </PageColumn>
        </PageBody>
      </Page>
    </div>
  );
}`}};export{e as default};