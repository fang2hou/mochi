var e={texts:{beside:`Côte à côte`,besideNote:`Faites glisser la poignée pour régler la largeur, ou double-cliquez pour la réinitialiser.`,trip:`Week-end à Saint-Malo`,tripNote:`TGV de 9 h 00, hôtel près du port`,tripText:`On prend le TGV de 9 h 00 samedi matin et on pose les sacs à l’hôtel. Galettes sur le port à midi, puis grande balade sur les remparts et la côte. Dimanche, grasse matinée et marché. S’il pleut, il y a l’aquarium ou le musée maritime.`,gift:`Cadeau pour maman`,giftNote:`Un parapluie pliant, ou la théière dont elle parle souvent`,books:`Livres à rendre à la médiathèque`,booksNote:`Les trois avant vendredi`,rail:`Repli en barre d’icônes`,railNote:`Glisser nettement sous la largeur minimale replie le volet en icônes avec infobulles.`,railFold:`Replier le panneau`,railOpen:`Déplier le panneau`,railPlaces:`Menu`,railHome:`Phare`,settings:`Paramètres`,inbox:`Réception`,inboxNote:`12 non lus. Le dernier vient d’Élise à propos de la date de livraison.`,calendar:`Calendrier`,calendarNote:`Réunion à 11 h 00 aujourd’hui, revue des prototypes à 15 h 00.`,voices:`Retours clients`,voicesNote:`Trois nouveaux avis, tous positifs sur la nouvelle poignée.`,files:`Fichiers`,filesNote:`Thomas a relu la maquette du catalogue de printemps hier soir.`,railTeam:`Équipe`,members:`Membres`,membersNote:`Sept actifs. Inès est en congé aujourd’hui.`,reports:`Rapports`,reportsNote:`Novembre est bouclé. Décembre est attendu vendredi prochain.`,three:`Trois volets`,threeNote:`Déplacer une poignée ne redimensionne que les deux volets adjacents.`,above:`Empilement vertical`,collapsing:`Volet repliable`,collapsingNote:`Passez collapsible pour replier le volet au-delà de minSize ou via un bouton.`,remembered:`Tailles mémorisées`,rememberedNote:`Passez storageKey pour conserver la taille des volets d’une visite à l’autre.`,mail:`Vue liste et détail`,advice:`Bonnes pratiques`,places:`Calques`,details:`Détails`,page:`Canevas`,drawing:`Canevas`,log:`Console`,toggle:`Liste`,subject:`À prévoir pour jeudi`,greeting:`Bonjour Camille,`,p1:`Voici le programme de la visite de site la semaine prochaine.`,p2:`On se retrouve à 10 h 00 à l’accueil. Prévois des chaussures confortables, la visite est maintenue même sous la pluie.`,p3:`Le déjeuner est prévu sur place. Dis-moi d’ici mardi si tu as des contraintes alimentaires.`,closing:`Nicolas Mercier`,from1:`Nicolas Mercier`,from2:`Inès Moreau`,from3:`Thomas Petit`,from4:`Élise Garnier`,subject2:`Nouvelle adresse de facturation`,subject3:`Compte rendu de lundi`,subject4:`Planning du mois prochain`,doText:`Utilisez des volets redimensionnables quand ajuster la largeur aide à lire ou travailler, comme dans une vue liste et détail.`,doRail:`Repliez en barre d’icônes uniquement si chaque destination possède une icône reconnaissable.`,dontRail:`N’utilisez pas de barre d’icônes pour une liste homogène d’e-mails ou de fichiers, repliez plutôt le volet complètement.`,dontText:`Fixez toujours une largeur minimale pour que le contenu reste lisible.`},code:{"side-by-side":`import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function SideBySide() {
  return (
    <ResizablePanelGroup style={{ height: 280 }}>
      <ResizablePanel
        defaultSize="28%"
        minSize={128}
        maxSize={360}
        style={{ padding: "var(--space-6)" }}
      >
        <List>
          <ListItem>
            <ListRow selected>
              <ListText
                lines={1}
                title="Week-end à Saint-Malo"
                description="TGV de 9 h 00, hôtel près du port"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText
                lines={1}
                title="Cadeau pour maman"
                description="Un parapluie pliant, ou la théière dont elle parle souvent"
              />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText
                lines={1}
                title="Livres à rendre à la médiathèque"
                description="Les trois avant vendredi"
              />
            </ListRow>
          </ListItem>
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={160}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>Week-end à Saint-Malo</h3>
        <p style={{ margin: 0 }}>
          On prend le TGV de 9 h 00 samedi matin et on pose les sacs à l’hôtel.
          Galettes sur le port à midi, puis grande balade sur les remparts et la
          côte. Dimanche, grasse matinée et marché. S’il pleut, il y a
          l’aquarium ou le musée maritime.
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,"folding-to-icons":`import {
  CalendarDays,
  ChartNoAxesColumn,
  FolderClosed,
  Inbox,
  MessageSquareText,
  PanelLeft,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizablePanelHeader,
} from "./ui/resizable";
import { Tooltip } from "./ui/tooltip";

export function FoldingToIcons() {
  const [folded, setFolded] = useState(false);
  const [place, setPlace] = useState("Réception");
  const places = [
    {
      name: "Réception",
      icon: Inbox,
      count: 12,
      note: "12 non lus. Le dernier vient d’Élise à propos de la date de livraison.",
    },
    {
      name: "Calendrier",
      icon: CalendarDays,
      note: "Réunion à 11 h 00 aujourd’hui, revue des prototypes à 15 h 00.",
    },
    {
      name: "Retours clients",
      icon: MessageSquareText,
      count: 3,
      note: "Trois nouveaux avis, tous positifs sur la nouvelle poignée.",
    },
    {
      name: "Fichiers",
      icon: FolderClosed,
      note: "Thomas a relu la maquette du catalogue de printemps hier soir.",
    },
  ];
  const team = [
    {
      name: "Membres",
      icon: UsersRound,
      note: "Sept actifs. Inès est en congé aujourd’hui.",
    },
    {
      name: "Rapports",
      icon: ChartNoAxesColumn,
      note: "Novembre est bouclé. Décembre est attendu vendredi prochain.",
    },
  ];
  const row = ({ name, icon, count }: (typeof places)[number]) => (
    <ListItem key={name}>
      <Tooltip label={name} side="inline-end" disabled={!folded}>
        <ListRow selected={name === place} onClick={() => setPlace(name)}>
          <Icon icon={icon} />
          <ListText title={name} count={count} />
        </ListRow>
      </Tooltip>
    </ListItem>
  );
  return (
    <ResizablePanelGroup style={{ height: 420 }}>
      <ResizablePanel
        collapsible
        // An icon of 16 px, 12 px beside it in the row and 8 px beside the row, on both sides.
        collapsedSize={56}
        defaultSize={232}
        minSize={176}
        maxSize={320}
        collapsed={folded}
        onCollapsedChange={setFolded}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <ResizablePanelHeader
          action={
            <IconButton
              label={folded ? "Déplier le panneau" : "Replier le panneau"}
              tone="plain"
              onClick={() => setFolded(!folded)}
            >
              <Icon icon={PanelLeft} />
            </IconButton>
          }
        >
          Phare
        </ResizablePanelHeader>
        <nav aria-label="Menu" style={{ flex: 1, padding: "0 var(--space-4)" }}>
          <List size="compact" highlight>
            {places.map(row)}
            <ListItem>
              <ListLabel>Équipe</ListLabel>
            </ListItem>
            {team.map(row)}
          </List>
        </nav>
        <div style={{ padding: "var(--space-4)" }}>
          <List size="compact" highlight>
            <ListItem>
              <Tooltip label="Paramètres" side="inline-end" disabled={!folded}>
                <ListRow>
                  <Icon icon={Settings} />
                  <ListText title="Paramètres" />
                </ListRow>
              </Tooltip>
            </ListItem>
          </List>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={140}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>{place}</h3>
        <p style={{ margin: 0 }}>
          {[...places, ...team].find(({ name }) => name === place)?.note}
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,"three-panels":`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function ThreePanels() {
  return (
    <ResizablePanelGroup style={{ height: 240 }}>
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        Calques
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={160} style={{ padding: "var(--space-8)" }}>
        Canevas
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        Détails
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,"one-above-the-other":`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function OneAboveTheOther() {
  return (
    <ResizablePanelGroup orientation="vertical" style={{ height: 320 }}>
      <ResizablePanel minSize={80} style={{ padding: "var(--space-8)" }}>
        Canevas
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="35%"
        minSize={64}
        style={{ padding: "var(--space-8)" }}
      >
        Console
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,collapsing:`import { PanelLeft } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function Collapsing() {
  const [width, setWidth] = useState(220);
  return (
    <ResizablePanelGroup style={{ height: 260 }}>
      <ResizablePanel
        collapsible
        defaultSize={220}
        minSize={160}
        maxSize={360}
        size={width}
        onSizeCommitted={setWidth}
        style={{ padding: "var(--space-8)" }}
      >
        Calques
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-6)" }}>
        <IconButton
          label="Liste"
          tone="plain"
          aria-expanded={width > 0}
          onClick={() => setWidth(width > 0 ? 0 : 220)}
        >
          <Icon icon={PanelLeft} size={20} />
        </IconButton>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,remembered:`import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";

export function Remembered() {
  return (
    <ResizablePanelGroup storageKey="notes-panels" style={{ height: 200 }}>
      <ResizablePanel
        defaultSize="50%"
        minSize="25%"
        style={{ padding: "var(--space-8)" }}
      >
        Canevas
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize="25%" style={{ padding: "var(--space-8)" }}>
        Détails
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,"list-and-letter":`import { useState } from "react";
import { Avatar } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";

export function ListAndLetter() {
  const letters = [
    { face: "yuzu", from: "Nicolas Mercier", subject: "À prévoir pour jeudi" },
    {
      face: "red-bean",
      from: "Inès Moreau",
      subject: "Nouvelle adresse de facturation",
    },
    { face: "matcha", from: "Thomas Petit", subject: "Compte rendu de lundi" },
    {
      face: "sesame",
      from: "Élise Garnier",
      subject: "Planning du mois prochain",
    },
  ];
  const [open, setOpen] = useState("À prévoir pour jeudi");
  return (
    <ResizablePanelGroup style={{ height: 440 }}>
      <ResizablePanel defaultSize={280} minSize={200} maxSize={420}>
        <ScrollArea style={{ height: "100%" }}>
          <List
            style={{
              padding: "var(--space-6) 0 var(--space-6) var(--space-6)",
            }}
          >
            {letters.map(({ face, from, subject }) => (
              <ListItem key={subject}>
                <ListRow
                  selected={subject === open}
                  onClick={() => setOpen(subject)}
                >
                  <Avatar name={from} face={face} aria-hidden />
                  <ListText lines={1} title={from} description={subject} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </ScrollArea>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={280}>
        <ScrollArea style={{ height: "100%" }}>
          <article
            style={{
              maxWidth: 560,
              padding: "var(--space-10) var(--space-4) 0 var(--space-12)",
            }}
          >
            <h3 style={{ margin: "0 0 var(--space-8)" }}>{open}</h3>
            <p>Bonjour Camille,</p>
            <p>Voici le programme de la visite de site la semaine prochaine.</p>
            <p>
              On se retrouve à 10 h 00 à l’accueil. Prévois des chaussures
              confortables, la visite est maintenue même sous la pluie.
            </p>
            <p>
              Le déjeuner est prévu sur place. Dis-moi d’ici mardi si tu as des
              contraintes alimentaires.
            </p>
            <p>Nicolas Mercier</p>
          </article>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`}};export{e as default};