var e={texts:{exampleSignIn:`Connexion avec un code`,exampleSteps:`Premiers pas`,exampleStates:`Quand le code ne fonctionne pas`,title:`Connexion`,mail:`Adresse e-mail`,mailWrong:`Saisissez une adresse comme camille@example.com`,next:`Continuer`,or:`ou`,passkey:`Utiliser une clé d’accès`,company:`Connexion d’entreprise`,checkMail:`Vérifiez votre boîte mail`,sentTo:e=>`Nous avons envoyé un code à ${e}.`,otherAddress:`Changer d’adresse`,code:`Code`,signIn:`Connexion`,sendAgain:`Renvoyer un code`,sendAgainIn:e=>`Nouveau code dans ${e} s`,wrong:`Ce code est incorrect. Vérifiez le dernier e-mail reçu.`,expired:`Ce code a expiré.`,lockedTitle:`Trop de tentatives`,lockedText:`Vous pourrez saisir un code à nouveau à 10\xA0h\xA045.`,offlineTitle:`Aucune connexion`,offlineText:`Votre code reste valide.`,tryAgain:`Réessayer`,state:`État`,stateWrong:`Faux`,stateExpired:`Expiré`,stateLocked:`Bloqué`,stateOffline:`Hors ligne`,welcome:`Bienvenue, Camille`,later:`Plus tard`,progress:(e,t)=>`${e} sur ${t} terminés`,photo:`Ajouter une photo`,photoWhy:`Pour que votre équipe vous reconnaisse`,photoDo:`Ajouter`,invite:`Inviter votre équipe`,inviteWhy:`Partagez vos travaux en cours`,inviteDo:`Inviter`,calendar:`Connecter votre calendrier`,calendarWhy:`Affichez vos réunions à côté de vos tâches`,calendarDo:`Connecter`,project:`Créer votre premier projet`,projectWhy:`Partez de zéro ou d’un modèle`,projectDo:`Créer`,finished:`Terminé`,allDone:`Tout est prêt`,openApp:`Ouvrir l’application`,startOver:`Recommencer`,myMail:`camille@example.com`},code:{"sign-in-with-code":`import {
  Building2,
  CalendarDays,
  Camera,
  FolderPlus,
  KeyRound,
  type LucideIcon,
  PartyPopper,
  UsersRound,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { CodeInput } from "./ui/code-input";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormSubmit } from "./ui/form";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Notice } from "./ui/notice";
import { CenteredPage, Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Progress } from "./ui/progress";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { StateSign } from "./ui/state-sign";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-6)",
} as const;

interface AddressStepProps {
  readonly start: string;
  readonly onSent: (address: string) => void;
  readonly onSignedIn: () => void;
}

function AddressStep({ start, onSent, onSignedIn }: AddressStepProps) {
  const passkey = useFeedback();
  const company = useFeedback();
  return (
    <div style={{ ...column, gap: "var(--space-8)" }}>
      <CardHeader>
        <CardTitle>Connexion</CardTitle>
      </CardHeader>
      <Form<{ mail: string }>
        onFormSubmit={async ({ mail }) => {
          await answer(900);
          onSent(mail.trim());
        }}
      >
        <Field
          name="mail"
          validate={(mail) =>
            /^\\S+@\\S+\\.\\S+$/.test(String(mail).trim())
              ? null
              : "Saisissez une adresse comme camille@example.com"
          }
        >
          <FieldLabel>Adresse e-mail</FieldLabel>
          <Input
            size="large"
            autoComplete="email webauthn"
            inputMode="email"
            placeholder="camille@example.com"
            defaultValue={start}
          />
          <FieldMessage />
        </Field>
        <FormSubmit>Continuer</FormSubmit>
      </Form>
      <Separator>ou</Separator>
      <div style={{ ...column, gap: "var(--space-4)" }}>
        <FeedbackButton
          tone="secondary"
          leading={<Icon icon={KeyRound} />}
          feedback={passkey.state}
          onClick={() =>
            void passkey.run(async () => {
              await answer(1200);
              onSignedIn();
            })
          }
        >
          Utiliser une clé d’accès
        </FeedbackButton>
        <FeedbackButton
          tone="secondary"
          leading={<Icon icon={Building2} />}
          feedback={company.state}
          onClick={() =>
            void company.run(async () => {
              await answer(1200);
              onSignedIn();
            })
          }
        >
          Connexion d’entreprise
        </FeedbackButton>
      </div>
    </div>
  );
}

type Problem = "wrong" | "expired" | "locked" | "offline";

interface CodeStepProps {
  readonly address: string;
  readonly problem?: Problem;
  readonly start?: string;
  readonly onBack: () => void;
  readonly onSignedIn: () => void;
}

function CodeStep({
  address,
  problem: startProblem,
  start = "",
  onBack,
  onSignedIn,
}: CodeStepProps) {
  const [code, setCode] = useState(start);
  const [problem, setProblem] = useState(startProblem);
  const [seconds, setSeconds] = useState(startProblem === undefined ? 30 : 0);
  const { state, run } = useFeedback();
  useEffect(() => {
    if (seconds === 0) return undefined;
    const timer = window.setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  const check = (entered: string) =>
    void run(async () => {
      setProblem(undefined);
      await answer(900);
      if (entered === "000000") {
        setProblem("wrong");
        return false;
      }
      window.setTimeout(onSignedIn, 900);
      return true;
    });
  const sendAgain = () =>
    void run(async () => {
      await answer(700);
      setCode("");
      setProblem(undefined);
      setSeconds(30);
      return false;
    });
  const isLocked = problem === "locked";
  return (
    <form
      noValidate
      style={{ ...column, gap: "var(--space-8)" }}
      onSubmit={(event) => {
        event.preventDefault();
        if (problem === "expired") sendAgain();
        else if (code.length === 6) check(code);
      }}
    >
      <CardHeader>
        <CardTitle>Vérifiez votre boîte mail</CardTitle>
        <CardDescription style={{ overflowWrap: "anywhere" }}>
          {\`Nous avons envoy\\xE9 un code \\xE0 \${address}.\`}
        </CardDescription>
      </CardHeader>
      {isLocked ? (
        <Notice tone="warning" title="Trop de tentatives">
          Vous pourrez saisir un code à nouveau à 10\xA0h\xA045.
        </Notice>
      ) : (
        <Field invalid={problem === "wrong" || problem === "expired"}>
          <CodeInput
            autoFocus={startProblem === undefined}
            label="Code"
            value={code}
            onValueChange={(next) => {
              setCode(next);
              setProblem(undefined);
            }}
            onValueComplete={check}
            invalid={problem === "wrong" || problem === "expired"}
            feedback={state}
          />
          <FieldMessage
            error={
              problem === "wrong"
                ? "Ce code est incorrect. Vérifiez le dernier e-mail reçu."
                : problem === "expired"
                  ? "Ce code a expiré."
                  : undefined
            }
          />
        </Field>
      )}
      {problem === "offline" && (
        <Notice tone="danger" title="Aucune connexion">
          Votre code reste valide.
        </Notice>
      )}
      <div style={{ ...column, gap: "var(--space-4)" }}>
        {isLocked ? (
          <Button
            tone="primary"
            leading={<Icon icon={KeyRound} />}
            onClick={onSignedIn}
          >
            Utiliser une clé d’accès
          </Button>
        ) : problem === "expired" ? (
          <FeedbackButton type="submit" tone="primary" feedback={state}>
            Renvoyer un code
          </FeedbackButton>
        ) : (
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={code.length < 6 || problem === "wrong"}
          >
            {problem === "offline" ? "Réessayer" : "Connexion"}
          </FeedbackButton>
        )}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 156px), 1fr))",
            gap: "var(--space-4)",
          }}
        >
          <Button tone="ghost" onClick={onBack}>
            Changer d’adresse
          </Button>
          {problem !== "expired" && !isLocked && (
            <Button
              tone="ghost"
              className="ui-tabular"
              disabled={seconds > 0 || state !== "idle"}
              onClick={sendAgain}
            >
              {seconds > 0
                ? \`Nouveau code dans \${seconds} s\`
                : "Renvoyer un code"}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}

interface StepRowProps {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly why: string;
  readonly action: string;
  readonly isNext: boolean;
  readonly isDone: boolean;
  readonly onDone: () => void;
}

function StepRow({
  icon,
  title,
  why,
  action,
  isNext,
  isDone,
  onDone,
}: StepRowProps) {
  const { state, run } = useFeedback();
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        minHeight: 44,
      }}
    >
      <Icon icon={icon} sign />
      <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
        <strong style={{ display: "block" }}>{title}</strong>
        <span
          style={{
            display: "block",
            color: "var(--color-text-2)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          {why}
        </span>
      </span>
      {isDone ? (
        <span role="img" aria-label="Terminé" style={{ display: "flex" }}>
          <StateSign tone="success" size={20} />
        </span>
      ) : (
        <FeedbackButton
          size="small"
          tone={isNext ? "primary" : "secondary"}
          feedback={state}
          style={{ minWidth: 92 }}
          onClick={() =>
            void run(async () => {
              await answer(1000);
              window.setTimeout(onDone, 700);
              return true;
            })
          }
        >
          {action}
        </FeedbackButton>
      )}
    </li>
  );
}

interface ChecklistProps {
  readonly start: readonly string[];
}

function Checklist({ start }: ChecklistProps) {
  const [done, setDone] = useState(start);
  const [isLeft, setLeft] = useState(false);
  const opening = useFeedback();
  const steps = [
    {
      id: "photo",
      icon: Camera,
      title: "Ajouter une photo",
      why: "Pour que votre équipe vous reconnaisse",
      action: "Ajouter",
    },
    {
      id: "invite",
      icon: UsersRound,
      title: "Inviter votre équipe",
      why: "Partagez vos travaux en cours",
      action: "Inviter",
    },
    {
      id: "calendar",
      icon: CalendarDays,
      title: "Connecter votre calendrier",
      why: "Affichez vos réunions à côté de vos tâches",
      action: "Connecter",
    },
    {
      id: "project",
      icon: FolderPlus,
      title: "Créer votre premier projet",
      why: "Partez de zéro ou d’un modèle",
      action: "Créer",
    },
  ];
  const next = steps.find(({ id }) => !done.includes(id));
  const isOver = isLeft || next === undefined;
  return (
    <Page>
      <PageHeader>
        <PageTitle title="Bienvenue, Camille" />
        <PageHeaderActions>
          {!isOver && (
            <Button tone="ghost" onClick={() => setLeft(true)}>
              Plus tard
            </Button>
          )}
        </PageHeaderActions>
      </PageHeader>
      <PageBody columns="minmax(0, 560px)" style={{ justifyContent: "center" }}>
        <ScrollArea>
          <PageColumn>
            <Card>
              <ContentTransition value={isOver}>
                {isOver ? (
                  <EmptyState
                    icon={PartyPopper}
                    title={
                      next === undefined
                        ? "Tout est prêt"
                        : "Bienvenue, Camille"
                    }
                    actions={
                      <>
                        <Button
                          tone="ghost"
                          onClick={() => {
                            setLeft(false);
                            setDone(start);
                          }}
                        >
                          Recommencer
                        </Button>
                        <FeedbackButton
                          tone="primary"
                          feedback={opening.state}
                          onClick={() => void opening.run(() => answer(1200))}
                        >
                          Ouvrir l’application
                        </FeedbackButton>
                      </>
                    }
                  />
                ) : (
                  <div style={{ ...column, gap: "var(--space-10)" }}>
                    <div style={{ ...column, gap: "var(--space-4)" }}>
                      <span className="ui-tabular">
                        {\`\${done.length} sur \${steps.length} termin\\xE9s\`}
                      </span>
                      <Progress
                        label={\`\${done.length} sur \${steps.length} termin\\xE9s\`}
                        value={done.length}
                        max={steps.length}
                      />
                    </div>
                    <ul
                      style={{
                        ...column,
                        gap: "var(--space-8)",
                        margin: 0,
                        padding: 0,
                        listStyle: "none",
                      }}
                    >
                      {steps.map(({ id, ...step }) => (
                        <StepRow
                          key={id}
                          {...step}
                          isNext={id === next?.id}
                          isDone={done.includes(id)}
                          onDone={() => setDone((now) => [...now, id])}
                        />
                      ))}
                    </ul>
                  </div>
                )}
              </ContentTransition>
            </Card>
          </PageColumn>
        </ScrollArea>
      </PageBody>
    </Page>
  );
}

const screen = { display: "grid", width: "100%", height: 600 } as const;

const narrow = { width: "min(100%, 400px)" } as const;

function AlmostAlone({ children }: { readonly children: ReactNode }) {
  return (
    <CenteredPage>
      <Card size="large" style={narrow}>
        {children}
      </Card>
    </CenteredPage>
  );
}

export function SignInWithCode() {
  const [stage, setStage] = useState("address");
  const [address, setAddress] = useState("");
  return (
    <div style={screen}>
      {stage === "in" ? (
        <Checklist start={[]} />
      ) : (
        <AlmostAlone>
          <ContentTransition value={stage}>
            {stage === "address" ? (
              <AddressStep
                start={address}
                onSent={(next) => {
                  setAddress(next);
                  setStage("code");
                }}
                onSignedIn={() => setStage("in")}
              />
            ) : (
              <CodeStep
                address={address}
                onBack={() => setStage("address")}
                onSignedIn={() => setStage("in")}
              />
            )}
          </ContentTransition>
        </AlmostAlone>
      )}
    </div>
  );
}`,"first-steps":`import {
  CalendarDays,
  Camera,
  FolderPlus,
  type LucideIcon,
  PartyPopper,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Progress } from "./ui/progress";
import { ScrollArea } from "./ui/scroll-area";
import { StateSign } from "./ui/state-sign";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-6)",
} as const;

interface StepRowProps {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly why: string;
  readonly action: string;
  readonly isNext: boolean;
  readonly isDone: boolean;
  readonly onDone: () => void;
}

function StepRow({
  icon,
  title,
  why,
  action,
  isNext,
  isDone,
  onDone,
}: StepRowProps) {
  const { state, run } = useFeedback();
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        minHeight: 44,
      }}
    >
      <Icon icon={icon} sign />
      <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
        <strong style={{ display: "block" }}>{title}</strong>
        <span
          style={{
            display: "block",
            color: "var(--color-text-2)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          {why}
        </span>
      </span>
      {isDone ? (
        <span role="img" aria-label="Terminé" style={{ display: "flex" }}>
          <StateSign tone="success" size={20} />
        </span>
      ) : (
        <FeedbackButton
          size="small"
          tone={isNext ? "primary" : "secondary"}
          feedback={state}
          style={{ minWidth: 92 }}
          onClick={() =>
            void run(async () => {
              await answer(1000);
              window.setTimeout(onDone, 700);
              return true;
            })
          }
        >
          {action}
        </FeedbackButton>
      )}
    </li>
  );
}

interface ChecklistProps {
  readonly start: readonly string[];
}

function Checklist({ start }: ChecklistProps) {
  const [done, setDone] = useState(start);
  const [isLeft, setLeft] = useState(false);
  const opening = useFeedback();
  const steps = [
    {
      id: "photo",
      icon: Camera,
      title: "Ajouter une photo",
      why: "Pour que votre équipe vous reconnaisse",
      action: "Ajouter",
    },
    {
      id: "invite",
      icon: UsersRound,
      title: "Inviter votre équipe",
      why: "Partagez vos travaux en cours",
      action: "Inviter",
    },
    {
      id: "calendar",
      icon: CalendarDays,
      title: "Connecter votre calendrier",
      why: "Affichez vos réunions à côté de vos tâches",
      action: "Connecter",
    },
    {
      id: "project",
      icon: FolderPlus,
      title: "Créer votre premier projet",
      why: "Partez de zéro ou d’un modèle",
      action: "Créer",
    },
  ];
  const next = steps.find(({ id }) => !done.includes(id));
  const isOver = isLeft || next === undefined;
  return (
    <Page>
      <PageHeader>
        <PageTitle title="Bienvenue, Camille" />
        <PageHeaderActions>
          {!isOver && (
            <Button tone="ghost" onClick={() => setLeft(true)}>
              Plus tard
            </Button>
          )}
        </PageHeaderActions>
      </PageHeader>
      <PageBody columns="minmax(0, 560px)" style={{ justifyContent: "center" }}>
        <ScrollArea>
          <PageColumn>
            <Card>
              <ContentTransition value={isOver}>
                {isOver ? (
                  <EmptyState
                    icon={PartyPopper}
                    title={
                      next === undefined
                        ? "Tout est prêt"
                        : "Bienvenue, Camille"
                    }
                    actions={
                      <>
                        <Button
                          tone="ghost"
                          onClick={() => {
                            setLeft(false);
                            setDone(start);
                          }}
                        >
                          Recommencer
                        </Button>
                        <FeedbackButton
                          tone="primary"
                          feedback={opening.state}
                          onClick={() => void opening.run(() => answer(1200))}
                        >
                          Ouvrir l’application
                        </FeedbackButton>
                      </>
                    }
                  />
                ) : (
                  <div style={{ ...column, gap: "var(--space-10)" }}>
                    <div style={{ ...column, gap: "var(--space-4)" }}>
                      <span className="ui-tabular">
                        {\`\${done.length} sur \${steps.length} termin\\xE9s\`}
                      </span>
                      <Progress
                        label={\`\${done.length} sur \${steps.length} termin\\xE9s\`}
                        value={done.length}
                        max={steps.length}
                      />
                    </div>
                    <ul
                      style={{
                        ...column,
                        gap: "var(--space-8)",
                        margin: 0,
                        padding: 0,
                        listStyle: "none",
                      }}
                    >
                      {steps.map(({ id, ...step }) => (
                        <StepRow
                          key={id}
                          {...step}
                          isNext={id === next?.id}
                          isDone={done.includes(id)}
                          onDone={() => setDone((now) => [...now, id])}
                        />
                      ))}
                    </ul>
                  </div>
                )}
              </ContentTransition>
            </Card>
          </PageColumn>
        </ScrollArea>
      </PageBody>
    </Page>
  );
}

const screen = { display: "grid", width: "100%", height: 600 } as const;

export function FirstSteps() {
  return (
    <div style={{ ...screen, height: 620 }}>
      <Checklist start={["photo"]} />
    </div>
  );
}`,"code-problems":`import { KeyRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { CodeInput } from "./ui/code-input";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import { Notice } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-6)",
} as const;

type Problem = "wrong" | "expired" | "locked" | "offline";

interface CodeStepProps {
  readonly address: string;
  readonly problem?: Problem;
  readonly start?: string;
  readonly onBack: () => void;
  readonly onSignedIn: () => void;
}

function CodeStep({
  address,
  problem: startProblem,
  start = "",
  onBack,
  onSignedIn,
}: CodeStepProps) {
  const [code, setCode] = useState(start);
  const [problem, setProblem] = useState(startProblem);
  const [seconds, setSeconds] = useState(startProblem === undefined ? 30 : 0);
  const { state, run } = useFeedback();
  useEffect(() => {
    if (seconds === 0) return undefined;
    const timer = window.setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  const check = (entered: string) =>
    void run(async () => {
      setProblem(undefined);
      await answer(900);
      if (entered === "000000") {
        setProblem("wrong");
        return false;
      }
      window.setTimeout(onSignedIn, 900);
      return true;
    });
  const sendAgain = () =>
    void run(async () => {
      await answer(700);
      setCode("");
      setProblem(undefined);
      setSeconds(30);
      return false;
    });
  const isLocked = problem === "locked";
  return (
    <form
      noValidate
      style={{ ...column, gap: "var(--space-8)" }}
      onSubmit={(event) => {
        event.preventDefault();
        if (problem === "expired") sendAgain();
        else if (code.length === 6) check(code);
      }}
    >
      <CardHeader>
        <CardTitle>Vérifiez votre boîte mail</CardTitle>
        <CardDescription style={{ overflowWrap: "anywhere" }}>
          {\`Nous avons envoy\\xE9 un code \\xE0 \${address}.\`}
        </CardDescription>
      </CardHeader>
      {isLocked ? (
        <Notice tone="warning" title="Trop de tentatives">
          Vous pourrez saisir un code à nouveau à 10\xA0h\xA045.
        </Notice>
      ) : (
        <Field invalid={problem === "wrong" || problem === "expired"}>
          <CodeInput
            autoFocus={startProblem === undefined}
            label="Code"
            value={code}
            onValueChange={(next) => {
              setCode(next);
              setProblem(undefined);
            }}
            onValueComplete={check}
            invalid={problem === "wrong" || problem === "expired"}
            feedback={state}
          />
          <FieldMessage
            error={
              problem === "wrong"
                ? "Ce code est incorrect. Vérifiez le dernier e-mail reçu."
                : problem === "expired"
                  ? "Ce code a expiré."
                  : undefined
            }
          />
        </Field>
      )}
      {problem === "offline" && (
        <Notice tone="danger" title="Aucune connexion">
          Votre code reste valide.
        </Notice>
      )}
      <div style={{ ...column, gap: "var(--space-4)" }}>
        {isLocked ? (
          <Button
            tone="primary"
            leading={<Icon icon={KeyRound} />}
            onClick={onSignedIn}
          >
            Utiliser une clé d’accès
          </Button>
        ) : problem === "expired" ? (
          <FeedbackButton type="submit" tone="primary" feedback={state}>
            Renvoyer un code
          </FeedbackButton>
        ) : (
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={code.length < 6 || problem === "wrong"}
          >
            {problem === "offline" ? "Réessayer" : "Connexion"}
          </FeedbackButton>
        )}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 156px), 1fr))",
            gap: "var(--space-4)",
          }}
        >
          <Button tone="ghost" onClick={onBack}>
            Changer d’adresse
          </Button>
          {problem !== "expired" && !isLocked && (
            <Button
              tone="ghost"
              className="ui-tabular"
              disabled={seconds > 0 || state !== "idle"}
              onClick={sendAgain}
            >
              {seconds > 0
                ? \`Nouveau code dans \${seconds} s\`
                : "Renvoyer un code"}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}

export function CodeProblems() {
  const [problem, setProblem] = useState<Problem>("wrong");
  const [turn, setTurn] = useState(0);
  const again = () => setTurn(turn + 1);
  return (
    <div style={{ ...column, alignItems: "center", width: 400 }}>
      <SegmentedControl
        label="État"
        widths="own"
        options={[
          { value: "wrong", label: "Faux" },
          { value: "expired", label: "Expiré" },
          { value: "locked", label: "Bloqué" },
          { value: "offline", label: "Hors ligne" },
        ]}
        value={problem}
        onValueChange={setProblem}
      />
      <Card size="large" style={{ width: "100%" }}>
        <CodeStep
          key={\`\${problem} \${turn}\`}
          address="camille@example.com"
          problem={problem}
          start={problem === "locked" ? "" : "482915"}
          onBack={again}
          onSignedIn={again}
        />
      </Card>
    </div>
  );
}`}};export{e as default};