var e={texts:{justNow:`À l’instant`,exampleInbox:`Boîte de réception`,exampleBell:`Cloche dans l’en-tête`,exampleSettings:`Choix des canaux`,exampleStates:`Chargement, vide, erreur`,title:`Notifications`,newCount:e=>`${e} à lire`,markAll:`Tout marquer comme lu`,show:`Afficher`,all:`Tout`,unread:`Non lus`,caughtUp:`Vous êtes à jour`,backToList:`Notifications`,bell:`Notifications`,me:`Claire Moreau`,maya:`Camille Laurent`,theo:`Théo Marchand`,priya:`Inès Benali`,samuel:`Samuel Kouassi`,nora:`Nora Lindqvist`,budget:`Budget 2027`,budgetLine:`A commenté Budget 2027`,budgetVerb:`a commenté`,budgetText:`Peut-on décaler les frais de déplacement à mars ? Le salon a lieu deux semaines plus tard cette année.`,leave:`Demande de congés`,leaveLine:`Demande des congés en février`,leaveVerb:`demande cinq jours de congés`,leaveText:`Je pars au ski avec les enfants pendant les vacances scolaires. Inès assure le relais.`,when:`Quand`,leaveWhen:`Lun. 15 fév. au ven. 19 fév.`,left:`Jours restants`,leaveLeft:`9 sur 25`,approve:`Approuver`,decline:`Refuser`,approved:`Approuvé. Théo a été prévenu.`,declined:`Refusé. Théo a été prévenu.`,move:`Déménagement des bureaux`,moveLine:`Vous mentionne dans Déménagement des bureaux`,moveVerb:`vous mentionne`,moveText:`Claire, tu connais le nouveau propriétaire. Pourrais-tu lui demander quand nous aurons les clés ?`,review:`Bilan de l’année`,reviewLine:`Vous invite à Bilan de l’année`,reviewVerb:`vous invite`,reviewText:`Une demi-heure, sans présentation. Venez avec une réalisation dont vous êtes fiers.`,reviewWhen:`Jeu. 18 déc., de 16:00 à 16:30`,where:`Lieu`,reviewWhere:`Salle Jardin`,accept:`Accepter`,accepted:`Participation confirmée. L’événement est dans votre agenda.`,refused:`Refusé. Samuel a été prévenu.`,plan:`Plan de placement du troisième étage, visiteurs et stagiaires compris`,planLine:`A partagé Plan de placement du troisième étage, visiteurs et stagiaires compris`,planVerb:`a partagé ce fichier`,planText:`Première ébauche. Les bureaux près de la fenêtre sont encore libres.`,claim:`Frais de déplacement`,claimLine:`Votre note de frais a été remboursée`,claimText:`Le virement arrivera sur votre compte sous deux jours ouvrés.`,amount:`Montant`,claimAmount:`234,50 €`,trip:`Déplacement`,claimTrip:`Lyon, novembre`,undo:`Annuler`,reply:`Écrire une réponse`,send:`Envoyer`,today:`Aujourd’hui`,yesterday:`Hier`,earlier:`Plus tôt`,monday:`Lun.`,settings:`Canaux de notification`,matter:`Activité`,inApp:`Appli`,byMail:`E-mail`,onPhone:`Mobile`,setMentions:`Mentions et réponses`,setComments:`Commentaires sur mes fichiers`,setRequests:`Demandes d’approbation`,setInvites:`Invitations`,setWeekly:`Résumé hebdomadaire`,setSignIn:`Nouvelles connexions`,switchName:(e,t)=>`${e}, ${t}`,quiet:`Silence hors des heures de travail`,quietText:`Aucune notification mobile de 18:00 à 09:00`,state:`État`,stateLoading:`Chargement`,stateEmpty:`Vide`,stateFailed:`Erreur`,nothingYet:`Aucune notification pour le moment`,nothingYetText:`Lorsqu’un collègue vous mentionnera ou attendra votre réponse, cela s’affichera ici.`,failed:`Impossible de charger les notifications`,failedText:`Vérifiez votre connexion et réessayez.`,tryAgain:`Réessayer`},code:{inbox:`import {
  ArrowLeft,
  Bell,
  CheckCheck,
  CircleCheckBig,
  ReceiptText,
  Undo2,
} from "lucide-react";
import { type CSSProperties, type KeyboardEvent, useId, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { Notice } from "./ui/notice";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Textarea } from "./ui/textarea";
import { Timeline, TimelineItem } from "./ui/timeline";
import { formatClock } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

interface Answer {
  readonly label: string;
  readonly outcome: string;
}

interface News {
  readonly id: string;
  // Nobody where the app itself has something to say.
  readonly by?: string;
  readonly face?: AvatarFace;
  readonly matter: string;
  readonly line: string;
  readonly verb?: string;
  readonly text: string;
  readonly day: "today" | "yesterday" | "earlier";
  // Instead of the time, where the heading does not name the day.
  readonly weekday?: string;
  readonly at: number;
  readonly facts?: readonly (readonly [name: string, value: string])[];
  // Yes and no; without them one writes.
  readonly answers?: readonly [yes: Answer, no: Answer];
}

function useNews(): readonly News[] {
  return [
    {
      id: "budget",
      by: "Camille Laurent",
      face: "strawberry",
      matter: "Budget 2027",
      line: "A commenté Budget 2027",
      verb: "a commenté",
      text: "Peut-on décaler les frais de déplacement à mars ? Le salon a lieu deux semaines plus tard cette année.",
      day: "today",
      at: new Date(2026, 11, 17, 10, 24).getTime(),
    },
    {
      id: "leave",
      by: "Théo Marchand",
      face: "mugwort",
      matter: "Demande de congés",
      line: "Demande des congés en février",
      verb: "demande cinq jours de congés",
      text: "Je pars au ski avec les enfants pendant les vacances scolaires. Inès assure le relais.",
      day: "today",
      at: new Date(2026, 11, 17, 9, 5).getTime(),
      facts: [
        ["Quand", "Lun. 15 fév. au ven. 19 fév."],
        ["Jours restants", "9 sur 25"],
      ],
      answers: [
        { label: "Approuver", outcome: "Approuvé. Théo a été prévenu." },
        { label: "Refuser", outcome: "Refusé. Théo a été prévenu." },
      ],
    },
    {
      id: "move",
      by: "Inès Benali",
      face: "mandarin",
      matter: "Déménagement des bureaux",
      line: "Vous mentionne dans Déménagement des bureaux",
      verb: "vous mentionne",
      text: "Claire, tu connais le nouveau propriétaire. Pourrais-tu lui demander quand nous aurons les clés ?",
      day: "yesterday",
      at: new Date(2026, 11, 16, 16, 40).getTime(),
    },
    {
      id: "review",
      by: "Samuel Kouassi",
      face: "sesame",
      matter: "Bilan de l’année",
      line: "Vous invite à Bilan de l’année",
      verb: "vous invite",
      text: "Une demi-heure, sans présentation. Venez avec une réalisation dont vous êtes fiers.",
      day: "yesterday",
      at: new Date(2026, 11, 16, 11, 15).getTime(),
      facts: [
        ["Quand", "Jeu. 18 déc., de 16:00 à 16:30"],
        ["Lieu", "Salle Jardin"],
      ],
      answers: [
        {
          label: "Accepter",
          outcome:
            "Participation confirmée. L’événement est dans votre agenda.",
        },
        { label: "Refuser", outcome: "Refusé. Samuel a été prévenu." },
      ],
    },
    {
      id: "plan",
      by: "Nora Lindqvist",
      face: "sakura",
      matter:
        "Plan de placement du troisième étage, visiteurs et stagiaires compris",
      line: "A partagé Plan de placement du troisième étage, visiteurs et stagiaires compris",
      verb: "a partagé ce fichier",
      text: "Première ébauche. Les bureaux près de la fenêtre sont encore libres.",
      day: "earlier",
      weekday: "Lun.",
      at: new Date(2026, 11, 14, 14, 2).getTime(),
    },
    {
      id: "claim",
      matter: "Frais de déplacement",
      line: "Votre note de frais a été remboursée",
      text: "Le virement arrivera sur votre compte sous deux jours ouvrés.",
      day: "earlier",
      weekday: "Lun.",
      at: new Date(2026, 11, 14, 8, 30).getTime(),
      facts: [
        ["Montant", "234,50 €"],
        ["Déplacement", "Lyon, novembre"],
      ],
    },
  ];
}

const aroundRows = {
  "--enclosed-inset": "var(--space-6)",
  padding: "var(--enclosed-inset)",
  borderRadius: "var(--enclosing-radius)",
} as CSSProperties;

interface NewsListProps {
  readonly news: readonly News[];
  readonly unread: readonly string[];
  readonly opened?: string | undefined;
  readonly onOpen: (id: string) => void;
}

function throughRows(event: KeyboardEvent<HTMLElement>) {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step === undefined) return;
  const rows = [...event.currentTarget.querySelectorAll("button")];
  const row = rows[rows.indexOf(event.target as HTMLButtonElement) + step];
  event.preventDefault();
  row?.focus();
}

function NewsList({ news, unread, opened, onOpen }: NewsListProps) {
  const locale = useUiLocale();
  const headings = useId();
  const days = [
    ["today", "Aujourd’hui"],
    ["yesterday", "Hier"],
    ["earlier", "Plus tôt"],
  ] as const;
  return (
    <div
      onKeyDown={throughRows}
      style={{ display: "grid", gap: "var(--space-6)" }}
    >
      {days.map(([day, heading]) => {
        const rows = news.filter((each) => each.day === day);
        return rows.length === 0 ? null : (
          <section key={day} style={{ minWidth: 0 }}>
            <ListLabel id={\`\${headings}-\${day}\`}>{heading}</ListLabel>
            <List
              aria-labelledby={\`\${headings}-\${day}\`}
              style={{ gap: "var(--space-2)" }}
            >
              {rows.map(({ id, by, face, matter, line, weekday, at }) => (
                <ListItem key={id}>
                  <ListRow
                    unread={unread.includes(id)}
                    selected={opened === id}
                    onClick={() => onOpen(id)}
                  >
                    {by === undefined ? (
                      <Icon icon={ReceiptText} sign />
                    ) : (
                      <Avatar name={by} face={face} aria-hidden />
                    )}
                    <ListText
                      lines={1}
                      title={by ?? matter}
                      description={line}
                      meta={weekday ?? formatClock(at, locale)}
                    />
                  </ListRow>
                </ListItem>
              ))}
            </List>
          </section>
        );
      })}
    </div>
  );
}

function Matter({ news }: { readonly news: News }) {
  const { by, face, matter, verb, text, at, facts, answers } = news;
  const [outcome, setOutcome] = useState<string>();
  const [draft, setDraft] = useState("");
  const [replies, setReplies] = useState<readonly string[]>([]);
  const send = () => {
    const said = draft.trim();
    if (said === "") return;
    setReplies((now) => [...now, said]);
    setDraft("");
  };
  return (
    <Card style={{ gap: "var(--section-air)" }}>
      <CardHeader>
        <CardTitle>{matter}</CardTitle>
      </CardHeader>
      <Timeline line={false}>
        <TimelineItem
          {...(by === undefined ? { icon: ReceiptText } : { by, face })}
          title={verb}
          at={at}
        >
          {text}
        </TimelineItem>
        {replies.map((reply, index) => (
          <TimelineItem
            key={index}
            by="Claire Moreau"
            face="plain"
            at="À l’instant"
          >
            {reply}
          </TimelineItem>
        ))}
      </Timeline>
      {facts !== undefined && (
        <DescriptionList items={facts} style={{ wordBreak: "keep-all" }} />
      )}
      {answers !== undefined ? (
        <ContentTransition value={outcome ?? ""}>
          {outcome === undefined ? (
            <CardFooter style={{ maxWidth: 320, paddingTop: 0 }}>
              <Button
                tone="primary"
                onClick={() => setOutcome(answers[0].outcome)}
              >
                {answers[0].label}
              </Button>
              <Button
                tone="secondary"
                onClick={() => setOutcome(answers[1].outcome)}
              >
                {answers[1].label}
              </Button>
            </CardFooter>
          ) : (
            <Notice
              tone={outcome === answers[0].outcome ? "success" : "neutral"}
              actions={
                <Button
                  tone="secondary"
                  size="compact"
                  leading={<Icon icon={Undo2} />}
                  onClick={() => setOutcome(undefined)}
                >
                  Annuler
                </Button>
              }
            >
              {outcome}
            </Notice>
          )}
        </ContentTransition>
      ) : (
        by !== undefined && (
          <Textarea
            aria-label="Écrire une réponse"
            placeholder="Écrire une réponse"
            minRows={2}
            value={draft}
            onValueChange={setDraft}
            onSubmit={send}
            footer={
              <Button
                tone="primary"
                size="small"
                disabled={draft.trim() === ""}
                onClick={send}
                style={{ marginInlineStart: "auto" }}
              >
                Envoyer
              </Button>
            }
          />
        )
      )}
    </Card>
  );
}

export function Inbox() {
  const news = useNews();
  const isPhone = useNarrow(700);
  const [unread, setUnread] = useState<readonly string[]>([
    "leave",
    "move",
    "review",
  ]);
  const [shown, setShown] = useState<"all" | "unread">("all");
  // On a phone nothing is open until one chooses it.
  const [chosen, setChosen] = useState<string>();
  const opened = chosen ?? (isPhone ? undefined : "budget");
  const open = (id: string) => {
    setChosen(id);
    setUnread((now) => now.filter((each) => each !== id));
  };
  const listed =
    shown === "all"
      ? news
      : news.filter(({ id }) => unread.includes(id) || id === chosen);
  const matter = news.find(({ id }) => id === opened);
  const list = (
    <Card className="ui-encloses" style={aroundRows}>
      <SegmentedControl
        label="Afficher"
        size="compact"
        fill
        options={[
          { value: "all", label: "Tout" },
          { value: "unread", label: "Non lus" },
        ]}
        value={shown}
        onValueChange={setShown}
      />
      {listed.length === 0 ? (
        <EmptyState icon={CircleCheckBig} title="Vous êtes à jour" />
      ) : (
        <NewsList
          news={listed}
          unread={unread}
          opened={isPhone ? undefined : opened}
          onOpen={open}
        />
      )}
    </Card>
  );
  const detail = matter !== undefined && (
    <PageColumn>
      {isPhone && (
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setChosen(undefined)}
          style={{ alignSelf: "flex-start" }}
        >
          Notifications
        </Button>
      )}
      {news.map(
        (each) => each.id === opened && <Matter key={each.id} news={each} />,
      )}
    </PageColumn>
  );
  return (
    <div style={{ width: "100%", height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={Bell}
            title="Notifications"
            status={
              unread.length > 0 && (
                <Badge leading={null}>{\`\${unread.length} \\xE0 lire\`}</Badge>
              )
            }
          />
          <PageHeaderActions>
            {isPhone ? (
              <IconButton
                label="Tout marquer comme lu"
                tone="secondary"
                tooltipAlign="end"
                disabled={unread.length === 0}
                onClick={() => setUnread([])}
              >
                <Icon icon={CheckCheck} />
              </IconButton>
            ) : (
              <Button
                tone="secondary"
                leading={<Icon icon={CheckCheck} />}
                disabled={unread.length === 0}
                onClick={() => setUnread([])}
              >
                Tout marquer comme lu
              </Button>
            )}
          </PageHeaderActions>
        </PageHeader>
        {isPhone ? (
          <PageBody>
            <ScrollArea key={opened ?? "list"}>{detail || list}</ScrollArea>
          </PageBody>
        ) : (
          <PageBody columns="minmax(0, 360px) minmax(0, 640px)">
            <ScrollArea>{list}</ScrollArea>
            <ScrollArea key={opened}>{detail}</ScrollArea>
          </PageBody>
        )}
      </Page>
    </div>
  );
}`,"bell-in-header":`import { Bell, CheckCheck, ReceiptText, Undo2 } from "lucide-react";
import { type CSSProperties, type KeyboardEvent, useId, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { Notice } from "./ui/notice";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { ScrollArea } from "./ui/scroll-area";
import { Textarea } from "./ui/textarea";
import { Timeline, TimelineItem } from "./ui/timeline";
import { formatClock } from "./ui/time-format";
import { useUiLocale } from "./ui/ui-text";

interface Answer {
  readonly label: string;
  readonly outcome: string;
}

interface News {
  readonly id: string;
  // Nobody where the app itself has something to say.
  readonly by?: string;
  readonly face?: AvatarFace;
  readonly matter: string;
  readonly line: string;
  readonly verb?: string;
  readonly text: string;
  readonly day: "today" | "yesterday" | "earlier";
  // Instead of the time, where the heading does not name the day.
  readonly weekday?: string;
  readonly at: number;
  readonly facts?: readonly (readonly [name: string, value: string])[];
  // Yes and no; without them one writes.
  readonly answers?: readonly [yes: Answer, no: Answer];
}

function useNews(): readonly News[] {
  return [
    {
      id: "budget",
      by: "Camille Laurent",
      face: "strawberry",
      matter: "Budget 2027",
      line: "A commenté Budget 2027",
      verb: "a commenté",
      text: "Peut-on décaler les frais de déplacement à mars ? Le salon a lieu deux semaines plus tard cette année.",
      day: "today",
      at: new Date(2026, 11, 17, 10, 24).getTime(),
    },
    {
      id: "leave",
      by: "Théo Marchand",
      face: "mugwort",
      matter: "Demande de congés",
      line: "Demande des congés en février",
      verb: "demande cinq jours de congés",
      text: "Je pars au ski avec les enfants pendant les vacances scolaires. Inès assure le relais.",
      day: "today",
      at: new Date(2026, 11, 17, 9, 5).getTime(),
      facts: [
        ["Quand", "Lun. 15 fév. au ven. 19 fév."],
        ["Jours restants", "9 sur 25"],
      ],
      answers: [
        { label: "Approuver", outcome: "Approuvé. Théo a été prévenu." },
        { label: "Refuser", outcome: "Refusé. Théo a été prévenu." },
      ],
    },
    {
      id: "move",
      by: "Inès Benali",
      face: "mandarin",
      matter: "Déménagement des bureaux",
      line: "Vous mentionne dans Déménagement des bureaux",
      verb: "vous mentionne",
      text: "Claire, tu connais le nouveau propriétaire. Pourrais-tu lui demander quand nous aurons les clés ?",
      day: "yesterday",
      at: new Date(2026, 11, 16, 16, 40).getTime(),
    },
    {
      id: "review",
      by: "Samuel Kouassi",
      face: "sesame",
      matter: "Bilan de l’année",
      line: "Vous invite à Bilan de l’année",
      verb: "vous invite",
      text: "Une demi-heure, sans présentation. Venez avec une réalisation dont vous êtes fiers.",
      day: "yesterday",
      at: new Date(2026, 11, 16, 11, 15).getTime(),
      facts: [
        ["Quand", "Jeu. 18 déc., de 16:00 à 16:30"],
        ["Lieu", "Salle Jardin"],
      ],
      answers: [
        {
          label: "Accepter",
          outcome:
            "Participation confirmée. L’événement est dans votre agenda.",
        },
        { label: "Refuser", outcome: "Refusé. Samuel a été prévenu." },
      ],
    },
    {
      id: "plan",
      by: "Nora Lindqvist",
      face: "sakura",
      matter:
        "Plan de placement du troisième étage, visiteurs et stagiaires compris",
      line: "A partagé Plan de placement du troisième étage, visiteurs et stagiaires compris",
      verb: "a partagé ce fichier",
      text: "Première ébauche. Les bureaux près de la fenêtre sont encore libres.",
      day: "earlier",
      weekday: "Lun.",
      at: new Date(2026, 11, 14, 14, 2).getTime(),
    },
    {
      id: "claim",
      matter: "Frais de déplacement",
      line: "Votre note de frais a été remboursée",
      text: "Le virement arrivera sur votre compte sous deux jours ouvrés.",
      day: "earlier",
      weekday: "Lun.",
      at: new Date(2026, 11, 14, 8, 30).getTime(),
      facts: [
        ["Montant", "234,50 €"],
        ["Déplacement", "Lyon, novembre"],
      ],
    },
  ];
}

const aroundRows = {
  "--enclosed-inset": "var(--space-6)",
  padding: "var(--enclosed-inset)",
  borderRadius: "var(--enclosing-radius)",
} as CSSProperties;

interface NewsListProps {
  readonly news: readonly News[];
  readonly unread: readonly string[];
  readonly opened?: string | undefined;
  readonly onOpen: (id: string) => void;
}

function throughRows(event: KeyboardEvent<HTMLElement>) {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step === undefined) return;
  const rows = [...event.currentTarget.querySelectorAll("button")];
  const row = rows[rows.indexOf(event.target as HTMLButtonElement) + step];
  event.preventDefault();
  row?.focus();
}

function NewsList({ news, unread, opened, onOpen }: NewsListProps) {
  const locale = useUiLocale();
  const headings = useId();
  const days = [
    ["today", "Aujourd’hui"],
    ["yesterday", "Hier"],
    ["earlier", "Plus tôt"],
  ] as const;
  return (
    <div
      onKeyDown={throughRows}
      style={{ display: "grid", gap: "var(--space-6)" }}
    >
      {days.map(([day, heading]) => {
        const rows = news.filter((each) => each.day === day);
        return rows.length === 0 ? null : (
          <section key={day} style={{ minWidth: 0 }}>
            <ListLabel id={\`\${headings}-\${day}\`}>{heading}</ListLabel>
            <List
              aria-labelledby={\`\${headings}-\${day}\`}
              style={{ gap: "var(--space-2)" }}
            >
              {rows.map(({ id, by, face, matter, line, weekday, at }) => (
                <ListItem key={id}>
                  <ListRow
                    unread={unread.includes(id)}
                    selected={opened === id}
                    onClick={() => onOpen(id)}
                  >
                    {by === undefined ? (
                      <Icon icon={ReceiptText} sign />
                    ) : (
                      <Avatar name={by} face={face} aria-hidden />
                    )}
                    <ListText
                      lines={1}
                      title={by ?? matter}
                      description={line}
                      meta={weekday ?? formatClock(at, locale)}
                    />
                  </ListRow>
                </ListItem>
              ))}
            </List>
          </section>
        );
      })}
    </div>
  );
}

function Matter({ news }: { readonly news: News }) {
  const { by, face, matter, verb, text, at, facts, answers } = news;
  const [outcome, setOutcome] = useState<string>();
  const [draft, setDraft] = useState("");
  const [replies, setReplies] = useState<readonly string[]>([]);
  const send = () => {
    const said = draft.trim();
    if (said === "") return;
    setReplies((now) => [...now, said]);
    setDraft("");
  };
  return (
    <Card style={{ gap: "var(--section-air)" }}>
      <CardHeader>
        <CardTitle>{matter}</CardTitle>
      </CardHeader>
      <Timeline line={false}>
        <TimelineItem
          {...(by === undefined ? { icon: ReceiptText } : { by, face })}
          title={verb}
          at={at}
        >
          {text}
        </TimelineItem>
        {replies.map((reply, index) => (
          <TimelineItem
            key={index}
            by="Claire Moreau"
            face="plain"
            at="À l’instant"
          >
            {reply}
          </TimelineItem>
        ))}
      </Timeline>
      {facts !== undefined && (
        <DescriptionList items={facts} style={{ wordBreak: "keep-all" }} />
      )}
      {answers !== undefined ? (
        <ContentTransition value={outcome ?? ""}>
          {outcome === undefined ? (
            <CardFooter style={{ maxWidth: 320, paddingTop: 0 }}>
              <Button
                tone="primary"
                onClick={() => setOutcome(answers[0].outcome)}
              >
                {answers[0].label}
              </Button>
              <Button
                tone="secondary"
                onClick={() => setOutcome(answers[1].outcome)}
              >
                {answers[1].label}
              </Button>
            </CardFooter>
          ) : (
            <Notice
              tone={outcome === answers[0].outcome ? "success" : "neutral"}
              actions={
                <Button
                  tone="secondary"
                  size="compact"
                  leading={<Icon icon={Undo2} />}
                  onClick={() => setOutcome(undefined)}
                >
                  Annuler
                </Button>
              }
            >
              {outcome}
            </Notice>
          )}
        </ContentTransition>
      ) : (
        by !== undefined && (
          <Textarea
            aria-label="Écrire une réponse"
            placeholder="Écrire une réponse"
            minRows={2}
            value={draft}
            onValueChange={setDraft}
            onSubmit={send}
            footer={
              <Button
                tone="primary"
                size="small"
                disabled={draft.trim() === ""}
                onClick={send}
                style={{ marginInlineStart: "auto" }}
              >
                Envoyer
              </Button>
            }
          />
        )
      )}
    </Card>
  );
}

export function BellInHeader() {
  const news = useNews();
  const [unread, setUnread] = useState<readonly string[]>([
    "leave",
    "move",
    "review",
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const [place, setPlace] = useState("budget");
  const matter = news.find(({ id }) => id === place) ?? news[0]!;
  return (
    <div style={{ width: "100%", height: 480 }}>
      <Page>
        <PageHeader>
          <PageTitle title={matter.matter} />
          <PageHeaderActions>
            <Popover open={isOpen} onOpenChange={setIsOpen}>
              <PopoverTrigger
                render={
                  <IconButton
                    label="Notifications"
                    tone="secondary"
                    {...(unread.length > 0 && { count: unread.length })}
                    tooltip={false}
                  >
                    <Icon icon={Bell} size={20} />
                  </IconButton>
                }
              />
              <PopoverContent
                align="end"
                padded
                className="ui-encloses"
                style={{ ...aroundRows, width: 380 }}
              >
                <PopoverTitle
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  Notifications
                  {unread.length > 0 && (
                    <Badge leading={null}>{\`\${unread.length} \\xE0 lire\`}</Badge>
                  )}
                </PopoverTitle>
                <ScrollArea
                  style={
                    {
                      "--scroll-track-inset": "-14px",
                      flexShrink: 1,
                      maxHeight: 360,
                    } as CSSProperties
                  }
                >
                  <NewsList
                    news={news}
                    unread={unread}
                    onOpen={(id) => {
                      setPlace(id);
                      setUnread((now) => now.filter((each) => each !== id));
                      setIsOpen(false);
                    }}
                  />
                </ScrollArea>
                <Button
                  tone="secondary"
                  leading={<Icon icon={CheckCheck} />}
                  disabled={unread.length === 0}
                  onClick={() => setUnread([])}
                >
                  Tout marquer comme lu
                </Button>
              </PopoverContent>
            </Popover>
          </PageHeaderActions>
        </PageHeader>
        <PageBody
          columns="minmax(0, 560px)"
          style={{ justifyContent: "center" }}
        >
          <ScrollArea key={place}>
            <PageColumn>
              <Matter news={matter} />
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
    </div>
  );
}`,settings:`import { useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

type Place = "app" | "mail" | "phone";

export function Settings() {
  const [on, setOn] = useState<readonly string[]>([
    "mentions app",
    "mentions phone",
    "comments app",
    "requests app",
    "requests mail",
    "requests phone",
    "invites app",
    "invites mail",
    "weekly mail",
    "signIn app",
    "signIn mail",
  ]);
  const [isQuiet, setIsQuiet] = useState(true);
  const places: readonly (readonly [Place, string])[] = [
    ["app", "Appli"],
    ["mail", "E-mail"],
    ["phone", "Mobile"],
  ];
  const matters = [
    ["mentions", "Mentions et réponses"],
    ["comments", "Commentaires sur mes fichiers"],
    ["requests", "Demandes d’approbation"],
    ["invites", "Invitations"],
    ["weekly", "Résumé hebdomadaire"],
    ["signIn", "Nouvelles connexions"],
  ] as const;
  return (
    <Card size="large" style={{ width: 600 }}>
      <CardHeader>
        <CardTitle>Canaux de notification</CardTitle>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Activité</TableHead>
            {places.map(([place, name]) => (
              <TableHead key={place} style={{ textAlign: "center" }}>
                {name}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {matters.map(([matter, name]) => (
            <TableRow key={matter}>
              <TableHead scope="row">{name}</TableHead>
              {places.map(([place, placeName]) => {
                const id = \`\${matter} \${place}\`;
                return (
                  <TableCell key={place}>
                    <Switch
                      size="small"
                      style={{ marginInline: "auto" }}
                      label={\`\${name}, \${placeName}\`}
                      disabled={id === "signIn mail"}
                      checked={on.includes(id)}
                      onCheckedChange={(checked) =>
                        setOn((now) =>
                          checked
                            ? [...now, id]
                            : now.filter((each) => each !== id),
                        )
                      }
                    />
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <FormControlLabel
        control={<Switch checked={isQuiet} onCheckedChange={setIsQuiet} />}
        description="Aucune notification mobile de 18:00 à 09:00"
        controlAtEnd
      >
        Silence hors des heures de travail
      </FormControlLabel>
    </Card>
  );
}`,"before-the-list":`import { Bell } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function BeforeTheList() {
  const [state, setState] = useState("empty");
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
          { value: "failed", label: "Erreur" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 480, maxWidth: "100%", minHeight: 280 }}>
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
              title="Impossible de charger les notifications"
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
              Vérifiez votre connexion et réessayez.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={Bell}
              title="Aucune notification pour le moment"
              description="Lorsqu’un collègue vous mentionnera ou attendra votre réponse, cela s’affichera ici."
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};