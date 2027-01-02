var e={texts:{justNow:`À l’instant`,exampleRequest:`Répondre à une demande`,exampleStates:`Chargement, non envoyé, résolu`,subject:`Facture à l’ancienne adresse`,status:`Statut`,waitingUs:`À répondre`,waitingCustomer:`Attente client`,solved:`Résolu`,assignee:`Assigné à`,nobody:`Non assigné`,elena:`Élise Marchand`,ben:`Thomas Lefèvre`,mia:`Chloé Garnier`,ask:`Bonjour, notre facture de décembre indique encore notre ancienne adresse. Nous avons déménagé en novembre et notre comptable a besoin d’une facture rectificative d’ici vendredi.`,askFile:`Facture 2026-118.pdf`,took:`a pris en charge cette demande`,note:`Chloé, l’adresse a été mise à jour le 3 décembre, deux jours après l’envoi de la facture. Peux-tu émettre une facture rectificative ?`,note2:`C’est fait. Le montant reste identique, seule l’adresse change.`,noteFile:`Facture 2026-118 rectificative.pdf`,teamOnly:`Interne`,replyMode:`Répondre`,noteMode:`Note interne`,kind:`Type de message`,replyHint:e=>`Répondre à ${e}`,noteHint:`Visible uniquement par votre équipe`,send:`Envoyer`,addNote:`Ajouter la note`,attach:`Joindre un fichier`,saved:`Réponses enregistrées`,saved1:`Facture rectificative`,saved1Text:`Merci de nous avoir prévenus. Vous trouverez ci-joint la facture rectificative avec votre nouvelle adresse. Le montant reste inchangé.`,saved2:`Prise en charge`,saved2Text:`Merci pour votre message. Nous vérifions cela et revenons vers vous aujourd’hui.`,saved3:`Autre chose ?`,saved3Text:`Cela règle-t-il votre problème ? S’il manque quoi que ce soit, répondez simplement à ce message.`,setStatus:e=>`a passé le statut à « ${e} »`,gaveTo:e=>`a assigné cette demande à ${e}`,tookOff:`a retiré l’assignation`,customer:`Client`,company:`Entreprise`,companyValue:`Atelier Marchand & Rocher`,plan:`Abonnement`,planValue:`Équipe, 12 personnes`,since:`Client depuis`,sinceValue:`Mars 2023`,mail:`E-mail`,mailValue:`elise@example.com`,earlier:`Demandes précédentes`,earlier1:`Ajouter un 2e admin`,earlier1Text:`Résolu le 8 octobre. Thomas a modifié le rôle dans les paramètres d’équipe.`,earlier2:`Export pour 2025`,earlier2Text:`Résolu le 14 janvier. Chloé a envoyé toutes les factures en un seul fichier.`,state:`État`,stateLoading:`Chargement`,stateFailed:`Non envoyé`,stateSolved:`Résolu`,reply:`Vous trouverez ci-joint la facture rectificative avec votre nouvelle adresse. Le montant reste inchangé.`,notSent:`Votre réponse n’a pas été envoyée`,notSentText:`Elle reste enregistrée ici jusqu’au retour de la connexion.`,tryAgain:`Réessayer`,solvedBy:`a marqué cette demande comme résolue`,thanks:`Parfait, merci beaucoup pour votre réactivité.`,reopen:`Rouvrir`,sentNow:`Envoyé`},code:{request:`import {
  CircleCheckBig,
  CircleDot,
  Clock,
  Lock,
  MessageSquareText,
  Paperclip,
  UserRoundCheck,
} from "lucide-react";
import { useRef, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Attachment, AttachmentList } from "./ui/attachment";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { DescriptionList } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { Surface } from "./ui/surface";
import { Textarea } from "./ui/textarea";
import { Timeline, TimelineItem } from "./ui/timeline";
import { useFollowEnd } from "./ui/use-follow-end";
import { useNarrow } from "./ui/use-narrow";

type Status = "waitingUs" | "waitingCustomer" | "solved";

type Owner = "ben" | "mia" | "nobody";

interface Entry {
  readonly id: string;
  readonly kind: "said" | "note" | "status" | "owner";
  readonly by: string;
  readonly face: AvatarFace;
  // Without it, it has just been written.
  readonly at?: number;
  readonly text: string;
  readonly files?: readonly string[];
}

function EntryItem({ entry }: { readonly entry: Entry }) {
  const { kind, by, face, at = "À l’instant", text, files = [] } = entry;
  if (kind === "status" || kind === "owner")
    return (
      <TimelineItem
        icon={kind === "status" ? CircleDot : UserRoundCheck}
        by={by}
        title={text}
        at={at}
      />
    );
  const attached = files.length > 0 && (
    <AttachmentList style={{ marginTop: "var(--space-5)" }}>
      {files.map((name) => (
        <Attachment key={name} name={name} size="compact" />
      ))}
    </AttachmentList>
  );
  return kind === "said" ? (
    <TimelineItem by={by} face={face} at={at}>
      {text}
      {attached}
    </TimelineItem>
  ) : (
    <TimelineItem
      by={by}
      face={face}
      at={at}
      trailing={<Badge leading={<Icon icon={Lock} size={12} />}>Interne</Badge>}
    >
      <Surface
        tone="sunken"
        style={{ padding: "var(--space-5) var(--space-6)" }}
      >
        {text}
        {attached}
      </Surface>
    </TimelineItem>
  );
}

interface WriteProps {
  readonly onSend: (
    kind: "said" | "note",
    text: string,
    files: readonly string[],
  ) => void;
}

function Write({ onSend }: WriteProps) {
  const [kind, setKind] = useState<"said" | "note">("said");
  const [text, setText] = useState("");
  const [files, setFiles] = useState<readonly string[]>([]);
  const [isSending, setIsSending] = useState(false);
  const chooser = useRef<HTMLInputElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const isEmpty = text.trim() === "";
  const send = async () => {
    if (isEmpty || isSending) return;
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 700);
    });
    setIsSending(false);
    onSend(kind, text.trim(), files);
    setText("");
    setFiles([]);
    setKind("said");
  };
  const savedReplies = [
    [
      "Facture rectificative",
      "Merci de nous avoir prévenus. Vous trouverez ci-joint la facture rectificative avec votre nouvelle adresse. Le montant reste inchangé.",
    ],
    [
      "Prise en charge",
      "Merci pour votre message. Nous vérifions cela et revenons vers vous aujourd’hui.",
    ],
    [
      "Autre chose ?",
      "Cela règle-t-il votre problème ? S’il manque quoi que ce soit, répondez simplement à ce message.",
    ],
  ] as const;
  const hint =
    kind === "said"
      ? \`R\\xE9pondre \\xE0 \${"Élise Marchand"}\`
      : "Visible uniquement par votre équipe";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-4)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-4)",
        }}
      >
        <SegmentedControl
          label="Type de message"
          size="compact"
          widths="own"
          options={[
            { value: "said", label: "Répondre" },
            { value: "note", label: "Note interne", icon: Lock },
          ]}
          value={kind}
          onValueChange={setKind}
        />
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="ghost"
                size="small"
                leading={<Icon icon={MessageSquareText} />}
              />
            }
          >
            Réponses enregistrées
          </MenuTrigger>
          <MenuContent>
            {savedReplies.map(([name, reply]) => (
              <MenuItem
                key={name}
                onClick={() => {
                  setKind("said");
                  setText(reply);
                }}
              >
                {name}
              </MenuItem>
            ))}
          </MenuContent>
        </Menu>
      </div>
      <Textarea
        ref={field}
        aria-label={hint}
        placeholder={hint}
        minRows={2}
        maxRows={6}
        value={text}
        onValueChange={setText}
        onSubmit={() => void send()}
        header={
          <AttachmentList>
            {files.map((name) => (
              <Attachment
                key={name}
                name={name}
                size="compact"
                onRemove={() =>
                  setFiles((now) => now.filter((each) => each !== name))
                }
              />
            ))}
          </AttachmentList>
        }
        footer={
          <>
            <input
              ref={chooser}
              type="file"
              multiple
              hidden
              onChange={({ currentTarget }) => {
                const names = [...(currentTarget.files ?? [])].map(
                  ({ name }) => name,
                );
                setFiles((now) => [...new Set([...now, ...names])]);
                currentTarget.value = "";
              }}
            />
            <IconButton
              label="Joindre un fichier"
              tone="plain"
              size="small"
              onClick={() => chooser.current?.click()}
            >
              <Icon icon={Paperclip} />
            </IconButton>
            <FeedbackButton
              tone="primary"
              size="small"
              disabled={isEmpty}
              feedback={isSending ? "working" : "idle"}
              onClick={() => void send()}
              style={{ marginInlineStart: "auto" }}
            >
              {kind === "said" ? "Envoyer" : "Ajouter la note"}
            </FeedbackButton>
          </>
        }
      />
    </div>
  );
}

function About() {
  return (
    <PageColumn>
      <Card>
        <CardHeader>
          <CardTitle>Client</CardTitle>
        </CardHeader>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-5)",
          }}
        >
          <Avatar name="Élise Marchand" face="yuzu" size="small" aria-hidden />
          <strong>Élise Marchand</strong>
        </div>
        <DescriptionList
          layout="stacked"
          items={[
            ["Entreprise", "Atelier Marchand & Rocher"],
            ["Abonnement", "Équipe, 12 personnes"],
            ["Client depuis", "Mars 2023"],
            ["E-mail", "elise@example.com"],
          ]}
        />
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Demandes précédentes</CardTitle>
        </CardHeader>
        <Accordion variant="lines">
          <AccordionItem value="admin">
            <AccordionTrigger>Ajouter un 2e admin</AccordionTrigger>
            <AccordionPanel>
              Résolu le 8 octobre. Thomas a modifié le rôle dans les paramètres
              d’équipe.
            </AccordionPanel>
          </AccordionItem>
          <AccordionItem value="export">
            <AccordionTrigger>Export pour 2025</AccordionTrigger>
            <AccordionPanel>
              Résolu le 14 janvier. Chloé a envoyé toutes les factures en un
              seul fichier.
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </Card>
    </PageColumn>
  );
}

export function Request() {
  const [status, setStatus] = useState<Status>("waitingUs");
  const [owner, setOwner] = useState<Owner>("ben");
  const isPhone = useNarrow(700);
  const nextId = useRef(1);
  const view = useFollowEnd();
  const [entries, setEntries] = useState<readonly Entry[]>([
    {
      id: "ask",
      kind: "said",
      by: "Élise Marchand",
      face: "yuzu",
      at: new Date(2026, 11, 17, 8, 52).getTime(),
      text: "Bonjour, notre facture de décembre indique encore notre ancienne adresse. Nous avons déménagé en novembre et notre comptable a besoin d’une facture rectificative d’ici vendredi.",
      files: ["Facture 2026-118.pdf"],
    },
    {
      id: "took",
      kind: "owner",
      by: "Thomas Lefèvre",
      face: "mugwort",
      at: new Date(2026, 11, 17, 9, 4).getTime(),
      text: "a pris en charge cette demande",
    },
    {
      id: "note",
      kind: "note",
      by: "Thomas Lefèvre",
      face: "mugwort",
      at: new Date(2026, 11, 17, 9, 6).getTime(),
      text: "Chloé, l’adresse a été mise à jour le 3 décembre, deux jours après l’envoi de la facture. Peux-tu émettre une facture rectificative ?",
    },
    {
      id: "note2",
      kind: "note",
      by: "Chloé Garnier",
      face: "strawberry",
      at: new Date(2026, 11, 17, 9, 31).getTime(),
      text: "C’est fait. Le montant reste identique, seule l’adresse change.",
      files: ["Facture 2026-118 rectificative.pdf"],
    },
  ]);

  const add = (...added: readonly Omit<Entry, "id" | "by" | "face" | "at">[]) =>
    setEntries((now) => [
      ...now,
      ...added.map((entry) => ({
        ...entry,
        id: \`new-\${nextId.current++}\`,
        by: "Thomas Lefèvre",
        face: "mugwort" as const,
      })),
    ]);
  const statuses = {
    waitingUs: "À répondre",
    waitingCustomer: "Attente client",
    solved: "Résolu",
  };
  const statusEntry = (next: Status) => ({
    kind: "status" as const,
    text: \`a pass\\xE9 le statut \\xE0 \\xAB \${statuses[next]} \\xBB\`,
  });
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle title="Facture à l’ancienne adresse" />
          <PageHeaderActions style={isPhone ? { flex: "1 1 100%" } : undefined}>
            <Select
              label="Statut"
              value={status}
              options={[
                {
                  value: "waitingUs",
                  icon: CircleDot,
                  label: "À répondre",
                },
                {
                  value: "waitingCustomer",
                  icon: Clock,
                  label: "Attente client",
                },
                { value: "solved", icon: CircleCheckBig, label: "Résolu" },
              ]}
              onValueChange={(next) => {
                if (next === status) return;
                setStatus(next);
                add(statusEntry(next));
              }}
              align="end"
              style={
                isPhone ? { flex: "1 1 auto", width: "auto" } : { width: 208 }
              }
            />
            <Select
              label="Assigné à"
              value={owner}
              options={[
                { value: "ben", label: "Thomas Lefèvre" },
                { value: "mia", label: "Chloé Garnier" },
                { value: "nobody", label: "Non assigné" },
              ]}
              onValueChange={(next) => {
                if (next === owner) return;
                setOwner(next);
                add({
                  kind: "owner",
                  text:
                    next === "ben"
                      ? "a pris en charge cette demande"
                      : next === "mia"
                        ? \`a assign\\xE9 cette demande \\xE0 \${"Chloé Garnier"}\`
                        : "a retiré l’assignation",
                });
              }}
              align="end"
              style={
                isPhone ? { flex: "1 1 auto", width: "auto" } : { width: 148 }
              }
            />
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 1fr) 248px">
          <Card>
            <ScrollArea viewportRef={view} style={{ flex: 1 }}>
              <Timeline>
                {entries.map((entry) => (
                  <EntryItem key={entry.id} entry={entry} />
                ))}
              </Timeline>
            </ScrollArea>
            <Write
              onSend={(kind, text, files) => {
                if (kind === "note" || status === "waitingCustomer") {
                  add({ kind, text, files });
                  return;
                }
                add({ kind, text, files }, statusEntry("waitingCustomer"));
                setStatus("waitingCustomer");
              }}
            />
          </Card>
          <ScrollArea>
            <About />
          </ScrollArea>
        </PageBody>
      </Page>
    </div>
  );
}`,"request-states":`import { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { ErrorBanner } from "./ui/notice";
import { FeedbackButton } from "./ui/feedback";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";
import { Timeline, TimelineItem } from "./ui/timeline";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

type State = "loading" | "failed" | "sending" | "sent" | "solved";

export function RequestStates() {
  const [state, setState] = useState<State>("failed");
  useEffect(() => {
    if (state !== "sending") return undefined;
    const timer = window.setTimeout(() => setState("sent"), 1400);
    return () => window.clearTimeout(timer);
  }, [state]);
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="État"
        options={[
          { value: "loading", label: "Chargement" },
          { value: "failed", label: "Non envoyé" },
          { value: "solved", label: "Résolu" },
        ]}
        value={state === "sending" || state === "sent" ? "failed" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 300 }}>
        <ContentTransition
          value={state === "solved" ? "solved" : "reply"}
          loading={state === "loading"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          <Timeline>
            <TimelineItem
              by="Élise Marchand"
              face="yuzu"
              at={new Date(2026, 11, 17, 8, 52).getTime()}
            >
              Bonjour, notre facture de décembre indique encore notre ancienne
              adresse. Nous avons déménagé en novembre et notre comptable a
              besoin d’une facture rectificative d’ici vendredi.
            </TimelineItem>
            <TimelineItem
              by="Thomas Lefèvre"
              face="mugwort"
              at={new Date(2026, 11, 17, 9, 40).getTime()}
              trailing={
                state === "sent" && <Badge tone="success">Envoyé</Badge>
              }
            >
              Vous trouverez ci-joint la facture rectificative avec votre
              nouvelle adresse. Le montant reste inchangé.
              {(state === "failed" || state === "sending") && (
                <ErrorBanner
                  title="Votre réponse n’a pas été envoyée"
                  style={{ marginTop: "var(--space-5)" }}
                  actions={
                    <FeedbackButton
                      tone="danger"
                      size="compact"
                      feedback={state === "sending" ? "working" : "idle"}
                      onClick={() => setState("sending")}
                    >
                      Réessayer
                    </FeedbackButton>
                  }
                >
                  Elle reste enregistrée ici jusqu’au retour de la connexion.
                </ErrorBanner>
              )}
            </TimelineItem>
            {state === "solved" && (
              <>
                <TimelineItem
                  by="Élise Marchand"
                  face="yuzu"
                  at={new Date(2026, 11, 17, 10, 12).getTime()}
                >
                  Parfait, merci beaucoup pour votre réactivité.
                </TimelineItem>
                <TimelineItem
                  tone="success"
                  by="Élise Marchand"
                  face="yuzu"
                  title="a marqué cette demande comme résolue"
                  at={new Date(2026, 11, 17, 10, 13).getTime()}
                  actions={
                    <Button
                      tone="secondary"
                      size="compact"
                      onClick={() => setState("sent")}
                    >
                      Rouvrir
                    </Button>
                  }
                />
              </>
            )}
          </Timeline>
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};