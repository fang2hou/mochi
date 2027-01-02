var e={texts:{basic:`Exemple de base`,actions:`Actions en en-tête`,footer:`Actions en pied`,accent:`Accent`,danger:`Alerte`,sizes:`Tailles`,sizesNote:`La taille large augmente l’espacement intérieur et le corps du titre.`,lines:`Nombre de lignes`,linesNote:`Avec lines, le texte s’arrête après une ou plusieurs lignes, et une infobulle le montre en entier.`,moveTitle:`Déménagement dans les nouveaux bureaux du troisième étage`,moveText:`Les cartons arrivent jeudi. Notez votre nom et votre étage, puis laissez-les dans le couloir avant vendredi soir.`,minutesTitle:`Compte rendu`,shared:`Partagé`,updated:`Modifié le 17 déc.`,rename:`Renommer`,minutesText:`Trois décisions actées et cinq actions à suivre. Tous les participants peuvent modifier la note.`,notices:`Notifications`,noticesText:`Modifiable à tout moment dans vos préférences`,digest:`Recevez chaque matin à 9 h vos réunions du jour et les prochaines échéances.`,later:`Plus tard`,accept:`Activer`,nextQuestion:`Question`,skip:`Passer`,checked:`Posée`,question:`À quelle date souhaitez-vous faire démarrer le contrat ?`,open:`À trancher`,mismatch:`La date de validité du devis ne correspond pas à celle demandée par le client.`,scene:`Ordre du jour`,sceneNote:``,agendaTitle:`Ordre du jour`,addItem:`Ajouter`,count:e=>`${e} points`,minutes:e=>`${e} min`,i1:`Suivi des actions`,i2:`Valider le calendrier`,i3:`Tarifs et conditions`,i4:`Support et interlocuteurs`,i5:`Questions de sécurité`,i6:`Prochaine réunion`,sato:`Clara`,suzuki:`Lucas`,tanaka:`Théo`,takahashi:`Inès`,ito:`Nadia`,goods:`Produit`,goodsNote:`Le CardLink du titre rend toute la carte cliquable sans bloquer les boutons qu’elle contient.`,shirt:`Chemise ample en lin`,save:`Ajouter aux favoris`,amount:68,before:85,article:`Article`,articleTitle:`Où placer sa lampe de bureau pour ne pas fatiguer ses yeux`,articleDate:`12 décembre`,articleTime:`6 min de lecture`,event:`Événement`,eventTitle:`Réparer soi-même sa lampe`,eventAt:`Jeudi 22 janvier, 18 h 30`,eventPlace:`Atelier de la rue des Rosiers`,eventSeats:`4 places restantes`,eventJoin:`S’inscrire`,currency:`EUR`,stays:`Pied toujours visible`,staysNote:`Avec sticky, le pied reste visible pendant le défilement d’une longue carte.`,start:`Préparer l’arrivée de Camille`,startText:`Premier jour le lundi 11 janvier`,share:`Partager la liste`,laptop:`Commander un ordinateur portable`,mail:`Créer l’adresse e-mail et l’agenda`,key:`Préparer le badge d’accès`,desk:`Réserver un bureau près de la fenêtre`,pay:`Transmettre le RIB à la paie`,buddy:`Désigner un collègue référent`,lunch:`Réserver une table pour l’équipe`,tour:`Prévoir la visite des bureaux`,way:`Envoyer l’itinéraire et l’heure d’arrivée`,first:`Fixer le premier entretien individuel`,ofAll:(e,t)=>`${e} sur ${t} terminés`},code:{basic:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Basic() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>Compte rendu</CardTitle>
        <CardDescription>Modifié le 17 déc.</CardDescription>
      </CardHeader>
      Trois décisions actées et cinq actions à suivre. Tous les participants
      peuvent modifier la note.
    </Card>
  );
}`,"header-actions":`import { Pencil } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Icon } from "./ui/icon";

export function HeaderActions() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle trailing={<Badge tone="success">Partagé</Badge>}>
          Compte rendu
        </CardTitle>
        <CardDescription>Modifié le 17 déc.</CardDescription>
        <CardActions>
          <IconButton label="Renommer" tone="plain" size="small">
            <Icon icon={Pencil} />
          </IconButton>
        </CardActions>
      </CardHeader>
      Trois décisions actées et cinq actions à suivre. Tous les participants
      peuvent modifier la note.
    </Card>
  );
}`,"with-footer":`import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

export function WithFooter() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>
          Modifiable à tout moment dans vos préférences
        </CardDescription>
      </CardHeader>
      Recevez chaque matin à 9 h vos réunions du jour et les prochaines
      échéances.
      <CardFooter>
        <Button tone="ghost">Plus tard</Button>
        <Button tone="primary">Activer</Button>
      </CardFooter>
    </Card>
  );
}`,"sticky-footer":`import { useState } from "react";
import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

export function StickyFooter() {
  const [done, setDone] = useState(["laptop", "mail", "key"]);
  return (
    <ScrollArea style={{ width: 420, height: 400 }}>
      <Card>
        <CardHeader>
          <CardTitle>Préparer l’arrivée de Camille</CardTitle>
          <CardDescription>Premier jour le lundi 11 janvier</CardDescription>
        </CardHeader>
        <CheckboxGroup
          aria-label="Préparer l’arrivée de Camille"
          value={done}
          onValueChange={setDone}
        >
          <FormControlLabel control={<Checkbox value="laptop" />}>
            Commander un ordinateur portable
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="mail" />}>
            Créer l’adresse e-mail et l’agenda
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="key" />}>
            Préparer le badge d’accès
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="desk" />}>
            Réserver un bureau près de la fenêtre
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="pay" />}>
            Transmettre le RIB à la paie
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="buddy" />}>
            Désigner un collègue référent
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="lunch" />}>
            Réserver une table pour l’équipe
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="tour" />}>
            Prévoir la visite des bureaux
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="way" />}>
            Envoyer l’itinéraire et l’heure d’arrivée
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="first" />}>
            Fixer le premier entretien individuel
          </FormControlLabel>
        </CheckboxGroup>
        <Separator />
        <CardFooter sticky>
          <span className="ui-tabular">{\`\${done.length} sur \${10} termin\\xE9s\`}</span>
          <Button tone="primary">Partager la liste</Button>
        </CardFooter>
      </Card>
    </ScrollArea>
  );
}`,sizes:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Card size="regular">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Modifiable à tout moment dans vos préférences
          </CardDescription>
        </CardHeader>
        Recevez chaque matin à 9 h vos réunions du jour et les prochaines
        échéances.
      </Card>
      <Card size="small">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Modifiable à tout moment dans vos préférences
          </CardDescription>
        </CardHeader>
        Recevez chaque matin à 9 h vos réunions du jour et les prochaines
        échéances.
      </Card>
      <Card size="large">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Modifiable à tout moment dans vos préférences
          </CardDescription>
        </CardHeader>
        Recevez chaque matin à 9 h vos réunions du jour et les prochaines
        échéances.
      </Card>
    </div>
  );
}`,lines:`import { Badge } from "./ui/badge";
import { Card, CardDescription, CardTitle } from "./ui/card";

export function Lines() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: "var(--space-8)",
      }}
    >
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines={1} trailing={<Badge leading={null}>3</Badge>}>
          Déménagement dans les nouveaux bureaux du troisième étage
        </CardTitle>
        <CardDescription lines={1}>
          Les cartons arrivent jeudi. Notez votre nom et votre étage, puis
          laissez-les dans le couloir avant vendredi soir.
        </CardDescription>
      </Card>
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines={2}>
          Déménagement dans les nouveaux bureaux du troisième étage
        </CardTitle>
        <CardDescription lines={2}>
          Les cartons arrivent jeudi. Notez votre nom et votre étage, puis
          laissez-les dans le couloir avant vendredi soir.
        </CardDescription>
      </Card>
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines="free">
          Déménagement dans les nouveaux bureaux du troisième étage
        </CardTitle>
        <CardDescription>
          Les cartons arrivent jeudi. Notez votre nom et votre étage, puis
          laissez-les dans le couloir avant vendredi soir.
        </CardDescription>
      </Card>
    </div>
  );
}`,accent:`import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Accent() {
  return (
    <Card tone="accent" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Question</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            Passer
          </Button>
          <Button tone="primary" size="small" leading={<Icon icon={Check} />}>
            Posée
          </Button>
        </CardActions>
      </CardHeader>
      À quelle date souhaitez-vous faire démarrer le contrat ?
    </Card>
  );
}`,danger:`import { Card, CardHeader, CardTitle } from "./ui/card";

export function Danger() {
  return (
    <Card tone="danger" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>À trancher</CardTitle>
      </CardHeader>
      La date de validité du devis ne correspond pas à celle demandée par le
      client.
    </Card>
  );
}`,product:`import { Heart } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { Card, CardActions, CardLink, CardMedia, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { Price } from "./ui/price";
import { Rating } from "./ui/rating";
import { Toggle } from "./ui/toggle";

function Shirt({ color }: { readonly color: string }) {
  return (
    <svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="200" height="160" fill="var(--color-subtle)" />
      <path
        fill={color}
        d="M82 30 58 42 36 74l20 14 8-10v58h72V78l8 10 20-14-22-32-24-12c-4 8-10 12-18 12s-14-4-18-12Z"
      />
      <path
        fill="none"
        stroke="#00000038"
        strokeWidth="2"
        strokeLinecap="round"
        d="M100 42v94M82 30l18 26 18-26M64 78l2-14M136 78l-2-14"
      />
    </svg>
  );
}

export function Product() {
  return (
    <Card size="small" outlined style={{ width: 220 }}>
      <CardMedia ratio={5 / 4}>
        <Shirt color="#a9b9a0" />
        <CardActions>
          <Toggle
            label="Ajouter aux favoris"
            size="small"
            pressedIcon={<Icon icon={HeartFilled} />}
          >
            <Icon icon={Heart} />
          </Toggle>
        </CardActions>
      </CardMedia>
      <CardTitle>
        <CardLink href="#/card/product">Chemise ample en lin</CardLink>
      </CardTitle>
      <Rating value={4.3} count={128} size="small" />
      <Price amount={68} before={85} currency="EUR" />
    </Card>
  );
}`,article:`import { Card, CardLink, CardMedia } from "./ui/card";
import { InlineMeta } from "./ui/metadata";

function Desk() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="180" fill="#35404a" />
      <path fill="#f3d07d" opacity="0.34" d="M176 62 92 180h190Z" />
      <path fill="#1f262c" d="M0 142h320v38H0Z" />
      <path
        fill="none"
        stroke="#d9d3c5"
        strokeWidth="5"
        strokeLinecap="round"
        d="M242 140V92l-52-38"
      />
      <path
        fill="#d9d3c5"
        d="M160 58c4-18 34-26 44-10l-22 26ZM222 140h40v5h-40Z"
      />
    </svg>
  );
}

export function Article() {
  return (
    <Card outlined style={{ width: 320 }}>
      <CardMedia ratio={16 / 9}>
        <Desk />
      </CardMedia>
      <h3
        style={{
          margin: 0,
          color: "var(--color-text-strong)",
          fontSize: "var(--text-subtitle)",
          lineHeight: "var(--leading-subtitle)",
        }}
      >
        <CardLink href="#/card/article">
          Où placer sa lampe de bureau pour ne pas fatiguer ses yeux
        </CardLink>
      </h3>
      <InlineMeta items={["12 décembre", "6 min de lecture"]} />
    </Card>
  );
}`,"event-card":`import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardLink,
  CardMedia,
  CardTitle,
} from "./ui/card";

function Lamps() {
  return (
    <svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="160" fill="#c96f4a" />
      <g fill="none" stroke="#3e2c18" strokeWidth="4">
        <path d="M80 0v52M160 0v82M240 0v40" />
      </g>
      <path
        fill="#f6e6c0"
        d="M52 80a28 28 0 0 1 56 0ZM126 116a34 34 0 0 1 68 0ZM216 64a24 24 0 0 1 48 0Z"
      />
    </svg>
  );
}

export function EventCard() {
  return (
    <Card outlined style={{ width: 320 }}>
      <CardMedia ratio={2}>
        <Lamps />
      </CardMedia>
      <CardHeader>
        <CardTitle>
          <CardLink href="#/card/event-card">
            Réparer soi-même sa lampe
          </CardLink>
        </CardTitle>
        <CardDescription>Jeudi 22 janvier, 18 h 30</CardDescription>
        <CardDescription>Atelier de la rue des Rosiers</CardDescription>
      </CardHeader>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Badge>4 places restantes</Badge>
        <Button tone="primary" size="small">
          S’inscrire
        </Button>
      </div>
    </Card>
  );
}`,agenda:`import { Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListCell, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

export function Agenda() {
  const agenda = [
    { title: "Suivi des actions", person: "Clara", length: 10 },
    { title: "Valider le calendrier", person: "Lucas", length: 20 },
    { title: "Tarifs et conditions", person: "Théo", length: 15 },
    { title: "Support et interlocuteurs", person: "Inès", length: 15 },
    { title: "Questions de sécurité", person: "Nadia", length: 10 },
    { title: "Prochaine réunion", person: "Clara", length: 5 },
  ];
  return (
    <Card
      style={{
        display: "flex",
        flexDirection: "column",
        width: 460,
        height: 340,
      }}
    >
      <CardHeader>
        <CardTitle
          trailing={
            <Badge className="ui-tabular">{\`\${agenda.length} points\`}</Badge>
          }
        >
          Ordre du jour
        </CardTitle>
        <CardActions>
          <Button tone="secondary" size="small" leading={<Icon icon={Plus} />}>
            Ajouter
          </Button>
        </CardActions>
      </CardHeader>
      <ScrollArea>
        <List size="compact" columns="minmax(0, 1fr) 64px 56px">
          {agenda.map(({ title, person, length }) => (
            <ListItem key={title}>
              <ListRow>
                <ListText title={title} />
                <ListCell>{person}</ListCell>
                <ListCell className="ui-tabular">{\`\${length} min\`}</ListCell>
              </ListRow>
            </ListItem>
          ))}
        </List>
      </ScrollArea>
    </Card>
  );
}`}};export{e as default};