var e={texts:{examplePage:`Page de présentation`,exampleOutcomes:`Issues de l’inscription`,name:`Small Hours`,menu:`Navigation principale`,how:`Fonctionnement`,prices:`Tarifs`,questions:`Questions`,headline:`Vos reçus, triés au réveil`,lead:`Prenez une photo avant de dormir. Durant la nuit, chaque reçu retrouve son paiement et son projet.`,start:`Essayer gratuitement`,seeHow:`Voir le fonctionnement`,greeting:`Bonjour`,overnight:`46 reçus triés cette nuit`,twoLeft:`2 questions`,oneLeft:`1 question`,noneLeft:`Tout est trié`,taxi:`Taxi, 22 h 40`,whichProject:`Quel projet ?`,officeMove:`Déménagement`,springFair:`Salon de printemps`,dinner:`Dîner pour quatre`,whoCame:`Qui était présent ?`,clients:`Clients`,colleagues:`Collègues`,train:`Train pour le salon`,hotel:`Hôtel, 2 nuits`,paint:`Peinture et pinceaux`,send:`Envoyer en comptabilité`,sent:`Envoyé en comptabilité`,evening:`Le soir`,eveningText:`Photographiez vos reçus dès que vous les retrouvez. Même froissés, ils passent.`,night:`La nuit`,nightText:`Chaque reçu est lu puis rapproché de votre carte et de votre agenda.`,morning:`Le matin`,morningText:`Il ne reste que deux ou trois questions. Répondez-y le temps d’un café.`,fact1:e=>`${e} min`,fact1Text:`par jour pour toutes vos notes de frais`,fact2:e=>`${e}`,fact2Text:`devises au taux du jour`,fact3:e=>`${e} ans`,fact3Text:`de conservation pour chaque photo`,question1:`Que se passe-t-il si un reçu est illisible ?`,answer1:`La question vous est posée le matin. Rien n’est deviné.`,question2:`Qui peut voir mes reçus ?`,answer2:`Uniquement vous et les personnes que vous invitez. Les photos sont chiffrées et ne servent à rien d’autre.`,question3:`Est-ce compatible avec mon logiciel comptable ?`,answer3:`Oui. Les reçus s’exportent dans un fichier lisible par les logiciels courants, ou s’envoient par e-mail à votre comptable.`,question4:`Que se passe-t-il après l’essai ?`,answer4:`Rien, tant que vous ne choisissez pas d’offre. Vous pouvez toujours télécharger tout ce que vous avez ajouté.`,lastCall:`Essayez dès ce soir`,trial:`14 jours gratuits, sans carte bancaire`,perPerson:`par personne par mois`,startTitle:`Essayer gratuitement`,email:`E-mail professionnel`,emailHint:`camille@example.com`,emailWrong:`Saisissez une adresse comme camille@example.com`,sendLink:`Envoyer le lien`,sentTitle:`Vérifiez votre boîte mail`,sentText:e=>`Le lien envoyé à ${e} est valable une heure.`,knownTitle:`Vous avez déjà un compte`,knownText:e=>`Nous avons envoyé un lien de connexion à ${e}.`,failedTitle:`Le lien n’a pas pu être envoyé`,failedText:`Votre adresse est conservée. Veuillez réessayer.`,tryAgain:`Réessayer`,done:`Terminé`,outcome:`Résultat`,outcomeSent:`Envoyé`,outcomeKnown:`Existant`,outcomeFailed:`Échec`,currency:`EUR`,rate:1},code:{"landing-page":`import {
  BedDouble,
  Brush,
  CarTaxiFront,
  type LucideIcon,
  TrainFront,
  UtensilsCrossed,
} from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardDescription, CardMedia, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { DrawnCheck, FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { InlineMeta } from "./ui/metadata";
import { formatMoney } from "./ui/money-format";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "./ui/navigation-menu";
import { Notice } from "./ui/notice";
import { Page } from "./ui/page";
import { Price } from "./ui/price";
import { ScrollArea } from "./ui/scroll-area";
import { useUiLocale } from "./ui/ui-text";
import { useNarrow } from "./ui/use-narrow";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-title)",
  lineHeight: "var(--leading-title)",
  textAlign: "center",
} as const;

const quiet = {
  margin: 0,
  color: "var(--color-text-2)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

interface Receipt {
  readonly id: string;
  readonly icon: LucideIcon;
  readonly name: string;
  readonly amount: number;
  readonly project?: string;
  readonly question?: string;
  readonly choices?: readonly string[];
}

function useReceipts(): readonly Receipt[] {
  return [
    {
      id: "taxi",
      icon: CarTaxiFront,
      name: "Taxi, 22 h 40",
      amount: 38,
      question: "Quel projet ?",
      choices: ["Déménagement", "Salon de printemps"],
    },
    {
      id: "dinner",
      icon: UtensilsCrossed,
      name: "Dîner pour quatre",
      amount: 164,
      question: "Qui était présent ?",
      choices: ["Clients", "Collègues"],
    },
    {
      id: "train",
      icon: TrainFront,
      name: "Train pour le salon",
      amount: 72,
      project: "Salon de printemps",
    },
    {
      id: "hotel",
      icon: BedDouble,
      name: "Hôtel, 2 nuits",
      amount: 286,
      project: "Salon de printemps",
    },
    {
      id: "paint",
      icon: Brush,
      name: "Peinture et pinceaux",
      amount: 54,
      project: "Déménagement",
    },
  ];
}

function Morning() {
  const locale = useUiLocale();
  const receipts = useReceipts();
  const [answers, setAnswers] = useState<Readonly<Record<string, string>>>({});
  const [isSent, setIsSent] = useState(false);
  const { state, run } = useFeedback();
  const open = receipts.filter(
    ({ id, project }) => (project ?? answers[id]) === undefined,
  ).length;
  return (
    <Card style={{ width: "100%", boxShadow: "var(--shadow-popover)" }}>
      <div style={{ display: "grid", gap: "var(--space-2)" }}>
        <strong
          style={{
            color: "var(--color-text-strong)",
            fontSize: "var(--text-title)",
            lineHeight: "var(--leading-title)",
          }}
        >
          Bonjour
        </strong>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "var(--space-2) var(--space-6)",
          }}
        >
          <span style={{ ...quiet, fontSize: "var(--text-note)" }}>
            46 reçus triés cette nuit
          </span>
          <Badge tone={open === 0 ? "success" : "warning"}>
            {open === 0
              ? "Tout est trié"
              : open === 1
                ? "1 question"
                : "2 questions"}
          </Badge>
        </div>
      </div>
      <List divided style={{ marginInline: "calc(var(--space-8) * -1)" }}>
        {receipts.map(({ id, icon, name, amount, project, ...ask }) => {
          const answer = project ?? answers[id];
          const sum = formatMoney(amount * 1, {
            currency: "EUR",
            locale,
            short: true,
          });
          return (
            <ListItem key={id}>
              <ListRow render={<div />}>
                <Icon icon={icon} sign />
                <ListText
                  title={name}
                  description={
                    <InlineMeta items={[sum, answer ?? ask.question]} uniform />
                  }
                  status={
                    answer === undefined ? (
                      <span
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "var(--group-gap)",
                        }}
                      >
                        {ask.choices?.map((choice) => (
                          <Button
                            key={choice}
                            tone="secondary"
                            size="compact"
                            onClick={() =>
                              setAnswers({ ...answers, [id]: choice })
                            }
                          >
                            {choice}
                          </Button>
                        ))}
                      </span>
                    ) : (
                      <DrawnCheck
                        style={{ color: "var(--color-success-sign)" }}
                      />
                    )
                  }
                />
              </ListRow>
            </ListItem>
          );
        })}
      </List>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <FeedbackButton
          tone="secondary"
          feedback={state}
          disabled={open > 0 || isSent}
          onClick={() =>
            void run(async () => {
              await new Promise((resolve) => {
                window.setTimeout(resolve, 1200);
              });
              setIsSent(true);
            })
          }
        >
          {isSent ? "Envoyé en comptabilité" : "Envoyer en comptabilité"}
        </FeedbackButton>
      </div>
    </Card>
  );
}

interface WindowProps {
  readonly time: "evening" | "night" | "morning";
}

function Window({ time }: WindowProps) {
  const sky = { evening: "#e8a87c", night: "#2f3b55", morning: "#cfe3e2" }[
    time
  ];
  const wall = { evening: "#7b4b3a", night: "#1d2536", morning: "#f3ead9" }[
    time
  ];
  const frame = { evening: "#5c372b", night: "#141a27", morning: "#d9c7a6" }[
    time
  ];
  const paper = { evening: "#fbeeda", night: "#c9d0dd", morning: "#fffdf8" }[
    time
  ];
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="200" fill={wall} />
      <rect x="76" y="18" width="168" height="112" rx="6" fill={frame} />
      <rect x="84" y="26" width="152" height="96" rx="2" fill={sky} />
      {time === "evening" && (
        <path fill="#f6d68c" d="M96 122a26 26 0 0 1 52 0Z" />
      )}
      {time === "night" && (
        <>
          <path
            fill="#f3e6bf"
            d="M203 36a15 15 0 1 0 13 24 17 17 0 0 1-13-24Z"
          />
          <g fill="#f3e6bf">
            <circle cx="106" cy="48" r="1.8" />
            <circle cx="132" cy="64" r="1.8" />
            <circle cx="146" cy="40" r="1.8" />
            <circle cx="112" cy="98" r="1.8" />
          </g>
        </>
      )}
      {time === "morning" && <circle cx="198" cy="51" r="15" fill="#f4c95d" />}
      <path
        fill={sky}
        stroke={frame}
        strokeWidth="6"
        d="M160 24v100M82 78h156"
      />
      <rect y="164" width="320" height="36" fill={frame} />
      {time === "evening" && (
        <g fill={paper} stroke={frame} strokeWidth="1.5">
          <path d="m108 150 30-9 5 20-30 7Z" />
          <path d="m150 138 24 6-6 22-24-6Z" />
          <path d="m178 152 32-6 3 17-32 5Z" />
          <path d="m132 154 28 2-2 12-28-1Z" />
          <path d="m196 134 18 12-9 14-18-11Z" />
        </g>
      )}
      {time === "night" && (
        <g fill={paper} stroke={frame} strokeWidth="1.5">
          <path d="m104 152 28-7 4 16-28 6Z" />
          <path d="m126 156 24 1-1 10-24-1Z" />
          <path d="M184 160h44v7h-44ZM184 153h44v7h-44ZM184 146h44v7h-44Z" />
        </g>
      )}
      {time === "morning" && (
        <>
          <g fill={paper} stroke={frame} strokeWidth="1.5">
            <path d="M176 160h50v7h-50ZM176 153h50v7h-50ZM176 146h50v7h-50ZM176 139h50v7h-50ZM176 132h50v7h-50Z" />
          </g>
          <path
            fill="none"
            stroke="#c96f4a"
            strokeWidth="5"
            d="M126 145h8a7 7 0 0 1 0 14h-8"
          />
          <path
            fill="#c96f4a"
            d="M98 138h30v18a11 11 0 0 1-11 11h-8a11 11 0 0 1-11-11Z"
          />
        </>
      )}
    </svg>
  );
}

interface FactProps {
  readonly figure: string;
  readonly children: ReactNode;
}

function Fact({ figure, children }: FactProps) {
  return (
    <div
      style={{
        display: "grid",
        alignContent: "start",
        justifyItems: "center",
        gap: "var(--space-2)",
      }}
    >
      <dt
        style={{
          order: 1,
          maxWidth: 200,
          textWrap: "var(--centered-wrap)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          lineHeight: "var(--leading-note)",
        }}
      >
        {children}
      </dt>
      <dd
        style={{
          margin: 0,
          color: "var(--color-text-strong)",
          fontSize: "var(--text-figure)",
          lineHeight: "var(--leading-figure)",
          fontWeight: 700,
        }}
      >
        {figure}
      </dd>
    </div>
  );
}

type Outcome = "sent" | "known" | "failed";

function register(email: string): Promise<Outcome> {
  return new Promise((resolve) => {
    window.setTimeout(
      () => resolve(email.startsWith("maya@") ? "known" : "sent"),
      1200,
    );
  });
}

interface AnswerProps {
  readonly outcome: Outcome;
  readonly email: string;
}

function Answer({ outcome, email }: AnswerProps) {
  if (outcome === "failed")
    return (
      <Notice tone="danger" title="Le lien n’a pas pu être envoyé">
        Votre adresse est conservée. Veuillez réessayer.
      </Notice>
    );
  return outcome === "known" ? (
    <Notice title="Vous avez déjà un compte">{\`Nous avons envoy\\xE9 un lien de connexion \\xE0 \${email}.\`}</Notice>
  ) : (
    <Notice tone="success" title="Vérifiez votre boîte mail">
      {\`Le lien envoy\\xE9 \\xE0 \${email} est valable une heure.\`}
    </Notice>
  );
}

interface EmailFieldProps {
  readonly value: string;
  readonly isWrong: boolean;
  readonly onValueChange: (value: string) => void;
}

function EmailField({ value, isWrong, onValueChange }: EmailFieldProps) {
  return (
    <Field invalid={isWrong}>
      <FieldLabel>E-mail professionnel</FieldLabel>
      <Input
        type="email"
        autoComplete="email"
        placeholder="camille@example.com"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      />
      <FieldMessage
        error={
          isWrong
            ? "Saisissez une adresse comme camille@example.com"
            : undefined
        }
      />
    </Field>
  );
}

interface StartDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

function StartDialog({ open, onOpenChange }: StartDialogProps) {
  const { state, run } = useFeedback();
  const [email, setEmail] = useState("");
  const [isWrong, setIsWrong] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>();
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen) setOutcome(undefined);
      }}
    >
      <DialogContent size="small">
        <form
          noValidate
          style={{ display: "contents" }}
          onSubmit={(event) => {
            event.preventDefault();
            if (!/^\\S+@\\S+\\.\\S+$/.test(email)) {
              setIsWrong(true);
              return;
            }
            void run(async () => {
              setOutcome(await register(email));
            });
          }}
        >
          <DialogHeader>
            <DialogTitle>Essayer gratuitement</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody>
            <ContentTransition value={outcome ?? "ask"}>
              {outcome === undefined ? (
                <EmailField
                  value={email}
                  isWrong={isWrong}
                  onValueChange={(next) => {
                    setEmail(next);
                    setIsWrong(false);
                  }}
                />
              ) : (
                <Answer outcome={outcome} email={email} />
              )}
            </ContentTransition>
          </DialogBody>
          <DialogFooter>
            {outcome === undefined ? (
              <FeedbackButton type="submit" tone="primary" feedback={state}>
                Envoyer le lien
              </FeedbackButton>
            ) : (
              <Button tone="primary" onClick={() => onOpenChange(false)}>
                Terminé
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function LandingPage() {
  const isPhone = useNarrow(600);
  const [isStarting, setIsStarting] = useState(false);
  const how = useRef<HTMLElement>(null);
  const questions = useRef<HTMLElement>(null);
  const prices = useRef<HTMLElement>(null);
  const goTo = (section: typeof how) =>
    section.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const start = () => setIsStarting(true);
  const section = {
    ...column,
    gap: "var(--space-12)",
    scrollMarginTop: "var(--space-8)",
  } as const;
  return (
    <div style={{ height: 760 }}>
      <Page>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-8)",
            padding: "var(--space-6) var(--space-8)",
          }}
        >
          <strong
            style={{
              color: "var(--color-text-strong)",
              fontSize: "var(--text-subtitle)",
              lineHeight: "var(--leading-subtitle)",
              whiteSpace: "nowrap",
            }}
          >
            Small Hours
          </strong>
          <NavigationMenu
            label="Navigation principale"
            align="end"
            style={{ textAlign: isPhone ? "end" : undefined }}
          >
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(how)}
                >
                  Fonctionnement
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(questions)}
                >
                  Questions
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  render={<button type="button" />}
                  onClick={() => goTo(prices)}
                >
                  Tarifs
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </header>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              gap: isPhone ? 56 : 72,
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-16) 0 var(--space-16) var(--space-8)",
            }}
          >
            <section
              style={{
                ...column,
                alignItems: "center",
                gap: "var(--space-12)",
                textAlign: "center",
              }}
            >
              <h2
                style={{
                  maxWidth: 560,
                  margin: 0,
                  color: "var(--color-text-strong)",
                  fontSize: \`calc(var(--text-figure) * \${isPhone ? 1.15 : 1.6})\`,
                  lineHeight: 1.2,
                  textWrap: "balance",
                }}
              >
                Vos reçus, triés au réveil
              </h2>
              <p
                style={{
                  ...quiet,
                  maxWidth: 440,
                  fontSize: "var(--text-lead)",
                  lineHeight: "var(--leading-title)",
                  textWrap: "var(--centered-wrap)",
                }}
              >
                Prenez une photo avant de dormir. Durant la nuit, chaque reçu
                retrouve son paiement et son projet.
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "var(--group-gap)",
                }}
              >
                <Button tone="primary" onClick={start}>
                  Essayer gratuitement
                </Button>
                <Button tone="ghost" onClick={() => goTo(how)}>
                  Voir le fonctionnement
                </Button>
              </div>
              <div
                style={{
                  width: "100%",
                  maxWidth: 600,
                  marginTop: "var(--space-8)",
                  textAlign: "start",
                }}
              >
                <Morning />
              </div>
            </section>
            <section ref={how} style={section}>
              <h3 style={heading}>Fonctionnement</h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: \`repeat(\${isPhone ? 1 : 3}, minmax(0, 1fr))\`,
                  gap: "var(--space-8)",
                }}
              >
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="evening" />
                  </CardMedia>
                  <CardTitle>Le soir</CardTitle>
                  <CardDescription>
                    Photographiez vos reçus dès que vous les retrouvez. Même
                    froissés, ils passent.
                  </CardDescription>
                </Card>
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="night" />
                  </CardMedia>
                  <CardTitle>La nuit</CardTitle>
                  <CardDescription>
                    Chaque reçu est lu puis rapproché de votre carte et de votre
                    agenda.
                  </CardDescription>
                </Card>
                <Card>
                  <CardMedia ratio={8 / 5}>
                    <Window time="morning" />
                  </CardMedia>
                  <CardTitle>Le matin</CardTitle>
                  <CardDescription>
                    Il ne reste que deux ou trois questions. Répondez-y le temps
                    d’un café.
                  </CardDescription>
                </Card>
              </div>
              <dl
                style={{
                  display: "grid",
                  gridTemplateColumns: \`repeat(\${isPhone ? 1 : 3}, minmax(0, 1fr))\`,
                  gap: "var(--space-12) var(--space-8)",
                  margin: "var(--space-8) 0 0",
                  textAlign: "center",
                }}
              >
                <Fact figure="4 min">
                  par jour pour toutes vos notes de frais
                </Fact>
                <Fact figure="31">devises au taux du jour</Fact>
                <Fact figure="10 ans">de conservation pour chaque photo</Fact>
              </dl>
            </section>
            <section ref={questions} style={section}>
              <h3 style={heading}>Questions</h3>
              <Card
                style={{ width: "100%", maxWidth: 600, marginInline: "auto" }}
              >
                <Accordion variant="lines">
                  <AccordionItem value="unreadable">
                    <AccordionTrigger>
                      Que se passe-t-il si un reçu est illisible ?
                    </AccordionTrigger>
                    <AccordionPanel>
                      La question vous est posée le matin. Rien n’est deviné.
                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="privacy">
                    <AccordionTrigger>
                      Qui peut voir mes reçus ?
                    </AccordionTrigger>
                    <AccordionPanel>
                      Uniquement vous et les personnes que vous invitez. Les
                      photos sont chiffrées et ne servent à rien d’autre.
                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="software">
                    <AccordionTrigger>
                      Est-ce compatible avec mon logiciel comptable ?
                    </AccordionTrigger>
                    <AccordionPanel>
                      Oui. Les reçus s’exportent dans un fichier lisible par les
                      logiciels courants, ou s’envoient par e-mail à votre
                      comptable.
                    </AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="after">
                    <AccordionTrigger>
                      Que se passe-t-il après l’essai ?
                    </AccordionTrigger>
                    <AccordionPanel>
                      Rien, tant que vous ne choisissez pas d’offre. Vous pouvez
                      toujours télécharger tout ce que vous avez ajouté.
                    </AccordionPanel>
                  </AccordionItem>
                </Accordion>
              </Card>
            </section>
            <section ref={prices}>
              <Card
                tone="accent"
                outlined
                className="ui-gold-ground"
                style={{
                  alignItems: "center",
                  gap: "var(--space-8)",
                  paddingBlock: 48,
                  textAlign: "center",
                }}
              >
                <h3 style={{ ...heading, fontSize: "var(--text-page)" }}>
                  Essayez dès ce soir
                </h3>
                <div style={{ display: "grid", justifyItems: "center" }}>
                  <Price
                    size="large"
                    amount={9 * 1}
                    currency="EUR"
                    per="par personne par mois"
                  />
                  <p style={{ ...quiet, textWrap: "var(--centered-wrap)" }}>
                    14 jours gratuits, sans carte bancaire
                  </p>
                </div>
                <Button tone="surface" onClick={start}>
                  Essayer gratuitement
                </Button>
              </Card>
            </section>
          </main>
        </ScrollArea>
      </Page>
      <StartDialog open={isStarting} onOpenChange={setIsStarting} />
    </div>
  );
}`,"sign-up-outcomes":`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardFooter, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

type Outcome = "sent" | "known" | "failed";

interface AnswerProps {
  readonly outcome: Outcome;
  readonly email: string;
}

function Answer({ outcome, email }: AnswerProps) {
  if (outcome === "failed")
    return (
      <Notice tone="danger" title="Le lien n’a pas pu être envoyé">
        Votre adresse est conservée. Veuillez réessayer.
      </Notice>
    );
  return outcome === "known" ? (
    <Notice title="Vous avez déjà un compte">{\`Nous avons envoy\\xE9 un lien de connexion \\xE0 \${email}.\`}</Notice>
  ) : (
    <Notice tone="success" title="Vérifiez votre boîte mail">
      {\`Le lien envoy\\xE9 \\xE0 \${email} est valable une heure.\`}
    </Notice>
  );
}

export function SignUpOutcomes() {
  const [outcome, setOutcome] = useState<Outcome>("sent");
  return (
    <div style={{ ...column, alignItems: "center", width: 420 }}>
      <SegmentedControl
        label="Résultat"
        options={[
          { value: "sent", label: "Envoyé" },
          { value: "known", label: "Existant" },
          { value: "failed", label: "Échec" },
        ]}
        value={outcome}
        onValueChange={setOutcome}
      />
      <Card size="large" style={{ width: "100%" }}>
        <CardTitle>Essayer gratuitement</CardTitle>
        <ContentTransition value={outcome}>
          <Answer outcome={outcome} email="camille@example.com" />
        </ContentTransition>
        <CardFooter>
          <Button
            tone="primary"
            onClick={() => setOutcome(outcome === "failed" ? "sent" : "known")}
          >
            {outcome === "failed" ? "Réessayer" : "Terminé"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}`}};export{e as default};