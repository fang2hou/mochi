var e={texts:{described:`Lignes avec description`,wrapped:`Noms longs avec fin renvoyée dessous`,wrappedNote:`Avec la prop trailingWraps, l’élément en fin de ligne passe sous le libellé faute de place au lieu de disparaître.`,membersFor:`Inviter des personnes et définir leurs rôles`,archiveFor:`Notes que personne n’a ouvertes depuis un an`,settingsFor:`Nom, langue et notifications`,basic:`Exemple de base`,basicNote:`Passez current pour marquer l’entrée active.`,grouped:`Groupes`,counted:`Avec compteurs`,framed:`En-tête et pied`,searched:`Avec recherche`,narrowNote:`Sous le seuil breakpoint, la barre latérale passe en tiroir et se ferme dès qu’une page est choisie.`,hiding:`Repli et redimensionnement`,hidingNote:`Ajoutez collapsible pour replier la barre via le déclencheur ou Cmd+B, et resizable pour étirer son bord à la souris.`,whole:`Mise en page complète`,wholeNote:`Passez storageKey pour mémoriser la largeur et l’état replié d’une visite à l’autre.`,narrow:`Écran étroit`,navigation:`Notes`,notes:`Notes`,search:`Rechercher`,none:`Aucun résultat`,person:`Camille Laurent`,page:`La page sélectionnée s’affiche ici.`,mine:`À moi`,team:`Équipe`,more:`Plus`,inbox:`Réception`,today:`Aujourd’hui`,drafts:`Brouillons`,starred:`Favoris`,minutes:`Comptes rendus`,members:`Membres`,archive:`Archives`,settings:`Paramètres`,nested:`Pages imbriquées`,nestedNote:`La branche de la page active s’ouvre par défaut ; passez href si la ligne est elle-même une page.`,docs:`Documentation`,start:`Démarrage`,install:`Installation`,theming:`Thèmes`,colors:`Couleurs`,light:`Mode clair`,dark:`Mode sombre`,fonts:`Polices`,changelog:`Historique`},code:{basic:`import { Calendar, Inbox, NotebookPen } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Basic() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              Réception
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              Aujourd’hui
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              Brouillons
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,groups:`import { FileText, Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Groups() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes">
        <SidebarContent>
          <SidebarGroup heading="À moi">
            <SidebarItem icon={Inbox} current>
              Réception
            </SidebarItem>
            <SidebarItem icon={Star}>Favoris</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading="Équipe">
            <SidebarItem icon={FileText}>Comptes rendus</SidebarItem>
            <SidebarItem icon={UsersRound}>Membres</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"with-counts":`import { Calendar, Inbox, Star } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithCounts() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              Réception
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              Aujourd’hui
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              Favoris
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"with-descriptions":`import { Archive, Settings, UsersRound } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithDescriptions() {
  const [place, setPlace] = useState("members");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={UsersRound}
              description="Inviter des personnes et définir leurs rôles"
              current={place === "members"}
              onClick={() => setPlace("members")}
            >
              Membres
            </SidebarItem>
            <SidebarItem
              icon={Archive}
              description="Notes que personne n’a ouvertes depuis un an"
              current={place === "archive"}
              onClick={() => setPlace("archive")}
            >
              Archives
            </SidebarItem>
            <SidebarItem
              icon={Settings}
              description="Nom, langue et notifications"
              current={place === "settings"}
              onClick={() => setPlace("settings")}
            >
              Paramètres
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"long-names":`import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function LongNames() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes" style={{ width: 208 }}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem trailing={<code>minutes</code>} trailingWraps current>
              Comptes rendus
            </SidebarItem>
            <SidebarItem
              trailing={<code>release-changelog</code>}
              trailingWraps
            >
              Historique
            </SidebarItem>
            <SidebarItem trailing={<code>fonts</code>} trailingWraps>
              Polices
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"nested-pages":`import { useState } from "react";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function NestedPages() {
  const [page, setPage] = useState("light");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Documentation">
        <SidebarContent>
          <SidebarGroup>
            <SidebarBranch label="Démarrage">
              <SidebarItem
                current={page === "install"}
                onClick={() => setPage("install")}
              >
                Installation
              </SidebarItem>
            </SidebarBranch>
            <SidebarBranch
              label="Thèmes"
              render={<button type="button" />}
              current={page === "theming"}
              onClick={() => setPage("theming")}
            >
              <SidebarBranch label="Couleurs">
                <SidebarItem
                  current={page === "light"}
                  onClick={() => setPage("light")}
                >
                  Mode clair
                </SidebarItem>
                <SidebarItem
                  current={page === "dark"}
                  onClick={() => setPage("dark")}
                >
                  Mode sombre
                </SidebarItem>
              </SidebarBranch>
              <SidebarItem
                current={page === "fonts"}
                onClick={() => setPage("fonts")}
              >
                Polices
              </SidebarItem>
            </SidebarBranch>
            <SidebarItem
              current={page === "changelog"}
              onClick={() => setPage("changelog")}
            >
              Historique
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"header-and-footer":`import { CircleUserRound, Inbox, NotebookPen, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function HeaderAndFooter() {
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes">
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            Notes
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              Réception
            </SidebarItem>
            <SidebarItem icon={Star}>Favoris</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />
            Camille Laurent
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}`,"with-search":`import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarEmpty,
  SidebarProvider,
  SidebarSearch,
} from "./ui/sidebar";

export function WithSearch() {
  const [word, setWord] = useState("");
  const places = [
    "Réception",
    "Aujourd’hui",
    "Brouillons",
    "Favoris",
    "Comptes rendus",
  ];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Notes" style={{ height: 260 }}>
        <SidebarSearch
          label="Rechercher"
          value={word}
          onValueChange={setWord}
        />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && <SidebarEmpty>Aucun résultat</SidebarEmpty>}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"hide-and-widen":`import { Calendar, Inbox, Star } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function HideAndWiden() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider
      collapsible
      resizable
      breakpoint={0}
      defaultWidth={220}
      minWidth={184}
      maxWidth={320}
    >
      <div style={{ background: "var(--color-desk)" }}>
        <header style={{ padding: "var(--space-5) var(--space-6)" }}>
          <SidebarTrigger />
        </header>
        <div style={{ display: "flex", height: 280 }}>
          <Sidebar label="Notes">
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  Réception
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  Aujourd’hui
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  Favoris
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            La page sélectionnée s’affiche ici.
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`,narrow:`import { Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function Narrow() {
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>Notes</strong>
      </header>
      <Sidebar label="Notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              Réception
            </SidebarItem>
            <SidebarItem icon={Star}>Favoris</SidebarItem>
            <SidebarItem icon={UsersRound}>Membres</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"app-window":`import {
  Archive,
  Calendar,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function AppWindow() {
  const [place, setPlace] = useState("Aujourd’hui");
  const item = (name: string) => ({
    current: name === place,
    onClick: () => setPlace(name),
    children: name,
  });
  return (
    <SidebarProvider collapsible resizable>
      <div style={{ background: "var(--color-desk)" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            padding: "var(--space-5) var(--space-6)",
          }}
        >
          <SidebarTrigger />
          <strong>{place}</strong>
        </header>
        <div style={{ display: "flex", height: 400 }}>
          <Sidebar label="Notes">
            <SidebarContent>
              <SidebarGroup heading="À moi">
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  {...item("Réception")}
                />
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  {...item("Aujourd’hui")}
                />
                <SidebarItem icon={NotebookPen} {...item("Brouillons")} />
              </SidebarGroup>
              <SidebarGroup heading="Équipe">
                <SidebarItem
                  icon={FileText}
                  trailing={46}
                  {...item("Comptes rendus")}
                />
                <SidebarItem
                  icon={UsersRound}
                  trailing={9}
                  {...item("Membres")}
                />
              </SidebarGroup>
              <SidebarGroup heading="Plus">
                <SidebarItem icon={Archive} {...item("Archives")} />
                <SidebarItem icon={Settings} {...item("Paramètres")} />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset style={{ padding: "0 var(--space-10)" }}>
            La page sélectionnée s’affiche ici.
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}`}};export{e as default};