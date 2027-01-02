var e={texts:{exampleNow:`Un service ralenti`,exampleStates:`Tous les états`,title:`État des services`,slowTitle:`La synchronisation des fichiers est ralentie`,slowText:`Tous les autres services fonctionnent normalement.`,going:`Situation en cours`,news3:`Déploiement du correctif`,news3Text:`La moitié des comptes a retrouvé une vitesse normale. Le retour à la normale complet est prévu d’ici midi.`,news2:`Cause identifiée`,news2Text:`Un disque saturé ralentit le traitement des fichiers volumineux. Nous ajoutons de l’espace de stockage.`,news1:`Ralentissement des téléversements`,news1Text:`Les fichiers de plus de 10 Mo prennent plusieurs minutes. Aucune donnée n’est perdue.`,days:`90 derniers jours`,signIn:`Connexion`,sync:`Synchronisation`,messages:`Messages`,payments:`Paiements`,api:`API`,up:`Opérationnel`,slow:`Ralenti`,down:`Interrompu`,planned:`Maintenance`,slowFor:`Ralenti pendant 2 h 10 min`,slowSince:`Ralenti depuis 09:32`,downFor:`Interrompu pendant 42 min`,earlier:`Incidents passés`,past1:`Paiements indisponibles`,past1When:`21 novembre, 42 minutes`,past1Text:`Un certificat avait expiré. Nous le renouvelons désormais un mois à l’avance.`,past2:`Codes de connexion retardés`,past2When:`30 octobre, 2 heures 10 minutes`,past2Text:`Notre prestataire d’envoi d’e-mails était saturé. Nous en avons ajouté un second en relais.`,past3:`Messages reçus avec retard`,past3When:`9 octobre, 35 minutes`,past3Text:`Une mise à jour avait ralenti la file d’attente. Nous sommes revenus à la version précédente.`,follow:`Suivre les mises à jour`,following:`Suivi activé`,followTitle:`Recevoir les mises à jour par e-mail`,mail:`Adresse e-mail`,mailValue:`claire.moreau@example.com`,mailWrong:`Saisissez une adresse e-mail au format nom@example.com.`,which:`Services à suivre`,subscribe:`S’abonner`,stop:`Se désabonner`,cancel:`Annuler`,save:`Enregistrer`,state:`État`,stateUp:`Tout va bien`,statePlanned:`Maintenance`,stateDown:`Interrompu`,stateUnknown:`Erreur`,upTitle:`Tous les services sont opérationnels`,upText:`Aucun incident au cours des 14 derniers jours`,plannedTitle:`Maintenance en cours jusqu’à 03:00`,plannedText:`Les paiements sont en pause. Ils seront traités dès la fin de l’opération.`,downTitle:`Impossible de se connecter pour le moment`,downText:`Nous intervenons sur le problème. Les utilisateurs déjà connectés peuvent continuer à travailler.`,unknown:`Impossible de charger l’état des services`,unknownText:`Cela n’indique pas une panne du service lui-même.`,tryAgain:`Réessayer`},code:{now:`import { Activity, Bell, BellRing } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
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
import { Notice } from "./ui/notice";
import { FeedbackButton } from "./ui/feedback";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "./ui/field";
import { FormControlLabel } from "./ui/form-control-label";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { StateStrip, type StripDay } from "./ui/state-strip";
import { type StateTone } from "./ui/state-sign";
import { Timeline, TimelineItem } from "./ui/timeline";
import { useNarrow } from "./ui/use-narrow";

type ServiceId = "signIn" | "sync" | "messages" | "payments" | "api";

type ServiceState = "up" | "slow" | "down" | "planned";

interface Trouble {
  // Days before today.
  readonly ago: number;
  readonly state: ServiceState;
  readonly note: string;
}

interface Service {
  readonly id: ServiceId;
  readonly name: string;
  readonly troubles: readonly Trouble[];
}

const tones: Readonly<Record<ServiceState, StateTone>> = {
  up: "success",
  slow: "warning",
  down: "danger",
  planned: "neutral",
};

function useServices(): readonly Service[] {
  return [
    {
      id: "sync",
      name: "Synchronisation",
      troubles: [{ ago: 0, state: "slow", note: "Ralenti depuis 09:32" }],
    },
    {
      id: "signIn",
      name: "Connexion",
      troubles: [
        { ago: 48, state: "slow", note: "Ralenti pendant 2 h 10 min" },
      ],
    },
    {
      id: "messages",
      name: "Messages",
      troubles: [
        { ago: 69, state: "slow", note: "Ralenti pendant 2 h 10 min" },
      ],
    },
    {
      id: "payments",
      name: "Paiements",
      troubles: [{ ago: 26, state: "down", note: "Interrompu pendant 42 min" }],
    },
    { id: "api", name: "API", troubles: [] },
  ];
}

const lastDays = (troubles: readonly Trouble[]): readonly StripDay[] =>
  Array.from({ length: 90 }, (_, index) => {
    const ago = 89 - index;
    const day = new Date(Date.UTC(2026, 11, 17 - ago))
      .toISOString()
      .slice(0, 10);
    const trouble = troubles.find((each) => each.ago === ago);
    return trouble === undefined
      ? { day, state: "up" }
      : { day, state: trouble.state, note: trouble.note };
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function useStates() {
  return {
    up: { label: "Opérationnel", tone: tones.up },
    slow: { label: "Ralenti", tone: tones.slow },
    down: { label: "Interrompu", tone: tones.down },
    planned: { label: "Maintenance", tone: tones.planned },
  };
}

interface FollowDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly followed: readonly ServiceId[];
  readonly onFollow: (services: readonly ServiceId[]) => void;
}

function FollowDialog({
  open,
  onOpenChange,
  followed,
  onFollow,
}: FollowDialogProps) {
  const services = useServices();
  const all = services.map(({ id }) => id);
  const [mail, setMail] = useState<string>("claire.moreau@example.com");
  const [chosen, setChosen] = useState<readonly ServiceId[]>(all);
  const [isSending, setIsSending] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const isRight = /^\\S+@\\S+\\.\\S+$/.test(mail);
  const isFollowing = followed.length > 0;
  const subscribe = async () => {
    setIsChecked(true);
    if (!isRight) return;
    setIsSending(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 900);
    });
    setIsSending(false);
    onFollow(chosen);
    onOpenChange(false);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Recevoir les mises à jour par e-mail</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={isChecked && !isRight}>
            <FieldLabel>Adresse e-mail</FieldLabel>
            <Input
              type="email"
              autoComplete="email"
              value={mail}
              onChange={(event) => setMail(event.target.value)}
            />
            <FieldMessage
              error={
                isChecked && !isRight
                  ? "Saisissez une adresse e-mail au format nom@example.com."
                  : undefined
              }
            />
          </Field>
          <Fieldset>
            <FieldsetLegend>Services à suivre</FieldsetLegend>
            <CheckboxGroup
              value={[...chosen]}
              onValueChange={(values) =>
                setChosen(all.filter((id) => values.includes(id)))
              }
            >
              {services.map(({ id, name }) => (
                <FormControlLabel
                  key={id}
                  control={<Checkbox name={id} value={id} />}
                >
                  {name}
                </FormControlLabel>
              ))}
            </CheckboxGroup>
          </Fieldset>
        </DialogBody>
        <DialogFooter>
          {isFollowing ? (
            <DialogClose
              render={<Button tone="ghost" />}
              onClick={() => onFollow([])}
            >
              Se désabonner
            </DialogClose>
          ) : (
            <DialogClose render={<Button tone="ghost" />}>Annuler</DialogClose>
          )}
          <FeedbackButton
            tone="primary"
            disabled={chosen.length === 0}
            feedback={isSending ? "working" : "idle"}
            onClick={() => void subscribe()}
          >
            {isFollowing ? "Enregistrer" : "S’abonner"}
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Days() {
  const services = useServices();
  const states = useStates();
  return (
    <Card>
      <CardHeader>
        <CardTitle>90 derniers jours</CardTitle>
      </CardHeader>
      <div style={{ ...column, gap: "var(--space-12)" }}>
        {services.map(({ id, name, troubles }) => {
          const now =
            states[troubles.find(({ ago }) => ago === 0)?.state ?? "up"];
          return (
            <section
              key={id}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-4)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "var(--space-6)",
                }}
              >
                <strong>{name}</strong>
                <Badge tone={now.tone}>{now.label}</Badge>
              </div>
              <StateStrip
                label={name}
                data={lastDays(troubles)}
                config={states}
              />
            </section>
          );
        })}
      </div>
    </Card>
  );
}

function Earlier() {
  const past = [
    {
      id: "payments",
      title: "Paiements indisponibles",
      when: "21 novembre, 42 minutes",
      text: "Un certificat avait expiré. Nous le renouvelons désormais un mois à l’avance.",
    },
    {
      id: "signIn",
      title: "Codes de connexion retardés",
      when: "30 octobre, 2 heures 10 minutes",
      text: "Notre prestataire d’envoi d’e-mails était saturé. Nous en avons ajouté un second en relais.",
    },
    {
      id: "messages",
      title: "Messages reçus avec retard",
      when: "9 octobre, 35 minutes",
      text: "Une mise à jour avait ralenti la file d’attente. Nous sommes revenus à la version précédente.",
    },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Incidents passés</CardTitle>
      </CardHeader>
      <Accordion variant="lines">
        {past.map(({ id, title, when, text }) => (
          <AccordionItem key={id} value={id}>
            <AccordionTrigger>
              <span style={{ display: "block" }}>{title}</span>
              <span
                style={{
                  display: "block",
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                  fontWeight: 400,
                }}
              >
                {when}
              </span>
            </AccordionTrigger>
            <AccordionPanel>{text}</AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  );
}

export function Now() {
  const isPhone = useNarrow(600);
  const [isAsking, setIsAsking] = useState(false);
  const [followed, setFollowed] = useState<readonly ServiceId[]>([]);
  const isFollowing = followed.length > 0;
  return (
    <div style={{ width: "100%", height: 760 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={Activity} title="État des services" />
          <PageHeaderActions>
            {isPhone ? (
              <IconButton
                label={isFollowing ? "Suivi activé" : "Suivre les mises à jour"}
                tone={isFollowing ? "secondary" : "primary"}
                onClick={() => setIsAsking(true)}
              >
                <Icon icon={isFollowing ? BellRing : Bell} />
              </IconButton>
            ) : (
              <Button
                tone={isFollowing ? "secondary" : "primary"}
                leading={<Icon icon={isFollowing ? BellRing : Bell} />}
                onClick={() => setIsAsking(true)}
              >
                {isFollowing ? "Suivi activé" : "Suivre les mises à jour"}
              </Button>
            )}
          </PageHeaderActions>
        </PageHeader>
        <PageBody
          columns="minmax(0, 640px)"
          style={{ justifyContent: "center" }}
        >
          <ScrollArea>
            <PageColumn>
              <Notice
                tone="warning"
                emphasis="strong"
                title="La synchronisation des fichiers est ralentie"
              >
                Tous les autres services fonctionnent normalement.
              </Notice>
              <Card>
                <CardHeader>
                  <CardTitle>Situation en cours</CardTitle>
                </CardHeader>
                <Timeline>
                  <TimelineItem
                    title="Déploiement du correctif"
                    at={new Date(2026, 11, 17, 11, 5).getTime()}
                    tone="warning"
                  >
                    La moitié des comptes a retrouvé une vitesse normale. Le
                    retour à la normale complet est prévu d’ici midi.
                  </TimelineItem>
                  <TimelineItem
                    title="Cause identifiée"
                    at={new Date(2026, 11, 17, 10, 20).getTime()}
                  >
                    Un disque saturé ralentit le traitement des fichiers
                    volumineux. Nous ajoutons de l’espace de stockage.
                  </TimelineItem>
                  <TimelineItem
                    title="Ralentissement des téléversements"
                    at={new Date(2026, 11, 17, 9, 41).getTime()}
                  >
                    Les fichiers de plus de 10 Mo prennent plusieurs minutes.
                    Aucune donnée n’est perdue.
                  </TimelineItem>
                </Timeline>
              </Card>
              <Days />
              <Earlier />
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
      <FollowDialog
        open={isAsking}
        onOpenChange={setIsAsking}
        followed={followed}
        onFollow={setFollowed}
      />
    </div>
  );
}`,"all-states":`import { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { ErrorBanner, Notice } from "./ui/notice";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";
import { type StateTone } from "./ui/state-sign";
import { useNarrow } from "./ui/use-narrow";

type ServiceId = "signIn" | "sync" | "messages" | "payments" | "api";

type ServiceState = "up" | "slow" | "down" | "planned";

interface Trouble {
  // Days before today.
  readonly ago: number;
  readonly state: ServiceState;
  readonly note: string;
}

interface Service {
  readonly id: ServiceId;
  readonly name: string;
  readonly troubles: readonly Trouble[];
}

const tones: Readonly<Record<ServiceState, StateTone>> = {
  up: "success",
  slow: "warning",
  down: "danger",
  planned: "neutral",
};

function useServices(): readonly Service[] {
  return [
    {
      id: "sync",
      name: "Synchronisation",
      troubles: [{ ago: 0, state: "slow", note: "Ralenti depuis 09:32" }],
    },
    {
      id: "signIn",
      name: "Connexion",
      troubles: [
        { ago: 48, state: "slow", note: "Ralenti pendant 2 h 10 min" },
      ],
    },
    {
      id: "messages",
      name: "Messages",
      troubles: [
        { ago: 69, state: "slow", note: "Ralenti pendant 2 h 10 min" },
      ],
    },
    {
      id: "payments",
      name: "Paiements",
      troubles: [{ ago: 26, state: "down", note: "Interrompu pendant 42 min" }],
    },
    { id: "api", name: "API", troubles: [] },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function useStates() {
  return {
    up: { label: "Opérationnel", tone: tones.up },
    slow: { label: "Ralenti", tone: tones.slow },
    down: { label: "Interrompu", tone: tones.down },
    planned: { label: "Maintenance", tone: tones.planned },
  };
}

type State = "up" | "planned" | "down" | "unknown" | "retrying";

export function AllStates() {
  const services = useServices();
  const states = useStates();
  const isPhone = useNarrow(600);
  const [state, setState] = useState<State>("up");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("up"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const hit: ServiceId | undefined =
    state === "planned" ? "payments" : state === "down" ? "signIn" : undefined;
  const choice = {
    label: "État",
    options: [
      { value: "up", label: "Tout va bien" },
      { value: "planned", label: "Maintenance" },
      { value: "down", label: "Interrompu" },
      { value: "unknown", label: "Erreur" },
    ],
    value: state === "retrying" ? "unknown" : state,
    onValueChange: setState,
  } as const;
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      {isPhone ? (
        <Select {...choice} />
      ) : (
        <SegmentedControl {...choice} widths="own" />
      )}
      <ContentTransition
        value={state}
        loading={state === "retrying"}
        skeleton={
          <SkeletonGroup>
            <SkeletonShape shape="row" count={5} />
          </SkeletonGroup>
        }
        style={{ width: 520, maxWidth: "100%", minHeight: 360 }}
      >
        {state === "unknown" ? (
          <ErrorBanner
            title="Impossible de charger l’état des services"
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
            Cela n’indique pas une panne du service lui-même.
          </ErrorBanner>
        ) : (
          <div style={column}>
            {state === "down" ? (
              <Notice
                tone="danger"
                emphasis="strong"
                title="Impossible de se connecter pour le moment"
              >
                Nous intervenons sur le problème. Les utilisateurs déjà
                connectés peuvent continuer à travailler.
              </Notice>
            ) : state === "planned" ? (
              <Notice
                emphasis="strong"
                title="Maintenance en cours jusqu’à 03:00"
              >
                Les paiements sont en pause. Ils seront traités dès la fin de
                l’opération.
              </Notice>
            ) : (
              <Notice
                tone="success"
                emphasis="strong"
                title="Tous les services sont opérationnels"
              >
                Aucun incident au cours des 14 derniers jours
              </Notice>
            )}
            <Card style={{ padding: "var(--space-6) var(--space-2)" }}>
              <List size="compact" divided>
                {services.map(({ id, name }) => {
                  const now =
                    states[
                      id === hit && state !== "retrying" && state !== "up"
                        ? state
                        : "up"
                    ];
                  return (
                    <ListItem key={id}>
                      <ListRow render={<div />}>
                        <ListText title={name} />
                        <Badge tone={now.tone}>{now.label}</Badge>
                      </ListRow>
                    </ListItem>
                  );
                })}
              </List>
            </Card>
          </div>
        )}
      </ContentTransition>
    </div>
  );
}`}};export{e as default};