"use client";

import {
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
import { ConfirmDialog } from "@/registry/mochi/ui/alert-dialog";
import { Badge } from "@/registry/mochi/ui/badge";
import { Button } from "@/registry/mochi/ui/button";
import { Card } from "@/registry/mochi/ui/card";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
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
} from "@/registry/mochi/ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/registry/mochi/ui/drawer";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { Notice } from "@/registry/mochi/ui/notice";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Icon } from "@/registry/mochi/ui/icon";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListText,
} from "@/registry/mochi/ui/list";
import { DescriptionList } from "@/registry/mochi/ui/metadata";
import { Page, PageBody, PageColumn } from "@/registry/mochi/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "@/registry/mochi/ui/page-header";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { SearchField } from "@/registry/mochi/ui/search-field";
import { Separator } from "@/registry/mochi/ui/separator";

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
      name: "Calendar",
      icon: CalendarDays,
      group: "talk",
      host: "calendar.example.com",
      reads: "Events, guests, and rooms",
      changes: "Create, move, and cancel events",
    },
    {
      id: "mail",
      name: "Mail",
      icon: Mail,
      group: "talk",
      host: "mail.example.com",
      reads: "Messages and attachments",
      changes: "Draft, send, and archive messages",
    },
    {
      id: "chat",
      name: "Team chat",
      icon: MessagesSquare,
      group: "talk",
      host: "chat.example.com",
      reads: "Channels you belong to",
      changes: "Post and edit messages",
    },
    {
      id: "drive",
      name: "Cloud drive",
      icon: FolderOpen,
      group: "documents",
      host: "drive.example.com",
      reads: "Files you have access to",
      changes: "Create and edit files",
    },
    {
      id: "wiki",
      name: "Wiki",
      icon: FileText,
      group: "documents",
      host: "wiki.example.com",
      reads: "Pages and comments",
      changes: "Create and edit pages",
    },
    {
      id: "contracts",
      name: "Legal department contract archive (all regions)",
      icon: Signature,
      group: "documents",
      host: "contracts.example.com",
      reads: "Signed contracts and deadlines",
      changes: "Nothing",
    },
    {
      id: "tickets",
      name: "Support tickets",
      icon: Ticket,
      group: "business",
      host: "tickets.example.com",
      reads: "Tickets and replies",
      changes: "Reply to and close tickets",
    },
    {
      id: "customers",
      name: "Customer records",
      icon: BadgeDollarSign,
      group: "business",
      host: "customers.example.com",
      reads: "Contacts and deals",
      changes: "Edit contacts and add notes",
    },
    {
      id: "invoices",
      name: "Invoices",
      icon: ReceiptText,
      group: "business",
      host: "invoices.example.com",
      reads: "Invoices and payments",
      changes: "Create draft invoices",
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
        ["Can see", service.reads],
        ["Can change", service.changes],
        ["Before changes", "Asks you first"],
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
        <Notice title={`Continue at ${service.host}`}>
          Sign in there and pick an account. You’ll return here automatically.
        </Notice>
      ) : stage === "cancelled" ? (
        <Notice title="Not connected">
          Sign-in was canceled. Nothing was shared.
        </Notice>
      ) : stage === "failed" ? (
        <Notice tone="danger" title={`${service.name} isn’t responding`}>
          Nothing was shared. Try again in a few minutes.
        </Notice>
      ) : stage === "done" ? (
        <Notice tone="success" title="Connected">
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
          ? "Cancel"
          : stage === "done"
            ? "Connect another"
            : "Back"}
      </Button>
      {stage === "done" ? (
        <Button tone="primary" onClick={onDone}>
          Done
        </Button>
      ) : (
        <FeedbackButton
          tone="primary"
          feedback={stage === "waiting" ? "working" : "idle"}
          workingLabel="Awaiting sign-in"
          leading={again ? undefined : <Icon icon={ExternalLink} />}
          onClick={onGo}
        >
          {again ? "Try again" : "Go to sign in"}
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
    `${name} ${reads} ${changes}`.toLowerCase().includes(needle),
  );
  const groups = [
    ["talk", "Mail and meetings"],
    ["documents", "Documents"],
    ["business", "Customers and sales"],
  ] as const;
  return (
    <>
      <SearchField
        placeholder="Search services"
        value={word}
        onValueChange={setWord}
      />
      <DialogScroll>
        {found.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title={`No services match “${word.trim()}”`}
            actions={
              <Button tone="secondary" onClick={() => setWord("")}>
                Show all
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
              ? "Connect a service"
              : `Connect ${picked.name}`}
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
          {account.signedOut ? "Sign-in expired Dec 21" : account.used}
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
          Sign in again
        </FeedbackButton>
      )}
      <Button size="compact" tone="ghost" onClick={onDisconnect}>
        Disconnect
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
            Add an account
          </Button>
        </DrawerFooter>
      </DrawerContent>
      <ConfirmDialog
        open={asked !== undefined}
        tone="danger"
        icon={Unplug}
        title={`Disconnect ${last.name}?`}
        body="“Monday briefing” and “Room booking” will stop running. Nothing in the service will be deleted."
        confirmLabel="Disconnect"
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
      used: "Used yesterday",
      signedOut: true,
    },
    {
      id: "calendar",
      service: "calendar",
      name: "maya@example.com",
      used: "Used just now",
    },
    {
      id: "drive",
      service: "drive",
      name: "maya@example.com",
      used: "Used today at 9:40 AM",
    },
    {
      id: "drive-private",
      service: "drive",
      name: "maya@example.net",
      used: "Used Dec 16",
    },
    {
      id: "contracts",
      service: "contracts",
      name: "legal-archive@example.com",
      used: "Used yesterday",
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
          <PageTitle icon={Plug} title="Connections" />
          <PageHeaderActions>
            <Button
              tone="primary"
              leading={<Icon icon={Plus} />}
              onClick={() => add(undefined)}
            >
              Connect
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
                    title="No connections yet"
                    description="Connect a service so the agent can check details or prepare work for you."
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
                                  <Badge tone="warning">Sign in again</Badge>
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
                ? { ...each, used: "Used just now", signedOut: false }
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
              id: `new-${nextId.current++}`,
              service: service.id,
              name: now.some((each) => each.service === service.id)
                ? "maya@example.net"
                : "maya@example.com",
              used: "Not used yet",
            },
          ])
        }
      />
    </div>
  );
}
