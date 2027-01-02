var e={texts:{sizes:`Tailles`,sizesNote:`Sur mobile, les tailles « large », « wide » et « full » occupent tout l’écran.`,small:`Petite`,regular:`Normale`,large:`Grande`,wide:`Large`,full:`Plein écran`,groups:`Formulaire par sections`,groupsNote:`Passez size="large" pour aérer un formulaire découpé en plusieurs blocs.`,setUp:`Planifier une réunion`,setUpText:`Une invitation d’agenda sera envoyée avec ces informations.`,basics:`Informations générales`,name:`Intitulé`,nameValue:`Préparation du déploiement T2`,place:`Lieu`,placeValue:`Salle B, 3e étage`,date:`Date`,dateValue:`Jeudi 12 mars`,time:`Horaire`,timeValue:`De 14 h 00 à 15 h 00`,records:`Enregistrement`,record:`Enregistrer la réunion`,recordText:`L’accord des participants est demandé au lancement.`,summary:`Rédiger une synthèse à la fin`,summaryText:`Décisions et actions à suivre prêtes en quelques minutes.`,sharing:`Partage`,mailAll:`Envoyer le compte rendu par e-mail aux participants`,mailTeam:`Autoriser la lecture au reste de l’équipe`,invite:`Envoyer les invitations`,compare:`Vue scindée`,compareNote:`La prop fixedHeight maintient une hauteur stable quand on passe d’une version à l’autre.`,history:`Historique des versions`,historyText:`Choisissez une version pour afficher son contenu.`,version4:`Aujourd’hui, 10:24`,version3:`Hier, 18:02`,version2:`5 mars, 15:40`,version1:`5 mars, 15:12`,editor1:`Claire Moreau`,editor2:`Thomas Laurent`,restore:`Restaurer cette version`,settings:`Paramètres`,settingsExample:`Paramètres avec navigation`,settingsNote:``,general:`Affichage et langue`,recording:`Enregistrement`,notices:`Notifications`,members:`Membres`,largeText:`Texte agrandi`,largeTextText:`S’applique uniquement aux comptes rendus.`,weekStart:`Commencer la semaine le lundi`,weekStartText:`S’applique au calendrier et au point hebdomadaire.`,autoRecord:`Enregistrer dès le début d’une réunion`,autoRecordText:`Uniquement pour les réunions inscrites à votre agenda.`,silence:`Sauter les blancs`,silenceText:`Ignore les pauses de plus de 10 secondes à l’écoute.`,newMinutes:`Compte rendu disponible`,newMinutesText:`Uniquement pour les réunions auxquelles vous avez participé.`,dueTasks:`Échéance d’une action à suivre`,dueTasksText:`Envoyé la veille à 9 h 00.`,guests:`Autoriser les invités externes`,guestsText:`Un invité externe ne voit que la réunion où il est convié.`,approve:`Valider les nouveaux membres`,approveText:`L’accès d’un nouveau membre attend la validation d’un administrateur.`,edges:`Liste bord à bord`,edgesNote:`La prop flush sur DialogBody retire l’espacement interne pour aligner une liste sur les bords.`,handOver:`Désigner un relecteur`,handOverText:`Qui doit relire le devis ?`,person1:`Claire Moreau`,person2:`Thomas Laurent`,person3:`Inès Bernard`,person4:`Lucas Petit`,person5:`Aminata Diallo`,person6:`Julien Garnier`,sales:`Commercial`,systems:`DSI`,office:`Opérations`,handIt:`Désigner`,resizing:`Largeur dynamique`,resizingNote:`Modifier la prop size à chaud fait évoluer la largeur en douceur.`,showPreview:`Afficher l’aperçu`,hidePreview:`Masquer l’aperçu`,line1:`Le devis sera mis à jour pour 40 utilisateurs avec un engagement d’un an.`,line2:`Mise en service la deuxième semaine d’avril ; seule l’équipe commerciale l’utilisera pendant quinze jours.`,line3:`Seuls les comptes rendus des douze derniers mois seront migrés. Les plus anciens restent archivés.`,line4:`Les droits sont gérés par service, avec un référent dans chacun.`,line5:`Prochain point le 12 mars. La DSI aura terminé sa revue d’ici là.`,line6:`Le budget est présenté aux responsables de pôle la semaine prochaine. Les supports sont attendus vendredi.`,line7:`La formation se déroule en deux temps : prise en main, puis recherche et partage.`,basicNote:``,controlled:`Contrôlée`,controlledNote:``,input:`Avec formulaire`,long:`Contenu long`,longNote:``,nested:`Boîtes imbriquées`,locked:`Verrouillée pendant une action`,scene:`Superpositions empilées`,sceneNote:`Quand plusieurs superpositions s’empilent, Échap ferme une couche à la fois en partant du dessus.`,basic:`Exemple de base`,inputNote:`Un clic sur l’arrière-plan ne ferme pas la fenêtre afin d’éviter toute perte de saisie.`,lockedNote:`Tant que l’action est en cours, Échap et le bouton de fermeture sont désactivés.`,changing:`Hauteur dynamique`,changingNote:``,nestedNote:`Échap ferme la fenêtre du dessus et rend le focus à son déclencheur.`,share:`Partager le compte rendu`,shareTitle:`Partager le compte rendu ?`,shareText:`Chaque participant reçoit par e-mail les décisions et les actions à suivre.`,cancel:`Annuler`,shareIt:`Partager`,write:`Ajouter une note`,notes:`Compte rendu`,notesText:`Sous IME, la touche Échap ferme les suggestions de caractères sans fermer la boîte de dialogue.`,topics:`Sujet`,topicsHint:`Budget du prochain trimestre et date de lancement`,save:`Enregistrer`,importTerms:`Importer le glossaire`,importTitle:`Importer ce glossaire`,importing:`Importation en cours… Gardez cette fenêtre ouverte.`,importText:`128 termes seront ajoutés et remplaceront les entrées existantes du même nom.`,importIt:`Importer`,setAgenda:`Définir l’ordre du jour`,agenda:`Ordre du jour`,agendaText:`Ajoutez les sujets et la durée prévue pour chacun.`,item1:`Actions à suivre du dernier point`,item2:`Hypothèses du devis`,item3:`Planning de mise en ligne`,minutes:e=>`${e} min`,fewer:`Retirer une ligne`,more:`Ajouter un point`,read:`Voir les décisions`,decisions:`Décisions`,close:`Fermer`,nextTime:`Prochaine réunion`,nextMeeting:`Prochaine réunion`,when:`Le 12 mars à 14 h 00, pendant une heure`,editDetails:`Modifier le créneau`,topmost:`Échap ne ferme que la superposition du dessus.`,quote:`Relire le devis`,actions:`Actions`,rename:`Renommer`,postpone:`Reporter au prochain point`,callOff:`Annuler la réunion`,callOffTitle:`Annuler la réunion ?`,callOffText:`Tous les participants invités seront prévenus.`,back:`Retour`},code:{basic:`import { Share2 } from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";

export function Basic() {
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        Partager le compte rendu
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogIcon>
            <Icon icon={Share2} size={20} />
          </DialogIcon>
          <DialogTitle>Partager le compte rendu ?</DialogTitle>
          <DialogDescription>
            Chaque participant reçoit par e-mail les décisions et les actions à
            suivre.
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>Annuler</DialogClose>
          <DialogClose
            render={<Button tone="primary" leading={<Icon icon={Share2} />} />}
          >
            Partager
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,controlled:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

export function Controlled() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        Partager le compte rendu
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Partager le compte rendu ?</DialogTitle>
            <DialogDescription>
              Chaque participant reçoit par e-mail les décisions et les actions
              à suivre.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button tone="ghost" onClick={() => setOpen(false)}>
              Annuler
            </Button>
            <Button tone="primary" onClick={() => setOpen(false)}>
              Partager
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}`,sizes:`import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogScroll,
  type DialogSize,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

function Decisions({
  size,
  label,
}: {
  readonly size: DialogSize;
  readonly label: string;
}) {
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {label}
      </DialogTrigger>
      <DialogContent size={size}>
        <DialogHeader>
          <DialogTitle>Décisions</DialogTitle>
          <DialogDescription>
            Chaque participant reçoit par e-mail les décisions et les actions à
            suivre.
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogScroll>
          <div style={{ display: "grid", gap: "var(--space-4)" }}>
            <span>
              Le devis sera mis à jour pour 40 utilisateurs avec un engagement
              d’un an.
            </span>
            <span>
              Mise en service la deuxième semaine d’avril ; seule l’équipe
              commerciale l’utilisera pendant quinze jours.
            </span>
            <span>
              Seuls les comptes rendus des douze derniers mois seront migrés.
              Les plus anciens restent archivés.
            </span>
          </div>
        </DialogScroll>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>Annuler</DialogClose>
          <DialogClose render={<Button tone="primary" />}>Partager</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Decisions size="small" label="Petite" />
      <Decisions size="regular" label="Normale" />
      <Decisions size="large" label="Grande" />
      <Decisions size="wide" label="Large" />
      <Decisions size="full" label="Plein écran" />
    </div>
  );
}`,"with-form":`import { Pencil } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Textarea } from "./ui/textarea";

export function WithForm() {
  const [note, setNote] = useState("");
  return (
    <Dialog onOpenChange={(open) => open && setNote("")}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Pencil} />} />}
      >
        Ajouter une note
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle size="large">Compte rendu</DialogTitle>
          <DialogDescription>
            Sous IME, la touche Échap ferme les suggestions de caractères sans
            fermer la boîte de dialogue.
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <Field>
          <FieldLabel>Sujet</FieldLabel>
          <Textarea
            minRows={4}
            value={note}
            placeholder="Budget du prochain trimestre et date de lancement"
            onValueChange={setNote}
          />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>Annuler</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={note.trim() === ""} />}
          >
            Enregistrer
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,"form-in-groups":`import { CalendarPlus } from "lucide-react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogScroll,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Field, FieldLabel, Fieldset, FieldsetLegend } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function FormInGroups() {
  const pair = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "var(--space-8)",
  } as const;
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={CalendarPlus} />} />
        }
      >
        Planifier une réunion
      </DialogTrigger>
      <DialogContent size="large">
        <DialogHeader>
          <DialogTitle size="large">Planifier une réunion</DialogTitle>
          <DialogDescription>
            Une invitation d’agenda sera envoyée avec ces informations.
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogScroll>
          <div style={{ display: "grid", gap: "var(--space-16)" }}>
            <Fieldset>
              <FieldsetLegend>Informations générales</FieldsetLegend>
              <div style={pair}>
                <Field>
                  <FieldLabel>Intitulé</FieldLabel>
                  <Input defaultValue="Préparation du déploiement T2" />
                </Field>
                <Field>
                  <FieldLabel>Lieu</FieldLabel>
                  <Input defaultValue="Salle B, 3e étage" />
                </Field>
                <Field>
                  <FieldLabel>Date</FieldLabel>
                  <Input defaultValue="Jeudi 12 mars" />
                </Field>
                <Field>
                  <FieldLabel>Horaire</FieldLabel>
                  <Input defaultValue="De 14 h 00 à 15 h 00" />
                </Field>
              </div>
            </Fieldset>
            <Fieldset>
              <FieldsetLegend>Enregistrement</FieldsetLegend>
              <div style={pair}>
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  description="L’accord des participants est demandé au lancement."
                >
                  Enregistrer la réunion
                </FormControlLabel>
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  description="Décisions et actions à suivre prêtes en quelques minutes."
                >
                  Rédiger une synthèse à la fin
                </FormControlLabel>
              </div>
            </Fieldset>
            <Fieldset>
              <FieldsetLegend>Partage</FieldsetLegend>
              <FormControlLabel control={<Checkbox defaultChecked />}>
                Envoyer le compte rendu par e-mail aux participants
              </FormControlLabel>
              <FormControlLabel control={<Checkbox />}>
                Autoriser la lecture au reste de l’équipe
              </FormControlLabel>
            </Fieldset>
          </div>
        </DialogScroll>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>Annuler</DialogClose>
          <DialogClose render={<Button tone="primary" />}>
            Envoyer les invitations
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,"list-and-content":`import { useState } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogScroll,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { ContentTransition } from "./ui/content-transition";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

export function ListAndContent() {
  const versions = [
    {
      time: "Aujourd’hui, 10:24",
      editor: "Claire Moreau",
      lines: [
        "Le devis sera mis à jour pour 40 utilisateurs avec un engagement d’un an.",
        "Mise en service la deuxième semaine d’avril ; seule l’équipe commerciale l’utilisera pendant quinze jours.",
        "Seuls les comptes rendus des douze derniers mois seront migrés. Les plus anciens restent archivés.",
        "Les droits sont gérés par service, avec un référent dans chacun.",
        "Prochain point le 12 mars. La DSI aura terminé sa revue d’ici là.",
        "Le budget est présenté aux responsables de pôle la semaine prochaine. Les supports sont attendus vendredi.",
        "La formation se déroule en deux temps : prise en main, puis recherche et partage.",
      ],
    },
    {
      time: "Hier, 18:02",
      editor: "Thomas Laurent",
      lines: [
        "Le devis sera mis à jour pour 40 utilisateurs avec un engagement d’un an.",
        "Mise en service la deuxième semaine d’avril ; seule l’équipe commerciale l’utilisera pendant quinze jours.",
        "Seuls les comptes rendus des douze derniers mois seront migrés. Les plus anciens restent archivés.",
        "Les droits sont gérés par service, avec un référent dans chacun.",
      ],
    },
    {
      time: "5 mars, 15:40",
      editor: "Claire Moreau",
      lines: [
        "Le devis sera mis à jour pour 40 utilisateurs avec un engagement d’un an.",
        "Mise en service la deuxième semaine d’avril ; seule l’équipe commerciale l’utilisera pendant quinze jours.",
      ],
    },
    {
      time: "5 mars, 15:12",
      editor: "Claire Moreau",
      lines: [
        "Le devis sera mis à jour pour 40 utilisateurs avec un engagement d’un an.",
      ],
    },
  ];
  const [chosen, setChosen] = useState(0);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        Historique des versions
      </DialogTrigger>
      <DialogContent size="wide" fixedHeight>
        <DialogHeader>
          <DialogTitle>Historique des versions</DialogTitle>
          <DialogDescription>
            Choisissez une version pour afficher son contenu.
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody flush columns="300px minmax(0, 1fr)">
          <ScrollArea>
            <List style={{ padding: "var(--space-8) 0 var(--space-8) 16px" }}>
              {versions.map(({ time, editor }, index) => (
                <ListItem key={time}>
                  <ListRow
                    selected={index === chosen}
                    onClick={() => setChosen(index)}
                  >
                    <ListText title={time} description={editor} />
                  </ListRow>
                </ListItem>
              ))}
            </List>
          </ScrollArea>
          <DialogScroll>
            <ContentTransition value={chosen} animateHeight={false}>
              {versions[chosen]?.lines.map((line) => (
                <p key={line} style={{ margin: "0 0 var(--space-6)" }}>
                  {line}
                </p>
              ))}
            </ContentTransition>
          </DialogScroll>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>Annuler</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={chosen === 0} />}
          >
            Restaurer cette version
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,"with-navigation":`import { Bell, Languages, Mic, UsersRound } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { FormControlLabel } from "./ui/form-control-label";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogIcon,
  DialogScroll,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { ContentTransition } from "./ui/content-transition";
import { Fieldset, FieldsetLegend } from "./ui/field";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";
import { Switch } from "./ui/switch";

export function WithNavigation() {
  const sections = [
    {
      icon: Languages,
      name: "Affichage et langue",
      rows: [
        ["Texte agrandi", "S’applique uniquement aux comptes rendus."],
        [
          "Commencer la semaine le lundi",
          "S’applique au calendrier et au point hebdomadaire.",
        ],
      ],
    },
    {
      icon: Mic,
      name: "Enregistrement",
      rows: [
        [
          "Enregistrer dès le début d’une réunion",
          "Uniquement pour les réunions inscrites à votre agenda.",
        ],
        [
          "Sauter les blancs",
          "Ignore les pauses de plus de 10 secondes à l’écoute.",
        ],
      ],
    },
    {
      icon: Bell,
      name: "Notifications",
      rows: [
        [
          "Compte rendu disponible",
          "Uniquement pour les réunions auxquelles vous avez participé.",
        ],
        ["Échéance d’une action à suivre", "Envoyé la veille à 9 h 00."],
      ],
    },
    {
      icon: UsersRound,
      name: "Membres",
      rows: [
        [
          "Autoriser les invités externes",
          "Un invité externe ne voit que la réunion où il est convié.",
        ],
        [
          "Valider les nouveaux membres",
          "L’accès d’un nouveau membre attend la validation d’un administrateur.",
        ],
      ],
    },
  ];
  const [shown, setShown] = useState("Affichage et langue");
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        Paramètres
      </DialogTrigger>
      <DialogContent size="full">
        <SidebarProvider breakpoint={664}>
          <DialogHeader>
            <DialogIcon>
              <SidebarTrigger />
            </DialogIcon>
            <DialogTitle>Paramètres</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody flush columns="260px minmax(0, 1fr)">
            <Sidebar label="Paramètres">
              <SidebarContent>
                <SidebarGroup>
                  {sections.map(({ icon, name }) => (
                    <SidebarItem
                      key={name}
                      icon={icon}
                      current={name === shown}
                      onClick={() => setShown(name)}
                    >
                      {name}
                    </SidebarItem>
                  ))}
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <DialogScroll>
              <ContentTransition value={shown} animateHeight={false}>
                <Fieldset style={{ maxWidth: 560 }}>
                  <FieldsetLegend>{shown}</FieldsetLegend>
                  {sections
                    .find(({ name }) => name === shown)
                    ?.rows.map(([name, description]) => (
                      <FormControlLabel
                        key={name}
                        controlAtEnd
                        control={<Switch defaultChecked />}
                        description={description}
                      >
                        {name}
                      </FormControlLabel>
                    ))}
                </Fieldset>
              </ContentTransition>
            </DialogScroll>
          </DialogBody>
        </SidebarProvider>
      </DialogContent>
    </Dialog>
  );
}`,"from-edge-to-edge":`import { UsersRound } from "lucide-react";
import { useState } from "react";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

export function FromEdgeToEdge() {
  const people = [
    ["Claire Moreau", "Commercial", "sakura"],
    ["Thomas Laurent", "Commercial", "mugwort"],
    ["Inès Bernard", "DSI", "yuzu"],
    ["Lucas Petit", "DSI", "chocolate"],
    ["Aminata Diallo", "Opérations", "plain"],
    ["Julien Garnier", "Opérations", "strawberry"],
  ] as const;
  const [chosen, setChosen] = useState<string>();
  return (
    <Dialog onOpenChange={(open) => open && setChosen(undefined)}>
      <DialogTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={UsersRound} />} />
        }
      >
        Désigner un relecteur
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Désigner un relecteur</DialogTitle>
          <DialogDescription>Qui doit relire le devis ?</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody flush>
          <ScrollArea style={{ maxHeight: 272 }}>
            <List style={{ padding: "var(--space-4) 0 var(--space-4) 12px" }}>
              {people.map(([name, team, face]) => (
                <ListItem key={name}>
                  <ListRow
                    selected={name === chosen}
                    onClick={() => setChosen(name)}
                  >
                    <Avatar name={name} face={face} aria-hidden />
                    <ListText title={name} description={team} />
                  </ListRow>
                </ListItem>
              ))}
            </List>
          </ScrollArea>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>Annuler</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={chosen === undefined} />}
          >
            Désigner
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,"long-content":`import { FileText } from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogScroll,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";

export function LongContent() {
  return (
    <Dialog>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={FileText} />} />}
      >
        Voir les décisions
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle size="large">Décisions</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogScroll style={{ maxHeight: 240 }}>
          <p>
            Le devis sera mis à jour pour 40 utilisateurs avec un engagement
            d’un an.
          </p>
          <p>
            Mise en service la deuxième semaine d’avril ; seule l’équipe
            commerciale l’utilisera pendant quinze jours.
          </p>
          <p>
            Seuls les comptes rendus des douze derniers mois seront migrés. Les
            plus anciens restent archivés.
          </p>
          <p>
            Les droits sont gérés par service, avec un référent dans chacun.
          </p>
          <p>
            Prochain point le 12 mars. La DSI aura terminé sa revue d’ici là.
          </p>
          <p>
            Le budget est présenté aux responsables de pôle la semaine
            prochaine. Les supports sont attendus vendredi.
          </p>
          <p>
            La formation se déroule en deux temps : prise en main, puis
            recherche et partage.
          </p>
        </DialogScroll>
        <DialogFooter>
          <DialogClose render={<Button tone="primary" />}>Fermer</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,growing:`import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";

const list = {
  display: "grid",
  gap: "var(--space-4)",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

export function Growing() {
  const agenda = [
    "Actions à suivre du dernier point",
    "Hypothèses du devis",
    "Planning de mise en ligne",
  ];
  const [items, setItems] = useState(agenda.slice(0, 1));
  return (
    <Dialog onOpenChange={(open) => open && setItems(agenda.slice(0, 1))}>
      <DialogTrigger render={<Button tone="secondary" />}>
        Définir l’ordre du jour
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ordre du jour</DialogTitle>
          <DialogDescription>
            Ajoutez les sujets et la durée prévue pour chacun.
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <ul style={list}>
          {items.map((item, index) => (
            <li
              key={item}
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              {item}
              <span>{\`\${(index + 1) * 10} min\`}</span>
            </li>
          ))}
        </ul>
        <DialogFooter>
          <Button
            tone="ghost"
            disabled={items.length === 1}
            onClick={() => setItems(items.slice(0, -1))}
          >
            Retirer une ligne
          </Button>
          <Button
            tone="secondary"
            leading={<Icon icon={Plus} />}
            disabled={items.length === agenda.length}
            onClick={() => setItems(agenda.slice(0, items.length + 1))}
          >
            Ajouter un point
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,widening:`import { Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogScroll,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { TextMorph } from "./ui/text-morph";

export function Widening() {
  const [preview, setPreview] = useState(false);
  return (
    <Dialog onOpenChange={(open) => open && setPreview(false)}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Share2} />} />}
      >
        Partager le compte rendu
      </DialogTrigger>
      <DialogContent size={preview ? "large" : "small"}>
        <DialogHeader>
          <DialogTitle>Partager le compte rendu ?</DialogTitle>
          <DialogDescription>
            Chaque participant reçoit par e-mail les décisions et les actions à
            suivre.
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        {preview && (
          <DialogScroll>
            <div style={{ display: "grid", gap: "var(--space-4)" }}>
              <span>
                Le devis sera mis à jour pour 40 utilisateurs avec un engagement
                d’un an.
              </span>
              <span>
                Mise en service la deuxième semaine d’avril ; seule l’équipe
                commerciale l’utilisera pendant quinze jours.
              </span>
              <span>
                Seuls les comptes rendus des douze derniers mois seront migrés.
                Les plus anciens restent archivés.
              </span>
              <span>
                Les droits sont gérés par service, avec un référent dans chacun.
              </span>
              <span>
                Prochain point le 12 mars. La DSI aura terminé sa revue d’ici
                là.
              </span>
            </div>
          </DialogScroll>
        )}
        <DialogFooter>
          <Button tone="ghost" onClick={() => setPreview(!preview)}>
            <TextMorph
              text={preview ? "Masquer l’aperçu" : "Afficher l’aperçu"}
              variants={["Afficher l’aperçu", "Masquer l’aperçu"]}
            />
          </Button>
          <DialogClose render={<Button tone="primary" />}>Partager</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,nested:`import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

export function Nested() {
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        Modifier le créneau
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Prochaine réunion</DialogTitle>
          <DialogDescription>
            Le 12 mars à 14 h 00, pendant une heure
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogFooter>
          <Dialog>
            <DialogTrigger render={<Button tone="ghost" />}>
              Annuler la réunion
            </DialogTrigger>
            <DialogContent size="small">
              <DialogHeader>
                <DialogTitle>Annuler la réunion ?</DialogTitle>
                <DialogDescription>
                  Tous les participants invités seront prévenus.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button tone="ghost" />}>
                  Retour
                </DialogClose>
                <DialogClose render={<Button tone="danger" />}>
                  Annuler la réunion
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <DialogClose render={<Button tone="primary" />}>
            Enregistrer
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,locked:`import { Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";

export function Locked() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <Dialog open={open} onOpenChange={setOpen} locked={running}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Upload} />} />}
      >
        Importer le glossaire
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogIcon>
            <Icon icon={Upload} size={20} />
          </DialogIcon>
          <DialogTitle>Importer ce glossaire</DialogTitle>
          <DialogDescription>
            {running
              ? "Importation en cours… Gardez cette fenêtre ouverte."
              : "128 termes seront ajoutés et remplaceront les entrées existantes du même nom."}
          </DialogDescription>
          <DialogCloseButton disabled={running} />
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" disabled={running} />}>
            Annuler
          </DialogClose>
          <Button
            tone="primary"
            disabled={running}
            onClick={() => setRunning(true)}
          >
            Importer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,"next-meeting":`import { Archive, CalendarPlus, MoreHorizontal, Pencil } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

const list = {
  display: "grid",
  gap: "var(--space-4)",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

export function NextMeeting() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={CalendarPlus} />} />
        }
      >
        Prochaine réunion
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>Prochaine réunion</PopoverTitle>
        <p style={{ margin: 0 }}>Le 12 mars à 14 h 00, pendant une heure</p>
        <Dialog>
          <DialogTrigger render={<Button tone="secondary" size="small" />}>
            Modifier le créneau
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Prochaine réunion</DialogTitle>
              <DialogDescription>
                Échap ne ferme que la superposition du dessus.
              </DialogDescription>
              <DialogCloseButton />
            </DialogHeader>
            <ul style={list}>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                Relire le devis
                <Menu>
                  <MenuTrigger
                    render={
                      <IconButton label="Actions" size="compact">
                        <Icon icon={MoreHorizontal} />
                      </IconButton>
                    }
                  />
                  <MenuContent>
                    <MenuItem>
                      <Icon icon={Pencil} />
                      Renommer
                    </MenuItem>
                    <MenuItem>
                      <Icon icon={Archive} />
                      Reporter au prochain point
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </li>
            </ul>
            <DialogFooter>
              <Dialog>
                <DialogTrigger render={<Button tone="ghost" />}>
                  Annuler la réunion
                </DialogTrigger>
                <DialogContent size="small">
                  <DialogHeader>
                    <DialogTitle>Annuler la réunion ?</DialogTitle>
                    <DialogDescription>
                      Tous les participants invités seront prévenus.
                    </DialogDescription>
                    <DialogCloseButton />
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button tone="ghost" />}>
                      Retour
                    </DialogClose>
                    <DialogClose render={<Button tone="danger" />}>
                      Annuler la réunion
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <DialogClose render={<Button tone="primary" />}>
                Enregistrer
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PopoverContent>
    </Popover>
  );
}`}};export{e as default};