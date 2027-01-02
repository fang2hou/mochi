var e={texts:{exampleTeam:`Membres et invitations`,exampleStates:`Chargement, seul, noms longs, échec`,title:`Équipe`,inviteShort:`Inviter`,members:`Membres`,pending:`En attente`,owner:`Propriétaire`,admin:`Admin`,member:`Membre`,guest:`Invité`,role:`Rôle`,roleOf:e=>`Rôle de ${e}`,p1:`Camille Moreau`,p2:`Julien Lefèvre`,p3:`Inès Chevalier`,p4:`Théo Marchand`,p5:`Awa Diallo`,longName:`Marie-Charlotte de La Rochefoucauld-Montbel`,removeMember:`Retirer de l’équipe`,sendAgain:`Renvoyer`,sentAgain:`Envoyée à l’instant`,withdraw:`Révoquer`,sent1:`Envoyée aujourd’hui`,sent2:`Envoyée le 21\xA0déc.`,expired:`Expirée le 14\xA0déc.`,inviteTitle:`Inviter des personnes`,addresses:`Adresses e-mail`,addressesHint:`Séparez plusieurs adresses par des virgules`,notAddress:e=>`« ${e} » n’est pas une adresse e-mail.`,alreadyHere:e=>`${e} fait déjà partie de l’équipe.`,cancel:`Annuler`,invited:e=>e===1?`Invitation envoyée`:`${e} invitations envoyées`,places:(e,t)=>`${e} sur ${t} places disponibles`,placesFull:`Il n’y a pas assez de places disponibles.`,removeTitle:e=>`Retirer ${e} ?`,handOver:`Transférer les tâches à`,nobody:`Laisser sans responsable`,remove:`Retirer`,removed:e=>`${e} ne fait plus partie de l’équipe`,undo:`Annuler`,state:`État`,stateLoading:`Chargement`,stateAlone:`Seul`,stateLong:`Noms`,stateFailed:`Échec`,alone:`Il n’y a que vous pour l’instant`,aloneText:`Invitez les personnes avec qui vous travaillez.`,notLoaded:`Impossible de charger l’équipe`,notLoadedText:`Personne n’a perdu son accès.`,tryAgain:`Réessayer`,m1:`camille@example.com`,m2:`julien@example.com`,m3:`ines@example.com`,m4:`theo@example.com`,m5:`awa@example.net`,m6:`hugo@example.com`,m7:`lea@example.org`,longMail:`marie-charlotte.de-la-rochefoucauld-montbel@example.com`},code:{"members-and-invitations":`import { ChevronDown, Mail, UserRoundMinus, UserRoundPlus } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuRadioOptions,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { Select } from "./ui/select";
import { ToastProvider, useToast } from "./ui/toast";

type Role = "owner" | "admin" | "member" | "guest";

interface Person {
  readonly mail: string;
  readonly name: string;
  readonly face?: AvatarFace;
  readonly role: Role;
}

interface Invitation {
  readonly mail: string;
  readonly role: Role;
  readonly sent: string;
  readonly isOver?: boolean;
}

const seats = 10;

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const list = {
  ...column,
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

const row = {
  display: "flex",
  alignItems: "center",
  gap: "var(--space-6)",
  minHeight: 40,
} as const;

const besideSign = {
  display: "flex",
  flex: 1,
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-3) var(--space-6)",
  minWidth: 0,
} as const;

const quiet = {
  display: "block",
  color: "var(--color-text-2)",
  fontSize: "var(--text-label)",
  lineHeight: "var(--leading-label)",
  overflowWrap: "anywhere",
} as const;

function useRoles() {
  return [
    { value: "admin", label: "Admin" },
    { value: "member", label: "Membre" },
    { value: "guest", label: "Invité" },
  ] as const satisfies readonly { value: Role; label: string }[];
}

interface MemberRowProps {
  readonly person: Person;
  readonly onRole: (role: Role) => void;
  readonly onRemove: () => void;
}

function MemberRow({ person, onRole, onRemove }: MemberRowProps) {
  const roles = useRoles();
  const label = \`R\\xF4le de \${person.name}\`;
  return (
    <li style={row}>
      <Avatar
        name={person.name}
        identity={person.mail}
        face={person.face}
        aria-hidden
      />
      <div style={besideSign}>
        <span className="ui-ink-box" style={{ flex: "1 1 auto" }}>
          <strong style={{ display: "block", overflowWrap: "anywhere" }}>
            {person.name}
          </strong>
          <span style={quiet}>{person.mail}</span>
        </span>
        {person.role === "owner" ? (
          <Badge leading={null}>Propriétaire</Badge>
        ) : (
          <Menu>
            <MenuTrigger
              render={
                <Button
                  tone="ghost"
                  size="small"
                  aria-label={label}
                  trailing={<Icon icon={ChevronDown} />}
                  style={{ flex: "none", minWidth: 116 }}
                />
              }
            >
              {roles.find(({ value }) => value === person.role)?.label}
            </MenuTrigger>
            <MenuContent label={label} align="end">
              <MenuRadioOptions
                label="Rôle"
                value={person.role}
                options={roles}
                onValueChange={onRole}
              />
              <MenuSeparator />
              <MenuItem tone="danger" onClick={onRemove}>
                <Icon icon={UserRoundMinus} />
                Retirer de l’équipe
              </MenuItem>
            </MenuContent>
          </Menu>
        )}
      </div>
    </li>
  );
}

interface InvitationRowProps {
  readonly invitation: Invitation;
  readonly onSendAgain: () => void;
  readonly onWithdraw: () => void;
}

function InvitationRow({
  invitation,
  onSendAgain,
  onWithdraw,
}: InvitationRowProps) {
  const { state, run } = useFeedback();
  return (
    <li style={row}>
      <Icon icon={Mail} sign />
      <div style={besideSign}>
        <span className="ui-ink-box" style={{ flex: "1 1 150px" }}>
          <strong style={{ display: "block", overflowWrap: "anywhere" }}>
            {invitation.mail}
          </strong>
          <span
            style={{
              ...quiet,
              ...(invitation.isOver && { color: "var(--color-danger)" }),
            }}
          >
            {invitation.sent}
          </span>
        </span>
        <span style={{ display: "flex", gap: "var(--group-gap)" }}>
          <FeedbackButton
            tone="secondary"
            size="compact"
            feedback={state}
            onClick={() =>
              void run(async () => {
                await answer(900);
                onSendAgain();
              })
            }
          >
            Renvoyer
          </FeedbackButton>
          <Button tone="ghost" size="compact" onClick={onWithdraw}>
            Révoquer
          </Button>
        </span>
      </div>
    </li>
  );
}

const isAddress = (text: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(text);

interface InviteDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly people: readonly Person[];
  readonly taken: number;
  readonly onInvite: (mails: readonly string[], role: Role) => void;
}

function InviteDialog({
  open,
  onOpenChange,
  people,
  taken,
  onInvite,
}: InviteDialogProps) {
  const roles = useRoles();
  const [mails, setMails] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  const [isTried, setTried] = useState(false);
  const [role, setRole] = useState<Role>("member");
  const { state, run } = useFeedback();
  const rest = typed.trim();
  const known = people.find(({ mail }) => mails.includes(mail));
  // An address one has typed and not confirmed counts as well.
  const all =
    isAddress(rest) && !mails.includes(rest) ? [...mails, rest] : mails;
  const free = seats - taken - all.length;
  const problem =
    known !== undefined
      ? \`\${known.name} fait d\\xE9j\\xE0 partie de l’\\xE9quipe.\`
      : isTried && rest !== "" && !isAddress(rest)
        ? \`\\xAB \${rest} \\xBB n’est pas une adresse e-mail.\`
        : undefined;
  const send = () => {
    setTried(true);
    if (all.length === 0 || known !== undefined) return;
    if (rest !== "" && !isAddress(rest)) return;
    void run(async () => {
      await answer(1100);
      onInvite(all, role);
      onOpenChange(false);
      return false;
    });
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) return;
        setMails([]);
        setTyped("");
        setTried(false);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Inviter des personnes</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={problem !== undefined}>
            <FieldLabel>Adresses e-mail</FieldLabel>
            <Combobox
              multiple
              items={[] as string[]}
              value={mails}
              onValueChange={(next: string[]) => {
                setMails(next);
                setTried(false);
              }}
              inputValue={typed}
              onInputValueChange={(next) => {
                setTyped(next);
                setTried(false);
              }}
              create={(text) => (isAddress(text) ? text : undefined)}
            >
              <ComboboxChips placeholder="Séparez plusieurs adresses par des virgules">
                {(chosen: readonly string[]) =>
                  chosen.map((mail) => (
                    <ComboboxChip key={mail}>{mail}</ComboboxChip>
                  ))
                }
              </ComboboxChips>
              <ComboboxContent empty="">
                {(mail: string) => (
                  <ComboboxItem key={mail} value={mail}>
                    {mail}
                  </ComboboxItem>
                )}
              </ComboboxContent>
            </Combobox>
            <FieldMessage
              error={
                free < 0 ? "Il n’y a pas assez de places disponibles." : problem
              }
            >
              {\`\${Math.max(0, free)} sur \${seats} places disponibles\`}
            </FieldMessage>
          </Field>
          <Field>
            <FieldLabel>Rôle</FieldLabel>
            <Select
              label="Rôle"
              value={role}
              options={roles}
              onValueChange={setRole}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>Annuler</DialogClose>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={(all.length === 0 && rest === "") || free < 0}
            onClick={send}
          >
            Inviter
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

interface RemoveDialogProps {
  readonly person: Person | undefined;
  readonly others: readonly Person[];
  readonly onCancel: () => void;
  readonly onRemove: () => void;
}

function RemoveDialog({
  person,
  others,
  onCancel,
  onRemove,
}: RemoveDialogProps) {
  const [heir, setHeir] = useState("nobody");
  // Who was asked about stays in the dialog while it closes.
  const [last, setLast] = useState(person);
  if (person !== undefined && person !== last) {
    setLast(person);
    setHeir("nobody");
  }
  return (
    <AlertDialog
      open={person !== undefined}
      onOpenChange={(open) => {
        if (!open) onCancel();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{\`Retirer \${last?.name ?? ""} ?\`}</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>Transférer les tâches à</FieldLabel>
            <Select
              label="Transférer les tâches à"
              value={heir}
              options={[
                { value: "nobody", label: "Laisser sans responsable" },
                ...others.map(({ mail, name }) => ({
                  value: mail,
                  label: name,
                })),
              ]}
              onValueChange={setHeir}
            />
          </Field>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            Annuler
          </AlertDialogClose>
          <Button tone="danger" onClick={onRemove}>
            Retirer
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function usePeople(): readonly Person[] {
  return [
    {
      mail: "camille@example.com",
      name: "Camille Moreau",
      face: "yuzu",
      role: "owner",
    },
    {
      mail: "julien@example.com",
      name: "Julien Lefèvre",
      face: "sakura",
      role: "admin",
    },
    {
      mail: "ines@example.com",
      name: "Inès Chevalier",
      face: "matcha",
      role: "member",
    },
    {
      mail: "theo@example.com",
      name: "Théo Marchand",
      face: "chocolate",
      role: "member",
    },
    {
      mail: "awa@example.net",
      name: "Awa Diallo",
      face: "strawberry",
      role: "guest",
    },
  ];
}

function TeamScreen() {
  const toast = useToast();
  const [people, setPeople] = useState(usePeople());
  const [invitations, setInvitations] = useState<readonly Invitation[]>([
    { mail: "hugo@example.com", role: "member", sent: "Envoyée le 21\xA0déc." },
    {
      mail: "lea@example.org",
      role: "guest",
      sent: "Expirée le 14\xA0déc.",
      isOver: true,
    },
  ]);
  const [isInviting, setInviting] = useState(false);
  const [asked, setAsked] = useState<Person>();
  const remove = (person: Person) => {
    setAsked(undefined);
    setPeople((now) => now.filter(({ mail }) => mail !== person.mail));
    const id = toast.add({
      title: \`\${person.name} ne fait plus partie de l’\\xE9quipe\`,
      actionProps: {
        children: "Annuler",
        onClick: () => {
          setPeople(people);
          toast.close(id);
        },
      },
    });
  };
  return (
    <Page>
      <PageHeader>
        <PageTitle title="Équipe" />
        <PageHeaderActions>
          <Button
            tone="primary"
            leading={<Icon icon={UserRoundPlus} />}
            onClick={() => setInviting(true)}
          >
            Inviter
          </Button>
        </PageHeaderActions>
      </PageHeader>
      <PageBody columns="minmax(0, 640px)" style={{ justifyContent: "center" }}>
        <ScrollArea>
          <PageColumn>
            <Card>
              <CardHeader>
                <CardTitle
                  trailing={<Badge leading={null}>{people.length}</Badge>}
                >
                  Membres
                </CardTitle>
              </CardHeader>
              <ul style={list}>
                {people.map((person) => (
                  <MemberRow
                    key={person.mail}
                    person={person}
                    onRole={(role) =>
                      setPeople((now) =>
                        now.map((each) =>
                          each.mail === person.mail ? { ...each, role } : each,
                        ),
                      )
                    }
                    onRemove={() => setAsked(person)}
                  />
                ))}
              </ul>
            </Card>
            {invitations.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle
                    trailing={
                      <Badge leading={null}>{invitations.length}</Badge>
                    }
                  >
                    En attente
                  </CardTitle>
                </CardHeader>
                <ul style={list}>
                  {invitations.map((invitation) => (
                    <InvitationRow
                      key={invitation.mail}
                      invitation={invitation}
                      onSendAgain={() =>
                        setInvitations((now) =>
                          now.map((each) =>
                            each.mail === invitation.mail
                              ? {
                                  ...each,
                                  sent: "Envoyée à l’instant",
                                  isOver: false,
                                }
                              : each,
                          ),
                        )
                      }
                      onWithdraw={() =>
                        setInvitations((now) =>
                          now.filter(({ mail }) => mail !== invitation.mail),
                        )
                      }
                    />
                  ))}
                </ul>
              </Card>
            )}
          </PageColumn>
        </ScrollArea>
      </PageBody>
      <InviteDialog
        open={isInviting}
        onOpenChange={setInviting}
        people={people}
        taken={people.length + invitations.length}
        onInvite={(mails, role) => {
          setInvitations((now) => [
            ...mails.map((mail) => ({
              mail,
              role,
              sent: "Envoyée aujourd’hui",
            })),
            ...now.filter(({ mail }) => !mails.includes(mail)),
          ]);
          toast.add({
            type: "success",
            title:
              mails.length === 1
                ? "Invitation envoy\\xE9e"
                : \`\${mails.length} invitations envoy\\xE9es\`,
          });
        }}
      />
      <RemoveDialog
        person={asked}
        others={people.filter(({ mail }) => mail !== asked?.mail)}
        onCancel={() => setAsked(undefined)}
        onRemove={() => {
          if (asked !== undefined) remove(asked);
        }}
      />
    </Page>
  );
}

export function MembersAndInvitations() {
  return (
    <div style={{ width: "100%", height: 760 }}>
      <ToastProvider>
        <TeamScreen />
      </ToastProvider>
    </div>
  );
}`,"team-states":`import {
  ChevronDown,
  UserRoundMinus,
  UserRoundPlus,
  UsersRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";
import { ContentTransition } from "./ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuRadioOptions,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

type Role = "owner" | "admin" | "member" | "guest";

interface Person {
  readonly mail: string;
  readonly name: string;
  readonly face?: AvatarFace;
  readonly role: Role;
}

const seats = 10;

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const list = {
  ...column,
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

const row = {
  display: "flex",
  alignItems: "center",
  gap: "var(--space-6)",
  minHeight: 40,
} as const;

const besideSign = {
  display: "flex",
  flex: 1,
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-3) var(--space-6)",
  minWidth: 0,
} as const;

const quiet = {
  display: "block",
  color: "var(--color-text-2)",
  fontSize: "var(--text-label)",
  lineHeight: "var(--leading-label)",
  overflowWrap: "anywhere",
} as const;

function useRoles() {
  return [
    { value: "admin", label: "Admin" },
    { value: "member", label: "Membre" },
    { value: "guest", label: "Invité" },
  ] as const satisfies readonly { value: Role; label: string }[];
}

interface MemberRowProps {
  readonly person: Person;
  readonly onRole: (role: Role) => void;
  readonly onRemove: () => void;
}

function MemberRow({ person, onRole, onRemove }: MemberRowProps) {
  const roles = useRoles();
  const label = \`R\\xF4le de \${person.name}\`;
  return (
    <li style={row}>
      <Avatar
        name={person.name}
        identity={person.mail}
        face={person.face}
        aria-hidden
      />
      <div style={besideSign}>
        <span className="ui-ink-box" style={{ flex: "1 1 auto" }}>
          <strong style={{ display: "block", overflowWrap: "anywhere" }}>
            {person.name}
          </strong>
          <span style={quiet}>{person.mail}</span>
        </span>
        {person.role === "owner" ? (
          <Badge leading={null}>Propriétaire</Badge>
        ) : (
          <Menu>
            <MenuTrigger
              render={
                <Button
                  tone="ghost"
                  size="small"
                  aria-label={label}
                  trailing={<Icon icon={ChevronDown} />}
                  style={{ flex: "none", minWidth: 116 }}
                />
              }
            >
              {roles.find(({ value }) => value === person.role)?.label}
            </MenuTrigger>
            <MenuContent label={label} align="end">
              <MenuRadioOptions
                label="Rôle"
                value={person.role}
                options={roles}
                onValueChange={onRole}
              />
              <MenuSeparator />
              <MenuItem tone="danger" onClick={onRemove}>
                <Icon icon={UserRoundMinus} />
                Retirer de l’équipe
              </MenuItem>
            </MenuContent>
          </Menu>
        )}
      </div>
    </li>
  );
}

const isAddress = (text: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(text);

interface InviteDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly people: readonly Person[];
  readonly taken: number;
  readonly onInvite: (mails: readonly string[], role: Role) => void;
}

function InviteDialog({
  open,
  onOpenChange,
  people,
  taken,
  onInvite,
}: InviteDialogProps) {
  const roles = useRoles();
  const [mails, setMails] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  const [isTried, setTried] = useState(false);
  const [role, setRole] = useState<Role>("member");
  const { state, run } = useFeedback();
  const rest = typed.trim();
  const known = people.find(({ mail }) => mails.includes(mail));
  // An address one has typed and not confirmed counts as well.
  const all =
    isAddress(rest) && !mails.includes(rest) ? [...mails, rest] : mails;
  const free = seats - taken - all.length;
  const problem =
    known !== undefined
      ? \`\${known.name} fait d\\xE9j\\xE0 partie de l’\\xE9quipe.\`
      : isTried && rest !== "" && !isAddress(rest)
        ? \`\\xAB \${rest} \\xBB n’est pas une adresse e-mail.\`
        : undefined;
  const send = () => {
    setTried(true);
    if (all.length === 0 || known !== undefined) return;
    if (rest !== "" && !isAddress(rest)) return;
    void run(async () => {
      await answer(1100);
      onInvite(all, role);
      onOpenChange(false);
      return false;
    });
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) return;
        setMails([]);
        setTyped("");
        setTried(false);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Inviter des personnes</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={problem !== undefined}>
            <FieldLabel>Adresses e-mail</FieldLabel>
            <Combobox
              multiple
              items={[] as string[]}
              value={mails}
              onValueChange={(next: string[]) => {
                setMails(next);
                setTried(false);
              }}
              inputValue={typed}
              onInputValueChange={(next) => {
                setTyped(next);
                setTried(false);
              }}
              create={(text) => (isAddress(text) ? text : undefined)}
            >
              <ComboboxChips placeholder="Séparez plusieurs adresses par des virgules">
                {(chosen: readonly string[]) =>
                  chosen.map((mail) => (
                    <ComboboxChip key={mail}>{mail}</ComboboxChip>
                  ))
                }
              </ComboboxChips>
              <ComboboxContent empty="">
                {(mail: string) => (
                  <ComboboxItem key={mail} value={mail}>
                    {mail}
                  </ComboboxItem>
                )}
              </ComboboxContent>
            </Combobox>
            <FieldMessage
              error={
                free < 0 ? "Il n’y a pas assez de places disponibles." : problem
              }
            >
              {\`\${Math.max(0, free)} sur \${seats} places disponibles\`}
            </FieldMessage>
          </Field>
          <Field>
            <FieldLabel>Rôle</FieldLabel>
            <Select
              label="Rôle"
              value={role}
              options={roles}
              onValueChange={setRole}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>Annuler</DialogClose>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={(all.length === 0 && rest === "") || free < 0}
            onClick={send}
          >
            Inviter
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function usePeople(): readonly Person[] {
  return [
    {
      mail: "camille@example.com",
      name: "Camille Moreau",
      face: "yuzu",
      role: "owner",
    },
    {
      mail: "julien@example.com",
      name: "Julien Lefèvre",
      face: "sakura",
      role: "admin",
    },
    {
      mail: "ines@example.com",
      name: "Inès Chevalier",
      face: "matcha",
      role: "member",
    },
    {
      mail: "theo@example.com",
      name: "Théo Marchand",
      face: "chocolate",
      role: "member",
    },
    {
      mail: "awa@example.net",
      name: "Awa Diallo",
      face: "strawberry",
      role: "guest",
    },
  ];
}

export function TeamStates() {
  const everyone = usePeople();
  const [state, setState] = useState("alone");
  const [people, setPeople] = useState<readonly Person[]>([
    everyone[0]!,
    {
      mail: "marie-charlotte.de-la-rochefoucauld-montbel@example.com",
      name: "Marie-Charlotte de La Rochefoucauld-Montbel",
      role: "admin",
    },
    everyone[2]!,
  ]);
  const [isInviting, setInviting] = useState(false);
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("long"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        widths="own"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "alone", label: "Seul" },
          { value: "long", label: "Noms" },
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
              title="Impossible de charger l’équipe"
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
              Personne n’a perdu son accès.
            </ErrorBanner>
          ) : state === "alone" ? (
            <EmptyState
              icon={UsersRound}
              title="Il n’y a que vous pour l’instant"
              description="Invitez les personnes avec qui vous travaillez."
              actions={
                <Button
                  tone="primary"
                  leading={<Icon icon={UserRoundPlus} />}
                  onClick={() => setInviting(true)}
                >
                  Inviter des personnes
                </Button>
              }
              style={{ height: "100%" }}
            />
          ) : (
            <ul style={list}>
              {people.map((person) => (
                <MemberRow
                  key={person.mail}
                  person={person}
                  onRole={(role) =>
                    setPeople((now) =>
                      now.map((each) =>
                        each.mail === person.mail ? { ...each, role } : each,
                      ),
                    )
                  }
                  onRemove={() =>
                    setPeople((now) =>
                      now.filter(({ mail }) => mail !== person.mail),
                    )
                  }
                />
              ))}
            </ul>
          )}
        </ContentTransition>
      </Card>
      <InviteDialog
        open={isInviting}
        onOpenChange={setInviting}
        people={people}
        taken={1}
        onInvite={() => setState("long")}
      />
    </div>
  );
}`}};export{e as default};