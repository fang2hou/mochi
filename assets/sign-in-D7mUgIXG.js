var e={texts:{exampleSignIn:`코드로 로그인`,exampleSteps:`첫 단계`,exampleStates:`코드가 작동하지 않을 때`,title:`로그인`,mail:`이메일 주소`,mailWrong:`이메일 주소가 올바르지 않습니다`,next:`계속`,or:`또는`,passkey:`패스키 사용`,company:`회사 계정으로 로그인`,checkMail:`이메일을 확인하세요`,sentTo:`인증 코드를 보낸 주소`,otherAddress:`주소 변경`,code:`인증 코드`,signIn:`로그인`,sendAgain:`새 코드 보내기`,sendAgainIn:e=>`${e}초 후 재전송`,wrong:`코드가 올바르지 않습니다`,expired:`만료된 코드입니다`,lockedTitle:`입력 횟수 초과`,lockedText:`오전 10:45부터 다시 코드를 입력할 수 있습니다.`,offlineTitle:`연결 없음`,offlineText:`인증 코드는 계속 유효합니다.`,tryAgain:`다시 시도`,state:`상태`,stateWrong:`불일치`,stateExpired:`만료`,stateLocked:`잠김`,stateOffline:`오프라인`,welcome:`환영합니다, 김서연 님`,later:`나중에 하기`,progress:(e,t)=>`${t}개 중 ${e}개 완료`,photo:`프로필 사진 추가`,photoWhy:`팀원들이 쉽게 알아볼 수 있습니다`,photoDo:`추가`,invite:`팀원 초대`,inviteWhy:`진행 중인 업무를 함께 공유하세요`,inviteDo:`초대`,calendar:`캘린더 연결`,calendarWhy:`할 일 옆에서 회의 일정을 확인하세요`,calendarDo:`연결`,project:`첫 프로젝트 만들기`,projectWhy:`빈 페이지나 템플릿으로 시작하세요`,projectDo:`만들기`,finished:`완료`,allDone:`모든 준비가 끝났습니다`,openApp:`앱 열기`,startOver:`처음부터 다시`,myMail:`seoyeon@example.com`},code:{"sign-in-with-code":`import {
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
        <CardTitle>로그인</CardTitle>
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
              : "이메일 주소가 올바르지 않습니다"
          }
        >
          <FieldLabel>이메일 주소</FieldLabel>
          <Input
            size="large"
            autoComplete="email webauthn"
            inputMode="email"
            placeholder="seoyeon@example.com"
            defaultValue={start}
          />
          <FieldMessage />
        </Field>
        <FormSubmit>계속</FormSubmit>
      </Form>
      <Separator>또는</Separator>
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
          패스키 사용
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
          회사 계정으로 로그인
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
        <CardTitle>이메일을 확인하세요</CardTitle>
        <CardDescription style={{ overflowWrap: "anywhere" }}>
          인증 코드를 보낸 주소
          <br />
          {address}
        </CardDescription>
      </CardHeader>
      {isLocked ? (
        <Notice tone="warning" title="입력 횟수 초과">
          오전 10:45부터 다시 코드를 입력할 수 있습니다.
        </Notice>
      ) : (
        <Field
          align="center"
          invalid={problem === "wrong" || problem === "expired"}
        >
          <CodeInput
            autoFocus={startProblem === undefined}
            label="인증 코드"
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
                ? "코드가 올바르지 않습니다"
                : problem === "expired"
                  ? "만료된 코드입니다"
                  : undefined
            }
          />
        </Field>
      )}
      {problem === "offline" && (
        <Notice tone="danger" title="연결 없음">
          인증 코드는 계속 유효합니다.
        </Notice>
      )}
      <div style={{ ...column, gap: "var(--space-4)" }}>
        {isLocked ? (
          <Button
            tone="primary"
            leading={<Icon icon={KeyRound} />}
            onClick={onSignedIn}
          >
            패스키 사용
          </Button>
        ) : problem === "expired" ? (
          <FeedbackButton type="submit" tone="primary" feedback={state}>
            새 코드 보내기
          </FeedbackButton>
        ) : (
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={code.length < 6 || problem === "wrong"}
          >
            {problem === "offline" ? "다시 시도" : "로그인"}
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
            주소 변경
          </Button>
          {problem !== "expired" && !isLocked && (
            <Button
              tone="ghost"
              className="ui-tabular"
              disabled={seconds > 0 || state !== "idle"}
              onClick={sendAgain}
            >
              {seconds > 0 ? \`\${seconds}초 후 재전송\` : "새 코드 보내기"}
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
        <span role="img" aria-label="완료" style={{ display: "flex" }}>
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
      title: "프로필 사진 추가",
      why: "팀원들이 쉽게 알아볼 수 있습니다",
      action: "추가",
    },
    {
      id: "invite",
      icon: UsersRound,
      title: "팀원 초대",
      why: "진행 중인 업무를 함께 공유하세요",
      action: "초대",
    },
    {
      id: "calendar",
      icon: CalendarDays,
      title: "캘린더 연결",
      why: "할 일 옆에서 회의 일정을 확인하세요",
      action: "연결",
    },
    {
      id: "project",
      icon: FolderPlus,
      title: "첫 프로젝트 만들기",
      why: "빈 페이지나 템플릿으로 시작하세요",
      action: "만들기",
    },
  ];
  const next = steps.find(({ id }) => !done.includes(id));
  const isOver = isLeft || next === undefined;
  return (
    <Page>
      <PageHeader>
        <PageTitle title="환영합니다, 김서연 님" />
        <PageHeaderActions>
          {!isOver && (
            <Button tone="ghost" onClick={() => setLeft(true)}>
              나중에 하기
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
                        ? "모든 준비가 끝났습니다"
                        : "환영합니다, 김서연 님"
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
                          처음부터 다시
                        </Button>
                        <FeedbackButton
                          tone="primary"
                          feedback={opening.state}
                          onClick={() => void opening.run(() => answer(1200))}
                        >
                          앱 열기
                        </FeedbackButton>
                      </>
                    }
                  />
                ) : (
                  <div style={{ ...column, gap: "var(--space-10)" }}>
                    <div style={{ ...column, gap: "var(--space-4)" }}>
                      <span className="ui-tabular">
                        {\`\${steps.length}개 중 \${done.length}개 완료\`}
                      </span>
                      <Progress
                        label={\`\${steps.length}개 중 \${done.length}개 완료\`}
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
        <span role="img" aria-label="완료" style={{ display: "flex" }}>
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
      title: "프로필 사진 추가",
      why: "팀원들이 쉽게 알아볼 수 있습니다",
      action: "추가",
    },
    {
      id: "invite",
      icon: UsersRound,
      title: "팀원 초대",
      why: "진행 중인 업무를 함께 공유하세요",
      action: "초대",
    },
    {
      id: "calendar",
      icon: CalendarDays,
      title: "캘린더 연결",
      why: "할 일 옆에서 회의 일정을 확인하세요",
      action: "연결",
    },
    {
      id: "project",
      icon: FolderPlus,
      title: "첫 프로젝트 만들기",
      why: "빈 페이지나 템플릿으로 시작하세요",
      action: "만들기",
    },
  ];
  const next = steps.find(({ id }) => !done.includes(id));
  const isOver = isLeft || next === undefined;
  return (
    <Page>
      <PageHeader>
        <PageTitle title="환영합니다, 김서연 님" />
        <PageHeaderActions>
          {!isOver && (
            <Button tone="ghost" onClick={() => setLeft(true)}>
              나중에 하기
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
                        ? "모든 준비가 끝났습니다"
                        : "환영합니다, 김서연 님"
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
                          처음부터 다시
                        </Button>
                        <FeedbackButton
                          tone="primary"
                          feedback={opening.state}
                          onClick={() => void opening.run(() => answer(1200))}
                        >
                          앱 열기
                        </FeedbackButton>
                      </>
                    }
                  />
                ) : (
                  <div style={{ ...column, gap: "var(--space-10)" }}>
                    <div style={{ ...column, gap: "var(--space-4)" }}>
                      <span className="ui-tabular">
                        {\`\${steps.length}개 중 \${done.length}개 완료\`}
                      </span>
                      <Progress
                        label={\`\${steps.length}개 중 \${done.length}개 완료\`}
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
        <CardTitle>이메일을 확인하세요</CardTitle>
        <CardDescription style={{ overflowWrap: "anywhere" }}>
          인증 코드를 보낸 주소
          <br />
          {address}
        </CardDescription>
      </CardHeader>
      {isLocked ? (
        <Notice tone="warning" title="입력 횟수 초과">
          오전 10:45부터 다시 코드를 입력할 수 있습니다.
        </Notice>
      ) : (
        <Field
          align="center"
          invalid={problem === "wrong" || problem === "expired"}
        >
          <CodeInput
            autoFocus={startProblem === undefined}
            label="인증 코드"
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
                ? "코드가 올바르지 않습니다"
                : problem === "expired"
                  ? "만료된 코드입니다"
                  : undefined
            }
          />
        </Field>
      )}
      {problem === "offline" && (
        <Notice tone="danger" title="연결 없음">
          인증 코드는 계속 유효합니다.
        </Notice>
      )}
      <div style={{ ...column, gap: "var(--space-4)" }}>
        {isLocked ? (
          <Button
            tone="primary"
            leading={<Icon icon={KeyRound} />}
            onClick={onSignedIn}
          >
            패스키 사용
          </Button>
        ) : problem === "expired" ? (
          <FeedbackButton type="submit" tone="primary" feedback={state}>
            새 코드 보내기
          </FeedbackButton>
        ) : (
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={code.length < 6 || problem === "wrong"}
          >
            {problem === "offline" ? "다시 시도" : "로그인"}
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
            주소 변경
          </Button>
          {problem !== "expired" && !isLocked && (
            <Button
              tone="ghost"
              className="ui-tabular"
              disabled={seconds > 0 || state !== "idle"}
              onClick={sendAgain}
            >
              {seconds > 0 ? \`\${seconds}초 후 재전송\` : "새 코드 보내기"}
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
        label="상태"
        widths="own"
        options={[
          { value: "wrong", label: "불일치" },
          { value: "expired", label: "만료" },
          { value: "locked", label: "잠김" },
          { value: "offline", label: "오프라인" },
        ]}
        value={problem}
        onValueChange={setProblem}
      />
      <Card size="large" style={{ width: "100%" }}>
        <CodeStep
          key={\`\${problem} \${turn}\`}
          address="seoyeon@example.com"
          problem={problem}
          start={problem === "locked" ? "" : "482915"}
          onBack={again}
          onSignedIn={again}
        />
      </Card>
    </div>
  );
}`}};export{e as default};