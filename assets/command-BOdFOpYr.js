var e={texts:{inline:`Affichage intégré`,dialog:`Dans une boîte de dialogue`,dialogNote:`hotkey="k" permet de l’ouvrir avec ⌘K sur Mac et Ctrl+K sur les autres systèmes.`,open:`Ouvrir la palette`,pages:`Pages imbriquées`,pagesNote:`Un élément avec page ouvre la CommandPage correspondante, tandis que Backspace dans le champ vide ou Escape revient en arrière.`,recent:`Utilisées récemment`,recentNote:`useRecentCommands enregistre vos derniers choix sous une clé du navigateur.`,async:`Résultats du serveur`,asyncNote:`Avec shouldFilter={false}, la liste affiche les résultats renvoyés par le serveur et loading affiche le squelette.`,keywords:`Recherche par mots-clés`,keywordsNote:`Les mots de keywords sont aussi pris en compte sans distinguer la casse, les accents, la largeur des caractères ni le type de kana, et les syllabes coréennes sont reconnues en cours de frappe.`,goTo:`Aller à`,calendar:`Calendrier`,members:`Membres`,invoices:`Factures`,create:`Créer`,note:`Nouvelle note`,event:`Nouvel événement`,invite:`Inviter un membre`,settings:`Paramètres`,theme:`Changer d’apparence`,light:`Clair`,dark:`Sombre`,auto:`Système`,assign:`Attribuer à`,people:[`Camille Laurent`,`Thomas Moreau`,`Léa Lefèvre`],recentGroup:`Récentes`,all:`Toutes les commandes`,searchCustomers:`Rechercher un client`,customers:[`Valfrais Alimentation`,`Imprimerie Vercors`,`Clinique Belvédère`,`Voyages Aurore`,`Librairie des Ormes`,`Outillage Garrigue`],cities:[`Lyon`,`Nantes`,`Bordeaux`,`Lille`,`Toulouse`,`Rennes`],chosen:`Dernière exécution`,ran:`La commande d’exemple a été exécutée`,customer:`Client choisi`,none:`Aucune pour l’instant`,keywordsHint:`Essayez « règlement »`,keywordsOf:{members:[`équipe`,`personnes`,`collaborateurs`],invoices:[`règlement`,`comptabilité`,`reçu`],theme:[`mode sombre`,`couleur`,`thème`],calendar:[`agenda`,`planning`,`date`]}},code:{"in-dialog":`import {
  Calendar,
  CalendarPlus,
  FileText,
  NotebookPen,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";
import { Shortcut } from "./ui/kbd";
import { ToastProvider, useToast } from "./ui/toast";

function Palette() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const run = (title: string) =>
    toast.add({ title, description: "La commande d’exemple a été exécutée" });
  return (
    <>
      <Button
        tone="secondary"
        trailing={<Shortcut keys={["mod", "K"]} />}
        onClick={() => setOpen(true)}
      >
        Ouvrir la palette
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} hotkey="k">
        <Command>
          <CommandInput />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="Aller à">
              <CommandItem icon={Calendar} onSelect={() => run("Calendrier")}>
                Calendrier
              </CommandItem>
              <CommandItem icon={Users} onSelect={() => run("Membres")}>
                Membres
              </CommandItem>
              <CommandItem icon={FileText} onSelect={() => run("Factures")}>
                Factures
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Créer">
              <CommandItem
                icon={NotebookPen}
                onSelect={() => run("Nouvelle note")}
              >
                Nouvelle note
              </CommandItem>
              <CommandItem
                icon={CalendarPlus}
                onSelect={() => run("Nouvel événement")}
              >
                Nouvel événement
              </CommandItem>
              <CommandItem
                icon={UserPlus}
                onSelect={() => run("Inviter un membre")}
              >
                Inviter un membre
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}

export function InDialog() {
  return (
    <ToastProvider>
      <Palette />
    </ToastProvider>
  );
}`,inline:`import {
  Calendar,
  CalendarPlus,
  FileText,
  NotebookPen,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";

export function Inline() {
  const [chosen, setChosen] = useState("Aucune pour l’instant");
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty />
          <CommandGroup heading="Aller à">
            <CommandItem
              icon={Calendar}
              shortcut={["G", "C"]}
              onSelect={() => setChosen("Calendrier")}
            >
              Calendrier
            </CommandItem>
            <CommandItem
              icon={Users}
              shortcut={["G", "M"]}
              onSelect={() => setChosen("Membres")}
            >
              Membres
            </CommandItem>
            <CommandItem
              icon={FileText}
              shortcut={["G", "I"]}
              onSelect={() => setChosen("Factures")}
            >
              Factures
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Créer">
            <CommandItem
              icon={NotebookPen}
              shortcut={["mod", "J"]}
              onSelect={() => setChosen("Nouvelle note")}
            >
              Nouvelle note
            </CommandItem>
            <CommandItem
              icon={CalendarPlus}
              shortcut={["mod", "E"]}
              onSelect={() => setChosen("Nouvel événement")}
            >
              Nouvel événement
            </CommandItem>
            <CommandItem
              icon={UserPlus}
              onSelect={() => setChosen("Inviter un membre")}
            >
              Inviter un membre
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        Dernière exécution: {chosen}
      </p>
    </div>
  );
}`,"nested-pages":`import {
  CalendarPlus,
  Contrast,
  Moon,
  NotebookPen,
  Sun,
  SunMoon,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPage,
} from "./ui/command";

export function NestedPages() {
  const [chosen, setChosen] = useState("Aucune pour l’instant");
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty />
          <CommandGroup heading="Paramètres">
            <CommandItem icon={Contrast} page="theme">
              Changer d’apparence
            </CommandItem>
            <CommandItem icon={UserRound} page="assign">
              Attribuer à
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Créer">
            <CommandItem
              icon={NotebookPen}
              onSelect={() => setChosen("Nouvelle note")}
            >
              Nouvelle note
            </CommandItem>
            <CommandItem
              icon={CalendarPlus}
              onSelect={() => setChosen("Nouvel événement")}
            >
              Nouvel événement
            </CommandItem>
          </CommandGroup>
          <CommandPage name="theme">
            <CommandItem icon={Sun} onSelect={() => setChosen("Clair")}>
              Clair
            </CommandItem>
            <CommandItem icon={Moon} onSelect={() => setChosen("Sombre")}>
              Sombre
            </CommandItem>
            <CommandItem icon={SunMoon} onSelect={() => setChosen("Système")}>
              Système
            </CommandItem>
          </CommandPage>
          <CommandPage name="assign">
            {["Camille Laurent", "Thomas Moreau", "Léa Lefèvre"].map(
              (person) => (
                <CommandItem
                  key={person}
                  icon={UserRound}
                  onSelect={() => setChosen(person)}
                >
                  {person}
                </CommandItem>
              ),
            )}
          </CommandPage>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        Dernière exécution: {chosen}
      </p>
    </div>
  );
}`,"recently-used":`import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  useRecentCommands,
} from "./ui/command";

export function RecentlyUsed() {
  const [recent, addRecent] = useRecentCommands("recent-commands");
  const all = [
    "Calendrier",
    "Membres",
    "Factures",
    "Nouvelle note",
    "Nouvel événement",
    "Inviter un membre",
  ];
  return (
    <Command style={{ width: 440 }}>
      <CommandInput />
      <CommandList>
        <CommandEmpty />
        <CommandGroup heading="Récentes" hideOnSearch>
          {recent.map((name) => (
            <CommandItem key={name} onSelect={() => addRecent(name)}>
              {name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Toutes les commandes">
          {all.map((name) => (
            <CommandItem key={name} onSelect={() => addRecent(name)}>
              {name}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}`,"server-results":`import { useEffect, useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";

export function ServerResults() {
  const [chosen, setChosen] = useState("Aucune pour l’instant");
  const [query, setQuery] = useState("");
  const [answered, setAnswered] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setAnswered(query), 600);
    return () => clearTimeout(timer);
  }, [query]);
  return (
    <div style={{ width: 440 }}>
      <Command value={query} onValueChange={setQuery} shouldFilter={false}>
        <CommandInput placeholder="Rechercher un client" />
        <CommandList loading={query !== answered}>
          <CommandEmpty />
          {[
            "Valfrais Alimentation",
            "Imprimerie Vercors",
            "Clinique Belvédère",
            "Voyages Aurore",
            "Librairie des Ormes",
            "Outillage Garrigue",
          ].map(
            (customer, index) =>
              customer.toLowerCase().includes(answered.toLowerCase()) && (
                <CommandItem
                  key={customer}
                  description={
                    [
                      "Lyon",
                      "Nantes",
                      "Bordeaux",
                      "Lille",
                      "Toulouse",
                      "Rennes",
                    ][index]
                  }
                  onSelect={() => setChosen(customer)}
                >
                  {customer}
                </CommandItem>
              ),
          )}
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        Client choisi: {chosen}
      </p>
    </div>
  );
}`,"other-words":`import { Calendar, Contrast, FileText, Users } from "lucide-react";
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";

export function OtherWords() {
  const [chosen, setChosen] = useState("Aucune pour l’instant");
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput placeholder="Essayez « règlement »" />
        <CommandList>
          <CommandEmpty />
          <CommandItem
            icon={Calendar}
            keywords={["agenda", "planning", "date"]}
            onSelect={() => setChosen("Calendrier")}
          >
            Calendrier
          </CommandItem>
          <CommandItem
            icon={Users}
            keywords={["équipe", "personnes", "collaborateurs"]}
            onSelect={() => setChosen("Membres")}
          >
            Membres
          </CommandItem>
          <CommandItem
            icon={FileText}
            keywords={["règlement", "comptabilité", "reçu"]}
            onSelect={() => setChosen("Factures")}
          >
            Factures
          </CommandItem>
          <CommandItem
            icon={Contrast}
            keywords={["mode sombre", "couleur", "thème"]}
            onSelect={() => setChosen("Changer d’apparence")}
          >
            Changer d’apparence
          </CommandItem>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        Dernière exécution: {chosen}
      </p>
    </div>
  );
}`}};export{e as default};