var e={texts:{exampleServices:`Tous les services associés`,exampleOutcomes:`Issues d’une connexion`,exampleStates:`Chargement, vide, échec`,title:`Services associés`,connectService:`Associer un service`,connect:e=>`Associer ${e}`,talk:`Messagerie et réunions`,documents:`Documents`,business:`Clients et ventes`,search:`Rechercher un service`,nothingFound:e=>`Aucun service ne correspond à « ${e} »`,showAll:`Tout afficher`,calendar:`Agenda`,calendarReads:`Événements, invités et salles`,calendarChanges:`Créer, déplacer et annuler des événements`,mail:`Messagerie`,mailReads:`Messages et pièces jointes`,mailChanges:`Rédiger des brouillons, envoyer et archiver`,chat:`Chat d’équipe`,chatReads:`Canaux dont vous êtes membre`,chatChanges:`Publier et modifier des messages`,drive:`Stockage cloud`,driveReads:`Fichiers que vous pouvez ouvrir`,driveChanges:`Créer et modifier des fichiers`,wiki:`Wiki`,wikiReads:`Pages et commentaires`,wikiChanges:`Créer et modifier des pages`,contracts:`Archives des contrats de la direction juridique (toutes régions)`,contractsReads:`Contrats signés et échéances`,contractsChanges:`Aucune modification`,tickets:`Tickets d’assistance`,ticketsReads:`Tickets et réponses`,ticketsChanges:`Répondre aux tickets et les clôturer`,customers:`Fichier clients`,customersReads:`Contacts et opportunités`,customersChanges:`Modifier les contacts et ajouter des notes`,invoices:`Factures`,invoicesReads:`Factures et règlements`,invoicesChanges:`Créer des brouillons de facture`,reads:`Peut voir`,changes:`Peut modifier`,before:`Avant d’agir`,asksFirst:`Demande votre accord`,goSignIn:`Se connecter`,waiting:`En attente…`,cancel:`Annuler`,back:`Retour`,tryAgain:`Réessayer`,done:`Terminer`,connectAnother:`Associer encore`,continueAt:e=>`Continuer sur ${e}`,staysOpen:`Connectez-vous sur ce site et choisissez un compte. Vous reviendrez ici automatiquement.`,cancelled:`Non associé`,cancelledText:`La connexion a été annulée. Aucune donnée n’a été partagée.`,failed:e=>`${e} ne répond pas`,failedText:`Aucune donnée n’a été partagée. Réessayez dans quelques minutes.`,connected:`Associé`,me:`maya@example.com`,private:`maya@example.net`,team:`legal-archive@example.com`,usedNow:`Utilisé à l’instant`,usedToday:`Utilisé aujourd’hui à 9 h 40`,usedYesterday:`Utilisé hier`,usedLastWeek:`Utilisé le 16 déc.`,usedNever:`Jamais utilisé`,signedOut:`Connexion expirée le 21 déc.`,signIn:`Se reconnecter`,disconnect:`Dissocier`,disconnectTitle:e=>`Dissocier ${e} ?`,disconnectText:`« Point du lundi » et « Réservation de salle » s’arrêteront. Aucune donnée du service ne sera supprimée.`,addAccount:`Ajouter un compte`,none:`Aucun service associé`,noneText:`Associez un service pour permettre à l’agent de consulter vos outils ou préparer votre travail.`,comma:`, `,stage:`Résultat de connexion`,stageWaiting:`En attente`,stageCancelled:`Annulé`,stageFailed:`Échec`,stageDone:`Associé`,state:`État`,stateLoading:`Chargement`,stateEmpty:`Vide`,stateFailed:`Échec`,notLoaded:`Impossible de charger les services associés`,notLoadedText:`Vos services continuent de fonctionner en arrière-plan.`,connectShort:`Associer`},code:{services:`import {
  BadgeDollarSign,
  CalendarDays,
  ExternalLink,
  FileText,
  FolderOpen,
  type LucideIcon,
  Mail,
  MessagesSquare,
  Plug,
  Plus,
  ReceiptText,
  SearchX,
  Signature,
  Ticket,
  Unplug,
} from "lucide-react";
import { useRef, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogScroll,
  DialogTitle,
} from "./ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { EmptyState } from "./ui/empty-state";
import { Notice } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { SearchField } from "./ui/search-field";
import { Separator } from "./ui/separator";

type Group = "talk" | "documents" | "business";

interface Service {
  readonly id: string;
  readonly name: string;
  readonly icon: LucideIcon;
  readonly group: Group;
  readonly host: string;
  readonly reads: string;
  readonly changes: string;
}

interface Account {
  readonly id: string;
  readonly service: string;
  readonly name: string;
  readonly used: string;
  readonly signedOut?: boolean;
}

function useServices(): readonly Service[] {
  return [
    {
      id: "calendar",
      name: "Agenda",
      icon: CalendarDays,
      group: "talk",
      host: "calendar.example.com",
      reads: "Événements, invités et salles",
      changes: "Créer, déplacer et annuler des événements",
    },
    {
      id: "mail",
      name: "Messagerie",
      icon: Mail,
      group: "talk",
      host: "mail.example.com",
      reads: "Messages et pièces jointes",
      changes: "Rédiger des brouillons, envoyer et archiver",
    },
    {
      id: "chat",
      name: "Chat d’équipe",
      icon: MessagesSquare,
      group: "talk",
      host: "chat.example.com",
      reads: "Canaux dont vous êtes membre",
      changes: "Publier et modifier des messages",
    },
    {
      id: "drive",
      name: "Stockage cloud",
      icon: FolderOpen,
      group: "documents",
      host: "drive.example.com",
      reads: "Fichiers que vous pouvez ouvrir",
      changes: "Créer et modifier des fichiers",
    },
    {
      id: "wiki",
      name: "Wiki",
      icon: FileText,
      group: "documents",
      host: "wiki.example.com",
      reads: "Pages et commentaires",
      changes: "Créer et modifier des pages",
    },
    {
      id: "contracts",
      name: "Archives des contrats de la direction juridique (toutes régions)",
      icon: Signature,
      group: "documents",
      host: "contracts.example.com",
      reads: "Contrats signés et échéances",
      changes: "Aucune modification",
    },
    {
      id: "tickets",
      name: "Tickets d’assistance",
      icon: Ticket,
      group: "business",
      host: "tickets.example.com",
      reads: "Tickets et réponses",
      changes: "Répondre aux tickets et les clôturer",
    },
    {
      id: "customers",
      name: "Fichier clients",
      icon: BadgeDollarSign,
      group: "business",
      host: "customers.example.com",
      reads: "Contacts et opportunités",
      changes: "Modifier les contacts et ajouter des notes",
    },
    {
      id: "invoices",
      name: "Factures",
      icon: ReceiptText,
      group: "business",
      host: "invoices.example.com",
      reads: "Factures et règlements",
      changes: "Créer des brouillons de facture",
    },
  ];
}

type Outcome = "cancelled" | "failed" | "done";

type Stage = "ask" | "waiting" | Outcome;

function signInAt(service: Service, attempt: number): Promise<Outcome> {
  const first: Readonly<Record<string, Outcome>> = {
    tickets: "cancelled",
    customers: "failed",
  };
  const outcome = attempt === 0 ? (first[service.id] ?? "done") : "done";
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(outcome), 2600);
  });
}

function Access({ service }: { readonly service: Service }) {
  return (
    <DescriptionList
      items={[
        ["Peut voir", service.reads],
        ["Peut modifier", service.changes],
        ["Avant d’agir", "Demande votre accord"],
      ]}
    />
  );
}

interface OutcomeNoteProps {
  readonly service: Service;
  readonly stage: Stage;
  readonly account: string;
}

function OutcomeNote({ service, stage, account }: OutcomeNoteProps) {
  return (
    <ContentTransition value={stage}>
      {stage === "waiting" ? (
        <Notice title={\`Continuer sur \${service.host}\`}>
          Connectez-vous sur ce site et choisissez un compte. Vous reviendrez
          ici automatiquement.
        </Notice>
      ) : stage === "cancelled" ? (
        <Notice title="Non associé">
          La connexion a été annulée. Aucune donnée n’a été partagée.
        </Notice>
      ) : stage === "failed" ? (
        <Notice tone="danger" title={\`\${service.name} ne r\\xE9pond pas\`}>
          Aucune donnée n’a été partagée. Réessayez dans quelques minutes.
        </Notice>
      ) : stage === "done" ? (
        <Notice tone="success" title="Associé">
          {account}
        </Notice>
      ) : null}
    </ContentTransition>
  );
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

interface ConnectButtonsProps {
  readonly stage: Stage;
  readonly again: boolean;
  readonly onGo: () => void;
  readonly onBack: () => void;
  readonly onDone: () => void;
}

function ConnectButtons({
  stage,
  again,
  onGo,
  onBack,
  onDone,
}: ConnectButtonsProps) {
  return (
    <>
      <Button tone="ghost" onClick={onBack}>
        {stage === "waiting"
          ? "Annuler"
          : stage === "done"
            ? "Associer encore"
            : "Retour"}
      </Button>
      {stage === "done" ? (
        <Button tone="primary" onClick={onDone}>
          Terminer
        </Button>
      ) : (
        <FeedbackButton
          tone="primary"
          feedback={stage === "waiting" ? "working" : "idle"}
          workingLabel="En attente…"
          leading={again ? undefined : <Icon icon={ExternalLink} />}
          onClick={onGo}
        >
          {again ? "Réessayer" : "Se connecter"}
        </FeedbackButton>
      )}
    </>
  );
}

interface DirectoryProps {
  readonly services: readonly Service[];
  readonly onPick: (service: Service) => void;
}

function Directory({ services, onPick }: DirectoryProps) {
  const [word, setWord] = useState("");
  const needle = word.trim().toLowerCase();
  const found = services.filter(({ name, reads, changes }) =>
    \`\${name} \${reads} \${changes}\`.toLowerCase().includes(needle),
  );
  const groups = [
    ["talk", "Messagerie et réunions"],
    ["documents", "Documents"],
    ["business", "Clients et ventes"],
  ] as const;
  return (
    <>
      <SearchField
        placeholder="Rechercher un service"
        value={word}
        onValueChange={setWord}
      />
      <DialogScroll>
        {found.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title={\`Aucun service ne correspond \\xE0 \\xAB \${word.trim()} \\xBB\`}
            actions={
              <Button tone="secondary" onClick={() => setWord("")}>
                Tout afficher
              </Button>
            }
          />
        ) : (
          <div style={{ display: "grid", gap: "var(--space-8)" }}>
            {groups.map(([group, heading]) => {
              const rows = found.filter((each) => each.group === group);
              return rows.length === 0 ? null : (
                <section key={group}>
                  <ListLabel>{heading}</ListLabel>
                  <List arrow>
                    {rows.map((service) => (
                      <ListItem key={service.id}>
                        <ListRow onClick={() => onPick(service)}>
                          <Icon icon={service.icon} sign />
                          <ListText
                            title={service.name}
                            description={service.reads}
                          />
                        </ListRow>
                      </ListItem>
                    ))}
                  </List>
                </section>
              );
            })}
          </div>
        )}
      </DialogScroll>
    </>
  );
}

interface ConnectDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly services: readonly Service[];
  readonly picked: Service | undefined;
  readonly onPick: (service: Service | undefined) => void;
  readonly onConnect: (service: Service) => void;
}

function ConnectDialog({
  open,
  onOpenChange,
  services,
  picked,
  onPick,
  onConnect,
}: ConnectDialogProps) {
  const [stage, setStage] = useState<Stage>("ask");
  const [attempts, setAttempts] = useState(0);
  // What comes back from a window that was given up counts for nothing.
  const latest = useRef(0);
  const reset = () => {
    latest.current += 1;
    setStage("ask");
  };
  const show = (service: Service | undefined) => {
    reset();
    setAttempts(0);
    onPick(service);
  };
  const go = async (service: Service) => {
    const own = (latest.current += 1);
    setStage("waiting");
    const outcome = await signInAt(service, attempts);
    if (own !== latest.current) return;
    setAttempts(attempts + 1);
    setStage(outcome);
    if (outcome === "done") onConnect(service);
  };
  const close = (next: boolean) => {
    onOpenChange(next);
    if (!next) reset();
  };
  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent size="large">
        <DialogHeader>
          {picked !== undefined && (
            <DialogIcon>
              <Icon icon={picked.icon} size={20} />
            </DialogIcon>
          )}
          <DialogTitle>
            {picked === undefined
              ? "Associer un service"
              : \`Associer \${picked.name}\`}
          </DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        {picked === undefined ? (
          <Directory services={services} onPick={show} />
        ) : (
          <>
            <DialogBody style={column}>
              <Access service={picked} />
              <OutcomeNote
                service={picked}
                stage={stage}
                account="maya@example.com"
              />
            </DialogBody>
            <DialogFooter>
              <ConnectButtons
                stage={stage}
                again={attempts > 0}
                onGo={() => void go(picked)}
                onBack={() => (stage === "waiting" ? reset() : show(undefined))}
                onDone={() => close(false)}
              />
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

const plainRow = {
  display: "flex",
  alignItems: "center",
  gap: "var(--space-6)",
  minHeight: 40,
} as const;

const quiet = {
  display: "block",
  color: "var(--color-text-2)",
  fontSize: "var(--text-label)",
  lineHeight: "var(--leading-label)",
} as const;

interface AccountRowProps {
  readonly account: Account;
  readonly onSignIn: () => void;
  readonly onDisconnect: () => void;
}

function AccountRow({ account, onSignIn, onDisconnect }: AccountRowProps) {
  const { state, run } = useFeedback();
  return (
    <li style={{ ...plainRow, flexWrap: "wrap", rowGap: "var(--space-3)" }}>
      <span className="ui-ink-box" style={{ flex: "1 1 160px" }}>
        <strong style={{ display: "block", overflowWrap: "anywhere" }}>
          {account.name}
        </strong>
        <span style={quiet}>
          {account.signedOut ? "Connexion expirée le 21 déc." : account.used}
        </span>
      </span>
      {(account.signedOut || state !== "idle") && (
        <FeedbackButton
          tone="primary"
          size="compact"
          feedback={state}
          onClick={() =>
            void run(async () => {
              await new Promise((resolve) => {
                window.setTimeout(resolve, 1600);
              });
              onSignIn();
            })
          }
        >
          Se reconnecter
        </FeedbackButton>
      )}
      <Button size="compact" tone="ghost" onClick={onDisconnect}>
        Dissocier
      </Button>
    </li>
  );
}

interface ServiceDrawerProps {
  readonly service: Service | undefined;
  readonly accounts: readonly Account[];
  readonly onClose: () => void;
  readonly onAdd: (service: Service) => void;
  readonly onSignIn: (account: Account) => void;
  readonly onDisconnect: (account: Account) => void;
}

function ServiceDrawer({
  service,
  accounts,
  onClose,
  onAdd,
  onSignIn,
  onDisconnect,
}: ServiceDrawerProps) {
  const [asked, setAsked] = useState<Account>();
  // What was open last stays in the drawer while it closes.
  const [last, setLast] = useState(service);
  if (service !== undefined && service !== last) setLast(service);
  if (last === undefined) return null;
  return (
    <Drawer
      open={service !== undefined}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{last.name}</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={column}>
          <ul style={{ ...column, margin: 0, padding: 0, listStyle: "none" }}>
            {accounts.map((account) => (
              <AccountRow
                key={account.id}
                account={account}
                onSignIn={() => onSignIn(account)}
                onDisconnect={() => setAsked(account)}
              />
            ))}
          </ul>
          <Separator
            style={{
              marginBlock: "calc(var(--section-air) - var(--space-8))",
            }}
          />
          <Access service={last} />
        </DrawerBody>
        <DrawerFooter>
          <Button
            tone="secondary"
            leading={<Icon icon={Plus} />}
            onClick={() => onAdd(last)}
          >
            Ajouter un compte
          </Button>
        </DrawerFooter>
      </DrawerContent>
      <ConfirmDialog
        open={asked !== undefined}
        tone="danger"
        icon={Unplug}
        title={\`Dissocier \${last.name} ?\`}
        body="« Point du lundi » et « Réservation de salle » s’arrêteront. Aucune donnée du service ne sera supprimée."
        confirmLabel="Dissocier"
        onCancel={() => setAsked(undefined)}
        onConfirm={() => {
          if (asked !== undefined) onDisconnect(asked);
          setAsked(undefined);
        }}
      />
    </Drawer>
  );
}

const screen = { width: "100%", height: "100dvh" } as const;

const narrow = { justifyContent: "center" } as const;

export function Services() {
  const services = useServices();
  const [accounts, setAccounts] = useState<readonly Account[]>([
    {
      id: "mail",
      service: "mail",
      name: "maya@example.com",
      used: "Utilisé hier",
      signedOut: true,
    },
    {
      id: "calendar",
      service: "calendar",
      name: "maya@example.com",
      used: "Utilisé à l’instant",
    },
    {
      id: "drive",
      service: "drive",
      name: "maya@example.com",
      used: "Utilisé aujourd’hui à 9 h 40",
    },
    {
      id: "drive-private",
      service: "drive",
      name: "maya@example.net",
      used: "Utilisé le 16 déc.",
    },
    {
      id: "contracts",
      service: "contracts",
      name: "legal-archive@example.com",
      used: "Utilisé hier",
    },
  ]);
  const [opened, setOpened] = useState<string>();
  const [connecting, setConnecting] = useState(false);
  const [picked, setPicked] = useState<Service>();
  const nextId = useRef(1);

  const of = (service: Service) =>
    accounts.filter((account) => account.service === service.id);
  const needsSignIn = (service: Service) =>
    of(service).some((account) => account.signedOut);
  const connected = services
    .filter((service) => of(service).length > 0)
    .sort((a, b) => Number(needsSignIn(b)) - Number(needsSignIn(a)));
  const add = (service: Service | undefined) => {
    setOpened(undefined);
    setPicked(service);
    setConnecting(true);
  };
  return (
    <div style={screen}>
      <Page>
        <PageHeader>
          <PageTitle icon={Plug} title="Services associés" />
          <PageHeaderActions>
            <Button
              tone="primary"
              leading={<Icon icon={Plus} />}
              onClick={() => add(undefined)}
            >
              Associer
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 640px)" style={narrow}>
          <ScrollArea>
            <PageColumn>
              {connected.length === 0 ? (
                <Card>
                  <EmptyState
                    icon={Plug}
                    title="Aucun service associé"
                    description="Associez un service pour permettre à l’agent de consulter vos outils ou préparer votre travail."
                  />
                </Card>
              ) : (
                <Card style={{ padding: "var(--space-6)" }}>
                  <List divided arrow>
                    {connected.map((service) => {
                      const own = of(service);
                      return (
                        <ListItem key={service.id}>
                          <ListRow onClick={() => setOpened(service.id)}>
                            <Icon icon={service.icon} sign />
                            <ListText
                              title={service.name}
                              description={own
                                .map(({ name }) => name)
                                .join(", ")}
                              status={
                                needsSignIn(service) && (
                                  <Badge tone="warning">Se reconnecter</Badge>
                                )
                              }
                            />
                          </ListRow>
                        </ListItem>
                      );
                    })}
                  </List>
                </Card>
              )}
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
      <ServiceDrawer
        service={connected.find(({ id }) => id === opened)}
        accounts={accounts.filter(({ service }) => service === opened)}
        onClose={() => setOpened(undefined)}
        onAdd={add}
        onSignIn={({ id }) =>
          setAccounts((now) =>
            now.map((each) =>
              each.id === id
                ? { ...each, used: "Utilisé à l’instant", signedOut: false }
                : each,
            ),
          )
        }
        onDisconnect={({ id }) =>
          setAccounts((now) => now.filter((each) => each.id !== id))
        }
      />
      <ConnectDialog
        open={connecting}
        onOpenChange={setConnecting}
        services={services.filter((service) => of(service).length === 0)}
        picked={picked}
        onPick={setPicked}
        onConnect={(service) =>
          setAccounts((now) => [
            ...now,
            {
              id: \`new-\${nextId.current++}\`,
              service: service.id,
              name: now.some((each) => each.service === service.id)
                ? "maya@example.net"
                : "maya@example.com",
              used: "Jamais utilisé",
            },
          ])
        }
      />
    </div>
  );
}`,"sign-in-outcomes":`import {
  BadgeDollarSign,
  CalendarDays,
  ExternalLink,
  FileText,
  FolderOpen,
  type LucideIcon,
  Mail,
  MessagesSquare,
  ReceiptText,
  Signature,
  Ticket,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { Notice } from "./ui/notice";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { DescriptionList } from "./ui/metadata";
import { SegmentedControl } from "./ui/segmented-control";

type Group = "talk" | "documents" | "business";

interface Service {
  readonly id: string;
  readonly name: string;
  readonly icon: LucideIcon;
  readonly group: Group;
  readonly host: string;
  readonly reads: string;
  readonly changes: string;
}

function useServices(): readonly Service[] {
  return [
    {
      id: "calendar",
      name: "Agenda",
      icon: CalendarDays,
      group: "talk",
      host: "calendar.example.com",
      reads: "Événements, invités et salles",
      changes: "Créer, déplacer et annuler des événements",
    },
    {
      id: "mail",
      name: "Messagerie",
      icon: Mail,
      group: "talk",
      host: "mail.example.com",
      reads: "Messages et pièces jointes",
      changes: "Rédiger des brouillons, envoyer et archiver",
    },
    {
      id: "chat",
      name: "Chat d’équipe",
      icon: MessagesSquare,
      group: "talk",
      host: "chat.example.com",
      reads: "Canaux dont vous êtes membre",
      changes: "Publier et modifier des messages",
    },
    {
      id: "drive",
      name: "Stockage cloud",
      icon: FolderOpen,
      group: "documents",
      host: "drive.example.com",
      reads: "Fichiers que vous pouvez ouvrir",
      changes: "Créer et modifier des fichiers",
    },
    {
      id: "wiki",
      name: "Wiki",
      icon: FileText,
      group: "documents",
      host: "wiki.example.com",
      reads: "Pages et commentaires",
      changes: "Créer et modifier des pages",
    },
    {
      id: "contracts",
      name: "Archives des contrats de la direction juridique (toutes régions)",
      icon: Signature,
      group: "documents",
      host: "contracts.example.com",
      reads: "Contrats signés et échéances",
      changes: "Aucune modification",
    },
    {
      id: "tickets",
      name: "Tickets d’assistance",
      icon: Ticket,
      group: "business",
      host: "tickets.example.com",
      reads: "Tickets et réponses",
      changes: "Répondre aux tickets et les clôturer",
    },
    {
      id: "customers",
      name: "Fichier clients",
      icon: BadgeDollarSign,
      group: "business",
      host: "customers.example.com",
      reads: "Contacts et opportunités",
      changes: "Modifier les contacts et ajouter des notes",
    },
    {
      id: "invoices",
      name: "Factures",
      icon: ReceiptText,
      group: "business",
      host: "invoices.example.com",
      reads: "Factures et règlements",
      changes: "Créer des brouillons de facture",
    },
  ];
}

type Outcome = "cancelled" | "failed" | "done";

type Stage = "ask" | "waiting" | Outcome;

function Access({ service }: { readonly service: Service }) {
  return (
    <DescriptionList
      items={[
        ["Peut voir", service.reads],
        ["Peut modifier", service.changes],
        ["Avant d’agir", "Demande votre accord"],
      ]}
    />
  );
}

interface OutcomeNoteProps {
  readonly service: Service;
  readonly stage: Stage;
  readonly account: string;
}

function OutcomeNote({ service, stage, account }: OutcomeNoteProps) {
  return (
    <ContentTransition value={stage}>
      {stage === "waiting" ? (
        <Notice title={\`Continuer sur \${service.host}\`}>
          Connectez-vous sur ce site et choisissez un compte. Vous reviendrez
          ici automatiquement.
        </Notice>
      ) : stage === "cancelled" ? (
        <Notice title="Non associé">
          La connexion a été annulée. Aucune donnée n’a été partagée.
        </Notice>
      ) : stage === "failed" ? (
        <Notice tone="danger" title={\`\${service.name} ne r\\xE9pond pas\`}>
          Aucune donnée n’a été partagée. Réessayez dans quelques minutes.
        </Notice>
      ) : stage === "done" ? (
        <Notice tone="success" title="Associé">
          {account}
        </Notice>
      ) : null}
    </ContentTransition>
  );
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

interface ConnectButtonsProps {
  readonly stage: Stage;
  readonly again: boolean;
  readonly onGo: () => void;
  readonly onBack: () => void;
  readonly onDone: () => void;
}

function ConnectButtons({
  stage,
  again,
  onGo,
  onBack,
  onDone,
}: ConnectButtonsProps) {
  return (
    <>
      <Button tone="ghost" onClick={onBack}>
        {stage === "waiting"
          ? "Annuler"
          : stage === "done"
            ? "Associer encore"
            : "Retour"}
      </Button>
      {stage === "done" ? (
        <Button tone="primary" onClick={onDone}>
          Terminer
        </Button>
      ) : (
        <FeedbackButton
          tone="primary"
          feedback={stage === "waiting" ? "working" : "idle"}
          workingLabel="En attente…"
          leading={again ? undefined : <Icon icon={ExternalLink} />}
          onClick={onGo}
        >
          {again ? "Réessayer" : "Se connecter"}
        </FeedbackButton>
      )}
    </>
  );
}

export function SignInOutcomes() {
  const services = useServices();
  const [stage, setStage] = useState<Stage>("waiting");
  const calendar = services[0]!;
  return (
    <div style={{ ...column, alignItems: "center", width: 540 }}>
      <SegmentedControl
        label="Résultat de connexion"
        widths="own"
        options={[
          { value: "waiting", label: "En attente" },
          { value: "cancelled", label: "Annulé" },
          { value: "failed", label: "Échec" },
          { value: "done", label: "Associé" },
        ]}
        value={stage}
        onValueChange={setStage}
      />
      <Card size="large" style={{ width: "100%" }}>
        <strong style={{ fontSize: "var(--text-title)" }}>
          {\`Associer \${calendar.name}\`}
        </strong>
        <Access service={calendar} />
        <OutcomeNote
          service={calendar}
          stage={stage}
          account="maya@example.com"
        />
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "var(--space-4)",
          }}
        >
          <ConnectButtons
            stage={stage}
            again={stage !== "waiting"}
            onGo={() => setStage("waiting")}
            onBack={() => setStage("cancelled")}
            onDone={() => setStage("waiting")}
          />
        </div>
      </Card>
    </div>
  );
}`,"before-the-list":`import { CircleCheckBig, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { Icon } from "./ui/icon";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function BeforeTheList() {
  const [state, setState] = useState("loading");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("empty"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "empty", label: "Vide" },
          { value: "failed", label: "Échec" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 280 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "failed" ? (
            <ErrorBanner
              title="Impossible de charger les services associés"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  Réessayer
                </Button>
              }
            >
              Vos services continuent de fonctionner en arrière-plan.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={CircleCheckBig}
              title="Aucun service associé"
              description="Associez un service pour permettre à l’agent de consulter vos outils ou préparer votre travail."
              actions={
                <Button tone="primary" leading={<Icon icon={Plus} />}>
                  Associer un service
                </Button>
              }
              style={{ height: "100%" }}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};