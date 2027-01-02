"use client";

import { ChevronDown, Mail, UserRoundMinus, UserRoundPlus } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/registry/mochi/ui/alert-dialog";
import { Avatar, type AvatarFace } from "@/registry/mochi/ui/avatar";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button } from "@/registry/mochi/ui/button";
import { Card, CardHeader, CardTitle } from "@/registry/mochi/ui/card";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "@/registry/mochi/ui/combobox";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/mochi/ui/dialog";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "@/registry/mochi/ui/field";
import { Icon } from "@/registry/mochi/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuRadioOptions,
  MenuSeparator,
  MenuTrigger,
} from "@/registry/mochi/ui/menu";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "@/registry/mochi/ui/page-header";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { Select } from "@/registry/mochi/ui/select";
import { ToastProvider, useToast } from "@/registry/mochi/ui/toast";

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
    { value: "member", label: "Member" },
    { value: "guest", label: "Guest" },
  ] as const satisfies readonly { value: Role; label: string }[];
}

interface MemberRowProps {
  readonly person: Person;
  readonly onRole: (role: Role) => void;
  readonly onRemove: () => void;
}

function MemberRow({ person, onRole, onRemove }: MemberRowProps) {
  const roles = useRoles();
  const label = `${person.name}’s role`;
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
          <Badge leading={null}>Owner</Badge>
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
                label="Role"
                value={person.role}
                options={roles}
                onValueChange={onRole}
              />
              <MenuSeparator />
              <MenuItem tone="danger" onClick={onRemove}>
                <Icon icon={UserRoundMinus} />
                Remove from team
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
            Send again
          </FeedbackButton>
          <Button tone="ghost" size="compact" onClick={onWithdraw}>
            Withdraw
          </Button>
        </span>
      </div>
    </li>
  );
}

const isAddress = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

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
      ? `${known.name} is already on the team.`
      : isTried && rest !== "" && !isAddress(rest)
        ? "Enter a valid email address"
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
          <DialogTitle>Invite people</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={problem !== undefined}>
            <FieldLabel>Email addresses</FieldLabel>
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
              <ComboboxChips placeholder="Separate several with commas">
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
            <FieldMessage error={free < 0 ? "Not enough seats left" : problem}>
              {`${Math.max(0, free)} of ${seats} seats left`}
            </FieldMessage>
          </Field>
          <Field>
            <FieldLabel>Role</FieldLabel>
            <Select
              label="Role"
              value={role}
              options={roles}
              onValueChange={setRole}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>Cancel</DialogClose>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={(all.length === 0 && rest === "") || free < 0}
            onClick={send}
          >
            Invite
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
          <AlertDialogTitle>{`Remove ${last?.name ?? ""}?`}</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>Tasks go to</FieldLabel>
            <Select
              label="Tasks go to"
              value={heir}
              options={[
                { value: "nobody", label: "Leave unassigned" },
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
            Cancel
          </AlertDialogClose>
          <Button tone="danger" onClick={onRemove}>
            Remove
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function usePeople(): readonly Person[] {
  return [
    {
      mail: "maya@example.com",
      name: "Maya Reed",
      face: "yuzu",
      role: "owner",
    },
    {
      mail: "owen@example.com",
      name: "Owen Clarke",
      face: "sakura",
      role: "admin",
    },
    {
      mail: "ines@example.com",
      name: "Ines Duarte",
      face: "matcha",
      role: "member",
    },
    {
      mail: "theo@example.com",
      name: "Theo Lang",
      face: "chocolate",
      role: "member",
    },
    {
      mail: "ruth@example.net",
      name: "Ruth Okoye",
      face: "strawberry",
      role: "guest",
    },
  ];
}

function TeamScreen() {
  const toast = useToast();
  const [people, setPeople] = useState(usePeople());
  const [invitations, setInvitations] = useState<readonly Invitation[]>([
    { mail: "sam@example.com", role: "member", sent: "Sent Dec 21" },
    {
      mail: "nora@example.org",
      role: "guest",
      sent: "Expired Dec 14",
      isOver: true,
    },
  ]);
  const [isInviting, setInviting] = useState(false);
  const [asked, setAsked] = useState<Person>();
  const remove = (person: Person) => {
    setAsked(undefined);
    setPeople((now) => now.filter(({ mail }) => mail !== person.mail));
    const id = toast.add({
      title: `${person.name} was removed`,
      actionProps: {
        children: "Undo",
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
        <PageTitle title="Team" />
        <PageHeaderActions>
          <Button
            tone="primary"
            leading={<Icon icon={UserRoundPlus} />}
            onClick={() => setInviting(true)}
          >
            Invite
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
                  Members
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
                    Invited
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
                                  sent: "Sent just now",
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
            ...mails.map((mail) => ({ mail, role, sent: "Sent today" })),
            ...now.filter(({ mail }) => !mails.includes(mail)),
          ]);
          toast.add({
            type: "success",
            title:
              mails.length === 1
                ? "Invitation sent"
                : `${mails.length} invitations sent`,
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
    <div style={{ width: "100%", height: "100dvh" }}>
      <ToastProvider>
        <TeamScreen />
      </ToastProvider>
    </div>
  );
}
