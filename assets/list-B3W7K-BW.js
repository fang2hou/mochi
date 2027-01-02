var e={texts:{unread:`Lignes non lues`,notices:`Notifications`,comment:`Camille Laurent a commenté le budget`,commentLine:`Peut-on reporter les frais de déplacement à mars ?`,approved:`Votre demande de congé a été approuvée`,approvedLine:`Du 9 au 13 février`,invited:`Julien Moreau vous a invité à une réunion`,invitedLine:`Demain à 10 h 00`,markRead:`Tout marquer comme lu`,basic:`Exemple de base`,compact:`Lignes compactes`,busy:`Ligne en chargement`,columns:`Colonnes et en-tête`,rowActions:`Actions sur une ligne`,columnsNote:`L’en-tête et les lignes partagent la même grille de colonnes.`,rowActionsNote:`Les actions occupent leur propre colonne pour ne jamais masquer le texte.`,actions:`Liste de documents`,actionsNote:``,choosing:`Sélection`,own:`Lignes de paramètres`,ownNote:`Placez directement des interrupteurs, des boutons ou des liens dans une ligne.`,documents:`Documents`,name:`Nom`,updated:`Modifié`,owner:`Auteur`,state:`Statut`,move:`Déplacer`,remove:`Supprimer`,undo:`Annuler`,recent:`Documents récents`,weekly:`Bilan hebdomadaire`,weeklyNote:`Envoyé chaque lundi`,change:`Modifier`,language:`Langue`,japanese:`Français`,terms:`Conditions d’utilisation`,termsNote:`Toute la ligne sert de lien`,d1:`Plan d’activité T2`,d2:`Refonte textes et photos du site recrutement`,d3:`Enquête clients`,d4:`Plan de déménagement`,d5:`Supports de formation`,day1:`17 déc.`,day2:`16 déc.`,day3:`12 déc.`,day4:`9 déc.`,day5:`5 déc.`,sato:`Léa Laurent`,suzuki:`Lucas Martin`,takahashi:`Inès Moreau`,tanaka:`Thomas Petit`,ito:`Chloé Bernard`,public:`Publié`,draft:`Brouillon`,check:`À vérifier`,planning:`Stratégie`,dev:`Ingénierie`,press:`Communication`},code:{basic:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Basic() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="Léa Laurent" description="Stratégie" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="Lucas Martin" description="Ingénierie" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="Inès Moreau" description="Communication" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,compact:`import { FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";

export function Compact() {
  return (
    <div style={{ width: 320 }}>
      <ListLabel>Documents récents</ListLabel>
      <List size="compact">
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="Plan d’activité T2" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="Refonte textes et photos du site recrutement" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="Enquête clients" />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,selected:`import { useState } from "react";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Selected() {
  const [person, setPerson] = useState("sato");
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow selected={person === "sato"} onClick={() => setPerson("sato")}>
          <ListText title="Léa Laurent" description="Stratégie" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "suzuki"}
          onClick={() => setPerson("suzuki")}
        >
          <ListText title="Lucas Martin" description="Ingénierie" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "takahashi"}
          onClick={() => setPerson("takahashi")}
        >
          <ListText title="Inès Moreau" description="Communication" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,notifications:`import { useState } from "react";
import { Button } from "./ui/button";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Notifications() {
  const [read, setRead] = useState<readonly string[]>(["approved"]);
  const open = (id: string) => setRead([...read, id]);
  return (
    <div style={{ display: "grid", gap: "var(--space-4)", width: 360 }}>
      <Button
        tone="ghost"
        size="small"
        style={{ justifySelf: "end" }}
        onClick={() => setRead(["comment", "invited", "approved"])}
      >
        Tout marquer comme lu
      </Button>
      <List aria-label="Notifications">
        <ListItem>
          <ListRow
            unread={!read.includes("comment")}
            onClick={() => open("comment")}
          >
            <ListText
              title="Camille Laurent a commenté le budget"
              description="Peut-on reporter les frais de déplacement à mars ?"
            />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow
            unread={!read.includes("invited")}
            onClick={() => open("invited")}
          >
            <ListText
              title="Julien Moreau vous a invité à une réunion"
              description="Demain à 10 h 00"
            />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow
            unread={!read.includes("approved")}
            onClick={() => open("approved")}
          >
            <ListText
              title="Votre demande de congé a été approuvée"
              description="Du 9 au 13 février"
            />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,busy:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Busy() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow busy>
          <ListText title="Plan d’activité T2" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="Enquête clients" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,columns:`import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  ListRow,
  ListText,
} from "./ui/list";

const layout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr)",
  arrow: true,
};

export function Columns() {
  return (
    <div style={{ width: 640 }}>
      <ListHeader {...layout}>
        <span>Nom</span>
        <span>Modifié</span>
        <span>Auteur</span>
      </ListHeader>
      <List divided {...layout}>
        <ListItem>
          <ListRow>
            <ListText title="Plan d’activité T2" />
            <ListCell className="ui-tabular">17 déc.</ListCell>
            <ListCell>Léa Laurent</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="Enquête clients" />
            <ListCell className="ui-tabular">12 déc.</ListCell>
            <ListCell>Inès Moreau</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="Plan de déménagement" />
            <ListCell className="ui-tabular">9 déc.</ListCell>
            <ListCell>Thomas Petit</ListCell>
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,actions:`import { Trash2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListRowActions, ListText } from "./ui/list";

export function Actions() {
  return (
    <List size="compact" actions={1} style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="Plan d’activité T2" />
        </ListRow>
        <ListRowActions>
          <IconButton label="Supprimer" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="Refonte textes et photos du site recrutement" />
        </ListRow>
        <ListRowActions>
          <IconButton label="Supprimer" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
    </List>
  );
}`,settings:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <List divided>
        <ListItem>
          <ListRow render={<div />}>
            <ListText
              title="Bilan hebdomadaire"
              description="Envoyé chaque lundi"
            />
            <Button tone="ghost" size="small">
              Modifier
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title="Langue" description="Français" />
            <Button tone="ghost" size="small">
              Modifier
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<a href="#list" />}>
            <ListText
              title="Conditions d’utilisation"
              description="Toute la ligne sert de lien"
            />
          </ListRow>
        </ListItem>
      </List>
    </Card>
  );
}`,documents:`import { FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const documentColumns = {
  columns: "minmax(160px, 2fr) 104px minmax(96px, 1fr) 112px",
  actions: 2,
  arrow: true,
};

export function Documents() {
  const documents = [
    {
      title: "Plan d’activité T2",
      date: "17 déc.",
      owner: "Léa Laurent",
      state: "Publié",
      tone: "success" as const,
    },
    {
      title: "Refonte textes et photos du site recrutement",
      date: "16 déc.",
      owner: "Lucas Martin",
      state: "Brouillon",
      tone: "neutral" as const,
    },
    {
      title: "Enquête clients",
      date: "12 déc.",
      owner: "Inès Moreau",
      state: "À vérifier",
      tone: "warning" as const,
    },
    {
      title: "Plan de déménagement",
      date: "9 déc.",
      owner: "Thomas Petit",
      state: "Brouillon",
      tone: "neutral" as const,
    },
    {
      title: "Supports de formation",
      date: "5 déc.",
      owner: "Chloé Bernard",
      state: "Publié",
      tone: "success" as const,
    },
  ];
  const [gone, setGone] = useState<readonly string[]>([]);
  const [leaving, setLeaving] = useState<string>();
  const remove = (title: string) => {
    setLeaving(title);
    window.setTimeout(() => {
      setGone((now) => [...now, title]);
      setLeaving(undefined);
    }, listLeaveMs);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card
        style={{
          display: "flex",
          flexDirection: "column",
          width: 860,
          maxWidth: "100%",
          height: 380,
        }}
      >
        <CardHeader>
          <CardTitle>Documents</CardTitle>
        </CardHeader>
        <ScrollArea
          horizontal
          header={
            <ListHeader {...documentColumns}>
              <span>Nom</span>
              <span>Modifié</span>
              <span>Auteur</span>
              <span>Statut</span>
            </ListHeader>
          }
        >
          <List divided {...documentColumns}>
            {documents
              .filter(({ title }) => !gone.includes(title))
              .map(({ title, date, owner, state, tone }) => (
                <ListItem key={title} leaving={leaving === title}>
                  <ListRow>
                    <ListText title={title} />
                    <ListCell className="ui-tabular">{date}</ListCell>
                    <ListCell>{owner}</ListCell>
                    <ListCell>
                      <Badge size="row" tone={tone}>
                        {state}
                      </Badge>
                    </ListCell>
                  </ListRow>
                  <ListRowActions>
                    <IconButton label="Déplacer" tone="plain" size="compact">
                      <Icon icon={FolderInput} />
                    </IconButton>
                    <IconButton
                      label="Supprimer"
                      tone="plain"
                      size="compact"
                      onClick={() => remove(title)}
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                  </ListRowActions>
                </ListItem>
              ))}
          </List>
        </ScrollArea>
      </Card>
      <Button
        tone="ghost"
        size="small"
        disabled={gone.length === 0}
        onClick={() => setGone([])}
      >
        Annuler
      </Button>
    </div>
  );
}`}};export{e as default};