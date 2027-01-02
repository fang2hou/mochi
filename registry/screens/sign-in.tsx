"use client";

import {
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
import { Button } from "@/registry/mochi/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/mochi/ui/card";
import { CodeInput } from "@/registry/mochi/ui/code-input";
import { ContentTransition } from "@/registry/mochi/ui/content-transition";
import { EmptyState } from "@/registry/mochi/ui/empty-state";
import { FeedbackButton, useFeedback } from "@/registry/mochi/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "@/registry/mochi/ui/field";
import { Form, FormSubmit } from "@/registry/mochi/ui/form";
import { Icon } from "@/registry/mochi/ui/icon";
import { Input } from "@/registry/mochi/ui/input";
import { Notice } from "@/registry/mochi/ui/notice";
import {
  CenteredPage,
  Page,
  PageBody,
  PageColumn,
} from "@/registry/mochi/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "@/registry/mochi/ui/page-header";
import { Progress } from "@/registry/mochi/ui/progress";
import { ScrollArea } from "@/registry/mochi/ui/scroll-area";
import { Separator } from "@/registry/mochi/ui/separator";
import { StateSign } from "@/registry/mochi/ui/state-sign";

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
        <CardTitle>Sign in</CardTitle>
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
            /^\S+@\S+\.\S+$/.test(String(mail).trim())
              ? null
              : "Enter a valid email address"
          }
        >
          <FieldLabel>Email address</FieldLabel>
          <Input
            size="large"
            autoComplete="email webauthn"
            inputMode="email"
            placeholder="maya@example.com"
            defaultValue={start}
          />
          <FieldMessage />
        </Field>
        <FormSubmit>Continue</FormSubmit>
      </Form>
      <Separator>or</Separator>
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
          Use a passkey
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
          Use company sign-in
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
      <CardHeader align="center">
        <CardTitle>Check your email</CardTitle>
        <CardDescription style={{ overflowWrap: "anywhere" }}>
          We sent a code to
          <br />
          {address}
        </CardDescription>
      </CardHeader>
      {isLocked ? (
        <Notice tone="warning" title="Too many tries">
          You can enter a code again at 10:45 AM.
        </Notice>
      ) : (
        <Field
          align="center"
          invalid={problem === "wrong" || problem === "expired"}
        >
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
                ? "That code isn’t right"
                : problem === "expired"
                  ? "This code has expired"
                  : undefined
            }
          />
        </Field>
      )}
      {problem === "offline" && (
        <Notice tone="danger" title="No connection">
          Your code is still valid.
        </Notice>
      )}
      <div style={{ ...column, gap: "var(--space-4)" }}>
        {isLocked ? (
          <Button
            tone="primary"
            leading={<Icon icon={KeyRound} />}
            onClick={onSignedIn}
          >
            Use a passkey
          </Button>
        ) : problem === "expired" ? (
          <FeedbackButton type="submit" tone="primary" feedback={state}>
            Send a new code
          </FeedbackButton>
        ) : (
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={code.length < 6 || problem === "wrong"}
          >
            {problem === "offline" ? "Try again" : "Sign in"}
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
            Change address
          </Button>
          {problem !== "expired" && !isLocked && (
            <Button
              tone="ghost"
              className="ui-tabular"
              disabled={seconds > 0 || state !== "idle"}
              onClick={sendAgain}
            >
              {seconds > 0 ? `New code in ${seconds} s` : "Send a new code"}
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
        <span role="img" aria-label="Done" style={{ display: "flex" }}>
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
      title: "Add a photo",
      why: "So people recognize you",
      action: "Add",
    },
    {
      id: "invite",
      icon: UsersRound,
      title: "Invite your team",
      why: "Share what you’re working on",
      action: "Invite",
    },
    {
      id: "calendar",
      icon: CalendarDays,
      title: "Connect your calendar",
      why: "See meetings next to your tasks",
      action: "Connect",
    },
    {
      id: "project",
      icon: FolderPlus,
      title: "Create your first project",
      why: "Start empty or from a template",
      action: "Create",
    },
  ];
  const next = steps.find(({ id }) => !done.includes(id));
  const isOver = isLeft || next === undefined;
  return (
    <Page>
      <PageHeader>
        <PageTitle title="Welcome, Maya" />
        <PageHeaderActions>
          {!isOver && (
            <Button tone="ghost" onClick={() => setLeft(true)}>
              Do this later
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
                      next === undefined ? "You’re all set" : "Welcome, Maya"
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
                          Start over
                        </Button>
                        <FeedbackButton
                          tone="primary"
                          feedback={opening.state}
                          onClick={() => void opening.run(() => answer(1200))}
                        >
                          Open the app
                        </FeedbackButton>
                      </>
                    }
                  />
                ) : (
                  <div style={{ ...column, gap: "var(--space-10)" }}>
                    <div style={{ ...column, gap: "var(--space-4)" }}>
                      <span className="ui-tabular">
                        {`${done.length} of ${steps.length} done`}
                      </span>
                      <Progress
                        label={`${done.length} of ${steps.length} done`}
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

const screen = { display: "grid", width: "100%", height: "100dvh" } as const;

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
}
