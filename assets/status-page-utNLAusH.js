var e={texts:{exampleNow:`일부 서비스 지연`,exampleStates:`모든 상태`,title:`서비스 상태`,slowTitle:`파일 동기화가 지연되고 있습니다`,slowText:`그 외 모든 기능은 정상 작동 중입니다.`,going:`진행 상황`,news3:`수정 사항 순차 적용 중`,news3Text:`전체 계정의 절반이 정상 속도로 돌아왔습니다. 정오까지 모두 복구될 예정입니다.`,news2:`원인 파악 완료`,news2Text:`디스크 용량 부족으로 대용량 파일 처리가 느려지고 있습니다. 저장 공간을 증설하고 있습니다.`,news1:`업로드 지연 확인`,news1Text:`10MB가 넘는 파일을 올리는 데 몇 분씩 걸리고 있습니다. 유실된 파일은 없습니다.`,days:`최근 90일`,signIn:`로그인`,sync:`파일 동기화`,messages:`메시지`,payments:`결제`,api:`API`,up:`정상`,slow:`지연`,down:`중단`,planned:`점검 중`,slowFor:`2시간 10분 동안 지연`,slowSince:`오전 9:32부터 지연 중`,downFor:`42분 동안 중단`,earlier:`이전 장애 내역`,past1:`결제 서비스 일시 중단`,past1When:`11월 21일, 42분간`,past1Text:`인증서가 만료되어 발생한 문제였습니다. 이제 만료 한 달 전에 자동 갱신되도록 조치했습니다.`,past2:`로그인 인증 코드 발송 지연`,past2When:`10월 30일, 2시간 10분간`,past2Text:`메일 발송 업체의 서버에 과부하가 걸렸습니다. 현재 예비 발송 업체를 추가로 연동했습니다.`,past3:`메시지 수신 지연`,past3When:`10월 9일, 35분간`,past3Text:`업데이트 이후 대기열 처리 속도가 느려져 이전 버전으로 되돌렸습니다.`,follow:`상태 알림 받기`,following:`알림 받는 중`,followTitle:`이메일로 상태 알림 받기`,mail:`이메일`,mailValue:`seoyeon.kim@example.com`,mailWrong:`name@example.com 형식으로 이메일 주소를 입력해 주세요.`,which:`알림 받을 서비스`,subscribe:`구독하기`,stop:`구독 해지`,cancel:`취소`,save:`저장`,state:`상태`,stateUp:`모두 정상`,statePlanned:`점검 중`,stateDown:`중단`,stateUnknown:`오류`,upTitle:`모든 서비스가 정상 작동 중입니다`,upText:`최근 14일간 발생한 장애가 없습니다`,plannedTitle:`오전 3:00까지 정기 점검 진행 중`,plannedText:`결제가 일시 중지되었습니다. 점검이 끝나는 대로 순차 처리됩니다.`,downTitle:`현재 로그인이 되지 않습니다`,downText:`복구 작업을 진행하고 있습니다. 이미 로그인한 사용자는 계속 작업하실 수 있습니다.`,unknown:`상태 정보를 불러오지 못했습니다`,unknownText:`서비스 자체에 문제가 있다는 뜻은 아닙니다.`,tryAgain:`다시 시도`},code:{now:`import { Activity, Bell, BellRing } from "lucide-react";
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
      name: "파일 동기화",
      troubles: [{ ago: 0, state: "slow", note: "오전 9:32부터 지연 중" }],
    },
    {
      id: "signIn",
      name: "로그인",
      troubles: [{ ago: 48, state: "slow", note: "2시간 10분 동안 지연" }],
    },
    {
      id: "messages",
      name: "메시지",
      troubles: [{ ago: 69, state: "slow", note: "2시간 10분 동안 지연" }],
    },
    {
      id: "payments",
      name: "결제",
      troubles: [{ ago: 26, state: "down", note: "42분 동안 중단" }],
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
    up: { label: "정상", tone: tones.up },
    slow: { label: "지연", tone: tones.slow },
    down: { label: "중단", tone: tones.down },
    planned: { label: "점검 중", tone: tones.planned },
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
  const [mail, setMail] = useState<string>("seoyeon.kim@example.com");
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
          <DialogTitle>이메일로 상태 알림 받기</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={isChecked && !isRight}>
            <FieldLabel>이메일</FieldLabel>
            <Input
              type="email"
              autoComplete="email"
              value={mail}
              onChange={(event) => setMail(event.target.value)}
            />
            <FieldMessage
              error={
                isChecked && !isRight
                  ? "name@example.com 형식으로 이메일 주소를 입력해 주세요."
                  : undefined
              }
            />
          </Field>
          <Fieldset>
            <FieldsetLegend>알림 받을 서비스</FieldsetLegend>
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
              구독 해지
            </DialogClose>
          ) : (
            <DialogClose render={<Button tone="ghost" />}>취소</DialogClose>
          )}
          <FeedbackButton
            tone="primary"
            disabled={chosen.length === 0}
            feedback={isSending ? "working" : "idle"}
            onClick={() => void subscribe()}
          >
            {isFollowing ? "저장" : "구독하기"}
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
        <CardTitle>최근 90일</CardTitle>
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
      title: "결제 서비스 일시 중단",
      when: "11월 21일, 42분간",
      text: "인증서가 만료되어 발생한 문제였습니다. 이제 만료 한 달 전에 자동 갱신되도록 조치했습니다.",
    },
    {
      id: "signIn",
      title: "로그인 인증 코드 발송 지연",
      when: "10월 30일, 2시간 10분간",
      text: "메일 발송 업체의 서버에 과부하가 걸렸습니다. 현재 예비 발송 업체를 추가로 연동했습니다.",
    },
    {
      id: "messages",
      title: "메시지 수신 지연",
      when: "10월 9일, 35분간",
      text: "업데이트 이후 대기열 처리 속도가 느려져 이전 버전으로 되돌렸습니다.",
    },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>이전 장애 내역</CardTitle>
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
          <PageTitle icon={Activity} title="서비스 상태" />
          <PageHeaderActions>
            {isPhone ? (
              <IconButton
                label={isFollowing ? "알림 받는 중" : "상태 알림 받기"}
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
                {isFollowing ? "알림 받는 중" : "상태 알림 받기"}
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
                title="파일 동기화가 지연되고 있습니다"
              >
                그 외 모든 기능은 정상 작동 중입니다.
              </Notice>
              <Card>
                <CardHeader>
                  <CardTitle>진행 상황</CardTitle>
                </CardHeader>
                <Timeline>
                  <TimelineItem
                    title="수정 사항 순차 적용 중"
                    at={new Date(2026, 11, 17, 11, 5).getTime()}
                    tone="warning"
                  >
                    전체 계정의 절반이 정상 속도로 돌아왔습니다. 정오까지 모두
                    복구될 예정입니다.
                  </TimelineItem>
                  <TimelineItem
                    title="원인 파악 완료"
                    at={new Date(2026, 11, 17, 10, 20).getTime()}
                  >
                    디스크 용량 부족으로 대용량 파일 처리가 느려지고 있습니다.
                    저장 공간을 증설하고 있습니다.
                  </TimelineItem>
                  <TimelineItem
                    title="업로드 지연 확인"
                    at={new Date(2026, 11, 17, 9, 41).getTime()}
                  >
                    10MB가 넘는 파일을 올리는 데 몇 분씩 걸리고 있습니다. 유실된
                    파일은 없습니다.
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
      name: "파일 동기화",
      troubles: [{ ago: 0, state: "slow", note: "오전 9:32부터 지연 중" }],
    },
    {
      id: "signIn",
      name: "로그인",
      troubles: [{ ago: 48, state: "slow", note: "2시간 10분 동안 지연" }],
    },
    {
      id: "messages",
      name: "메시지",
      troubles: [{ ago: 69, state: "slow", note: "2시간 10분 동안 지연" }],
    },
    {
      id: "payments",
      name: "결제",
      troubles: [{ ago: 26, state: "down", note: "42분 동안 중단" }],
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
    up: { label: "정상", tone: tones.up },
    slow: { label: "지연", tone: tones.slow },
    down: { label: "중단", tone: tones.down },
    planned: { label: "점검 중", tone: tones.planned },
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
    label: "상태",
    options: [
      { value: "up", label: "모두 정상" },
      { value: "planned", label: "점검 중" },
      { value: "down", label: "중단" },
      { value: "unknown", label: "오류" },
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
            title="상태 정보를 불러오지 못했습니다"
            actions={
              <Button
                tone="danger"
                size="compact"
                onClick={() => setState("retrying")}
              >
                다시 시도
              </Button>
            }
          >
            서비스 자체에 문제가 있다는 뜻은 아닙니다.
          </ErrorBanner>
        ) : (
          <div style={column}>
            {state === "down" ? (
              <Notice
                tone="danger"
                emphasis="strong"
                title="현재 로그인이 되지 않습니다"
              >
                복구 작업을 진행하고 있습니다. 이미 로그인한 사용자는 계속
                작업하실 수 있습니다.
              </Notice>
            ) : state === "planned" ? (
              <Notice emphasis="strong" title="오전 3:00까지 정기 점검 진행 중">
                결제가 일시 중지되었습니다. 점검이 끝나는 대로 순차 처리됩니다.
              </Notice>
            ) : (
              <Notice
                tone="success"
                emphasis="strong"
                title="모든 서비스가 정상 작동 중입니다"
              >
                최근 14일간 발생한 장애가 없습니다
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