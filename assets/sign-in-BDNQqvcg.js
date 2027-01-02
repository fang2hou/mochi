var e={texts:{exampleSignIn:`驗證碼登入`,exampleSteps:`入門步驟`,exampleStates:`驗證碼無法使用時`,title:`登入`,mail:`電子郵件地址`,mailWrong:`電子郵件格式不正確`,next:`繼續`,or:`或`,passkey:`使用通行密鑰`,company:`使用企業單一登入`,checkMail:`查看你的信箱`,sentTo:`驗證碼已傳送至`,otherAddress:`更換電子郵件`,code:`驗證碼`,signIn:`登入`,sendAgain:`重新傳送驗證碼`,sendAgainIn:e=>`${e} 秒後可重傳`,wrong:`驗證碼不正確`,expired:`此驗證碼已過期`,lockedTitle:`嘗試次數過多`,lockedText:`你可以在上午 10:45 後重新輸入驗證碼。`,offlineTitle:`無網路連線`,offlineText:`你的驗證碼仍然有效。`,tryAgain:`重試`,state:`狀態`,stateWrong:`錯誤`,stateExpired:`已過期`,stateLocked:`已鎖定`,stateOffline:`無網路`,welcome:`歡迎，品妤`,later:`稍後再說`,progress:(e,t)=>`已完成 ${e} 項，共 ${t} 項`,photo:`新增頭像`,photoWhy:`讓團隊成員更容易認出你`,photoDo:`新增`,invite:`邀請團隊成員`,inviteWhy:`分享你正在進行的工作`,inviteDo:`邀請`,calendar:`連結日曆`,calendarWhy:`在任務旁查看會議行程`,calendarDo:`連結`,project:`建立第一個專案`,projectWhy:`從空白或範本開始`,projectDo:`建立`,finished:`已完成`,allDone:`一切準備就緒`,openApp:`開啟應用程式`,startOver:`重新開始`,myMail:`pinyu@example.com`},code:{"sign-in-with-code":`import {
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
        <CardTitle>登入</CardTitle>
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
              : "電子郵件格式不正確"
          }
        >
          <FieldLabel>電子郵件地址</FieldLabel>
          <Input
            size="large"
            autoComplete="email webauthn"
            inputMode="email"
            placeholder="pinyu@example.com"
            defaultValue={start}
          />
          <FieldMessage />
        </Field>
        <FormSubmit>繼續</FormSubmit>
      </Form>
      <Separator>或</Separator>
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
          使用通行密鑰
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
          使用企業單一登入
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
        <CardTitle>查看你的信箱</CardTitle>
        <CardDescription style={{ overflowWrap: "anywhere" }}>
          驗證碼已傳送至
          <br />
          {address}
        </CardDescription>
      </CardHeader>
      {isLocked ? (
        <Notice tone="warning" title="嘗試次數過多">
          你可以在上午 10:45 後重新輸入驗證碼。
        </Notice>
      ) : (
        <Field
          align="center"
          invalid={problem === "wrong" || problem === "expired"}
        >
          <CodeInput
            autoFocus={startProblem === undefined}
            label="驗證碼"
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
                ? "驗證碼不正確"
                : problem === "expired"
                  ? "此驗證碼已過期"
                  : undefined
            }
          />
        </Field>
      )}
      {problem === "offline" && (
        <Notice tone="danger" title="無網路連線">
          你的驗證碼仍然有效。
        </Notice>
      )}
      <div style={{ ...column, gap: "var(--space-4)" }}>
        {isLocked ? (
          <Button
            tone="primary"
            leading={<Icon icon={KeyRound} />}
            onClick={onSignedIn}
          >
            使用通行密鑰
          </Button>
        ) : problem === "expired" ? (
          <FeedbackButton type="submit" tone="primary" feedback={state}>
            重新傳送驗證碼
          </FeedbackButton>
        ) : (
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={code.length < 6 || problem === "wrong"}
          >
            {problem === "offline" ? "重試" : "登入"}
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
            更換電子郵件
          </Button>
          {problem !== "expired" && !isLocked && (
            <Button
              tone="ghost"
              className="ui-tabular"
              disabled={seconds > 0 || state !== "idle"}
              onClick={sendAgain}
            >
              {seconds > 0 ? \`\${seconds} 秒後可重傳\` : "重新傳送驗證碼"}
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
        <span role="img" aria-label="已完成" style={{ display: "flex" }}>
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
      title: "新增頭像",
      why: "讓團隊成員更容易認出你",
      action: "新增",
    },
    {
      id: "invite",
      icon: UsersRound,
      title: "邀請團隊成員",
      why: "分享你正在進行的工作",
      action: "邀請",
    },
    {
      id: "calendar",
      icon: CalendarDays,
      title: "連結日曆",
      why: "在任務旁查看會議行程",
      action: "連結",
    },
    {
      id: "project",
      icon: FolderPlus,
      title: "建立第一個專案",
      why: "從空白或範本開始",
      action: "建立",
    },
  ];
  const next = steps.find(({ id }) => !done.includes(id));
  const isOver = isLeft || next === undefined;
  return (
    <Page>
      <PageHeader>
        <PageTitle title="歡迎，品妤" />
        <PageHeaderActions>
          {!isOver && (
            <Button tone="ghost" onClick={() => setLeft(true)}>
              稍後再說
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
                    title={next === undefined ? "一切準備就緒" : "歡迎，品妤"}
                    actions={
                      <>
                        <Button
                          tone="ghost"
                          onClick={() => {
                            setLeft(false);
                            setDone(start);
                          }}
                        >
                          重新開始
                        </Button>
                        <FeedbackButton
                          tone="primary"
                          feedback={opening.state}
                          onClick={() => void opening.run(() => answer(1200))}
                        >
                          開啟應用程式
                        </FeedbackButton>
                      </>
                    }
                  />
                ) : (
                  <div style={{ ...column, gap: "var(--space-10)" }}>
                    <div style={{ ...column, gap: "var(--space-4)" }}>
                      <span className="ui-tabular">
                        {\`已完成 \${done.length} 項，共 \${steps.length} 項\`}
                      </span>
                      <Progress
                        label={\`已完成 \${done.length} 項，共 \${steps.length} 項\`}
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
        <span role="img" aria-label="已完成" style={{ display: "flex" }}>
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
      title: "新增頭像",
      why: "讓團隊成員更容易認出你",
      action: "新增",
    },
    {
      id: "invite",
      icon: UsersRound,
      title: "邀請團隊成員",
      why: "分享你正在進行的工作",
      action: "邀請",
    },
    {
      id: "calendar",
      icon: CalendarDays,
      title: "連結日曆",
      why: "在任務旁查看會議行程",
      action: "連結",
    },
    {
      id: "project",
      icon: FolderPlus,
      title: "建立第一個專案",
      why: "從空白或範本開始",
      action: "建立",
    },
  ];
  const next = steps.find(({ id }) => !done.includes(id));
  const isOver = isLeft || next === undefined;
  return (
    <Page>
      <PageHeader>
        <PageTitle title="歡迎，品妤" />
        <PageHeaderActions>
          {!isOver && (
            <Button tone="ghost" onClick={() => setLeft(true)}>
              稍後再說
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
                    title={next === undefined ? "一切準備就緒" : "歡迎，品妤"}
                    actions={
                      <>
                        <Button
                          tone="ghost"
                          onClick={() => {
                            setLeft(false);
                            setDone(start);
                          }}
                        >
                          重新開始
                        </Button>
                        <FeedbackButton
                          tone="primary"
                          feedback={opening.state}
                          onClick={() => void opening.run(() => answer(1200))}
                        >
                          開啟應用程式
                        </FeedbackButton>
                      </>
                    }
                  />
                ) : (
                  <div style={{ ...column, gap: "var(--space-10)" }}>
                    <div style={{ ...column, gap: "var(--space-4)" }}>
                      <span className="ui-tabular">
                        {\`已完成 \${done.length} 項，共 \${steps.length} 項\`}
                      </span>
                      <Progress
                        label={\`已完成 \${done.length} 項，共 \${steps.length} 項\`}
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
      <CardHeader align="center">
        <CardTitle>查看你的信箱</CardTitle>
        <CardDescription style={{ overflowWrap: "anywhere" }}>
          驗證碼已傳送至
          <br />
          {address}
        </CardDescription>
      </CardHeader>
      {isLocked ? (
        <Notice tone="warning" title="嘗試次數過多">
          你可以在上午 10:45 後重新輸入驗證碼。
        </Notice>
      ) : (
        <Field
          align="center"
          invalid={problem === "wrong" || problem === "expired"}
        >
          <CodeInput
            autoFocus={startProblem === undefined}
            label="驗證碼"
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
                ? "驗證碼不正確"
                : problem === "expired"
                  ? "此驗證碼已過期"
                  : undefined
            }
          />
        </Field>
      )}
      {problem === "offline" && (
        <Notice tone="danger" title="無網路連線">
          你的驗證碼仍然有效。
        </Notice>
      )}
      <div style={{ ...column, gap: "var(--space-4)" }}>
        {isLocked ? (
          <Button
            tone="primary"
            leading={<Icon icon={KeyRound} />}
            onClick={onSignedIn}
          >
            使用通行密鑰
          </Button>
        ) : problem === "expired" ? (
          <FeedbackButton type="submit" tone="primary" feedback={state}>
            重新傳送驗證碼
          </FeedbackButton>
        ) : (
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={code.length < 6 || problem === "wrong"}
          >
            {problem === "offline" ? "重試" : "登入"}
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
            更換電子郵件
          </Button>
          {problem !== "expired" && !isLocked && (
            <Button
              tone="ghost"
              className="ui-tabular"
              disabled={seconds > 0 || state !== "idle"}
              onClick={sendAgain}
            >
              {seconds > 0 ? \`\${seconds} 秒後可重傳\` : "重新傳送驗證碼"}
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
        label="狀態"
        widths="own"
        options={[
          { value: "wrong", label: "錯誤" },
          { value: "expired", label: "已過期" },
          { value: "locked", label: "已鎖定" },
          { value: "offline", label: "無網路" },
        ]}
        value={problem}
        onValueChange={setProblem}
      />
      <Card size="large" style={{ width: "100%" }}>
        <CodeStep
          key={\`\${problem} \${turn}\`}
          address="pinyu@example.com"
          problem={problem}
          start={problem === "locked" ? "" : "482915"}
          onBack={again}
          onSignedIn={again}
        />
      </Card>
    </div>
  );
}`}};export{e as default};