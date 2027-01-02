var e={texts:{sizes:`Tailles`,basic:`Exemple de base`,basicNote:`Une tabulation place le focus sur la barre d’onglets, puis les flèches passent de l’un à l’autre.`,switch:`Changer de vue`,withDisabled:`Onglet désactivé`,shortNames:`Libellés courts`,shortIcons:`Repli en icônes`,shortening:`Repli automatique`,listShort:`Liste`,talkShort:`Texte`,scene:`Panneau latéral`,sceneNote:`Avec fill, les onglets se partagent toute la largeur du panneau ; faites glisser la poignée sur le bord pour l’observer.`,info:`Détails de la réunion`,list:`À vérifier`,listText:`Trois points à confirmer : la date de mise en ligne, les responsables par chantier et le raccordement aux outils existants.`,digest:`Synthèse`,digestText:`Deux devis seront envoyés avant la mise en ligne du mois prochain.`,talk:`Transcription`,talkText:`La réunion s’est ouverte sur : « Écoutons d’abord les retours du terrain. »`,memo:`Notes`,memoText:`Associer l’équipe technique au prochain point.`,three:`Trois points à valider avant la mise en ligne.`,later:`La synthèse s’affiche une fois la réunion terminée.`,tabsRoom:`Adaptation à l’espace disponible`,tabsRoomNote:`Lorsque les actions sur la sélection apparaissent, les onglets se réduisent d’eux-mêmes en icônes.`,selectAll:`Tout sélectionner`,archive:`Archiver`,remove:`Supprimer`,mails:`Messages`,inbox:`Réception`,unread:`Non lus`,sent:`Envoyés`,inboxText:`Clara a envoyé l’ordre du jour de la revue de design de mardi.`,unreadText:`Julien a partagé les maquettes révisées de la page d’accueil.`,sentText:`Vous avez transmis les notes de frais d’octobre à la comptabilité.`},code:{basic:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="Changer de vue" widths="own" shorten="auto">
        <TabsTab value="list" short={ListChecks}>
          À vérifier
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          Synthèse
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          Transcription
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          Notes
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        Trois points à confirmer : la date de mise en ligne, les responsables
        par chantier et le raccordement aux outils existants.
      </TabsPanel>
      <TabsPanel value="digest">
        Deux devis seront envoyés avant la mise en ligne du mois prochain.
      </TabsPanel>
      <TabsPanel value="talk">
        La réunion s’est ouverte sur : « Écoutons d’abord les retours du
        terrain. »
      </TabsPanel>
      <TabsPanel value="memo">
        Associer l’équipe technique au prochain point.
      </TabsPanel>
    </Tabs>
  );
}`,sizes:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="Changer de vue" size={size}>
        <TabsTab value="list">À vérifier</TabsTab>
        <TabsTab value="digest">Synthèse</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`,"short-names":`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortNames() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="Changer de vue" shorten="all" widths="own">
        <TabsTab value="list" short="Liste">
          À vérifier
        </TabsTab>
        <TabsTab value="digest">Synthèse</TabsTab>
        <TabsTab value="talk" short="Texte">
          Transcription
        </TabsTab>
        <TabsTab value="memo">Notes</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        Trois points à confirmer : la date de mise en ligne, les responsables
        par chantier et le raccordement aux outils existants.
      </TabsPanel>
      <TabsPanel value="digest">
        Deux devis seront envoyés avant la mise en ligne du mois prochain.
      </TabsPanel>
      <TabsPanel value="talk">
        La réunion s’est ouverte sur : « Écoutons d’abord les retours du
        terrain. »
      </TabsPanel>
      <TabsPanel value="memo">
        Associer l’équipe technique au prochain point.
      </TabsPanel>
    </Tabs>
  );
}`,"short-icons":`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortIcons() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="Changer de vue" shorten="others" widths="own">
        <TabsTab value="list" short={ListChecks}>
          À vérifier
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          Synthèse
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          Transcription
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          Notes
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        Trois points à confirmer : la date de mise en ligne, les responsables
        par chantier et le raccordement aux outils existants.
      </TabsPanel>
      <TabsPanel value="digest">
        Deux devis seront envoyés avant la mise en ligne du mois prochain.
      </TabsPanel>
      <TabsPanel value="talk">
        La réunion s’est ouverte sur : « Écoutons d’abord les retours du
        terrain. »
      </TabsPanel>
      <TabsPanel value="memo">
        Associer l’équipe technique au prochain point.
      </TabsPanel>
    </Tabs>
  );
}`,"beside-actions":`import { Archive, Inbox, Mail, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function BesideActions() {
  const [chosen, setChosen] = useState(false);
  return (
    <ResizableFrame
      defaultSize={{ width: 372 }}
      minSize={{ width: 260 }}
      style={{ padding: "var(--space-8)" }}
    >
      <Tabs defaultValue="inbox">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-6)",
          }}
        >
          <Checkbox
            aria-label="Tout sélectionner"
            checked={chosen}
            onCheckedChange={setChosen}
          />
          <div
            inert={!chosen}
            style={{
              display: "grid",
              flex: "none",
              gridTemplateColumns: chosen ? "minmax(0, 1fr)" : "minmax(0, 0fr)",
              marginInlineEnd: "auto",
              opacity: chosen ? 1 : 0,
              transition:
                "grid-template-columns var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "var(--group-gap)",
                overflow: "clip",
                overflowClipMargin: 4,
              }}
            >
              <IconButton label="Archiver">
                <Icon icon={Archive} />
              </IconButton>
              <IconButton label="Supprimer">
                <Icon icon={Trash2} />
              </IconButton>
            </div>
          </div>
          <TabsList label="Messages" shorten="auto">
            <TabsTab value="inbox" short={Inbox}>
              Réception
            </TabsTab>
            <TabsTab value="unread" short={Mail}>
              Non lus
            </TabsTab>
            <TabsTab value="sent" short={Send}>
              Envoyés
            </TabsTab>
          </TabsList>
        </div>
        <TabsPanel value="inbox">
          Clara a envoyé l’ordre du jour de la revue de design de mardi.
        </TabsPanel>
        <TabsPanel value="unread">
          Julien a partagé les maquettes révisées de la page d’accueil.
        </TabsPanel>
        <TabsPanel value="sent">
          Vous avez transmis les notes de frais d’octobre à la comptabilité.
        </TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`,shortening:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function ShorteningTabs({
  shorten,
}: {
  readonly shorten: "never" | "auto" | "others" | "all";
}) {
  return (
    <Tabs defaultValue="digest" style={{ width: "100%" }}>
      <TabsList label="Changer de vue" shorten={shorten} widths="own">
        <TabsTab value="list" short={ListChecks}>
          À vérifier
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          Synthèse
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          Transcription
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          Notes
        </TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Shortening() {
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <ShorteningTabs shorten="never" />
        <ShorteningTabs shorten="auto" />
        <ShorteningTabs shorten="others" />
        <ShorteningTabs shorten="all" />
      </div>
    </ResizableFrame>
  );
}`,disabled:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="Changer de vue" size="compact" widths="own">
        <TabsTab value="list">À vérifier</TabsTab>
        <TabsTab value="digest">Synthèse</TabsTab>
        <TabsTab value="talk" disabled>
          Transcription
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        Trois points à valider avant la mise en ligne.
      </TabsPanel>
      <TabsPanel value="digest">
        La synthèse s’affiche une fois la réunion terminée.
      </TabsPanel>
    </Tabs>
  );
}`,"side-panel":`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <ResizableFrame
      defaultSize={{ width: 400 }}
      minSize={{ width: 240 }}
      style={{ height: 160, padding: "var(--space-8)" }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList
          label="Détails de la réunion"
          fill
          widths="own"
          shorten="auto"
        >
          <TabsTab value="list" short={ListChecks}>
            À vérifier
          </TabsTab>
          <TabsTab value="digest" short={FileText}>
            Synthèse
          </TabsTab>
          <TabsTab value="talk" short={MessageSquareText}>
            Transcription
          </TabsTab>
          <TabsTab value="memo" short={StickyNote}>
            Notes
          </TabsTab>
        </TabsList>
        <TabsPanel value="list">
          Trois points à confirmer : la date de mise en ligne, les responsables
          par chantier et le raccordement aux outils existants.
        </TabsPanel>
        <TabsPanel value="digest">
          Deux devis seront envoyés avant la mise en ligne du mois prochain.
        </TabsPanel>
        <TabsPanel value="talk">
          La réunion s’est ouverte sur : « Écoutons d’abord les retours du
          terrain. »
        </TabsPanel>
        <TabsPanel value="memo">
          Associer l’équipe technique au prochain point.
        </TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`}};export{e as default};