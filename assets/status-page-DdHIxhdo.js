var e={texts:{exampleNow:`單一服務回應緩慢`,exampleStates:`所有狀態`,title:`服務運作狀態`,slowTitle:`檔案同步速度較慢`,slowText:`其餘服務皆正常運作。`,going:`目前進度`,news3:`陸續套用修復更新`,news3Text:`半數帳號已恢復正常速度，預計中午前全面恢復。`,news2:`已確認原因`,news2Text:`磁碟空間吃緊導致大型檔案處理變慢，我們正在擴充容量。`,news1:`確認上傳速度緩慢`,news1Text:`超過10MB的檔案需要數分鐘才能完成，沒有任何資料遺失。`,days:`過去90天`,signIn:`登入`,sync:`檔案同步`,messages:`訊息`,payments:`付款`,api:`API`,up:`正常`,slow:`緩慢`,down:`中斷`,planned:`維護中`,slowFor:`回應緩慢，持續2小時10分鐘`,slowSince:`自09:32起回應緩慢`,downFor:`服務中斷，持續42分鐘`,earlier:`過往事件`,past1:`付款功能暫時無法使用`,past1When:`11月21日，持續42分鐘`,past1Text:`憑證過期導致連線失敗。我們現已改為到期前一個月自動續約。`,past2:`登入驗證碼寄送延遲`,past2When:`10月30日，持續2小時10分鐘`,past2Text:`郵件發送服務商負載過高。我們已新增第二家服務商作為備援。`,past3:`訊息傳送延遲`,past3When:`10月9日，持續35分鐘`,past3Text:`一次系統更新導致佇列處理變慢，我們已退回該次更新。`,follow:`訂閱狀態通知`,following:`已開啟通知`,followTitle:`透過電子郵件接收狀態更新`,mail:`電子郵件`,mailValue:`zhixia.lin@example.com`,mailWrong:`請輸入如name@example.com格式的電子郵件地址。`,which:`要接收通知的項目`,subscribe:`訂閱`,stop:`取消訂閱`,cancel:`取消`,save:`儲存`,state:`狀態`,stateUp:`一切正常`,statePlanned:`維護中`,stateDown:`中斷`,stateUnknown:`錯誤`,upTitle:`所有服務皆正常運作`,upText:`過去14天內無任何異常事件`,plannedTitle:`系統維護至03:00`,plannedText:`付款功能暫停，維護結束後會立即處理。`,downTitle:`目前無法登入`,downText:`我們正在搶修中，已登入的使用者仍可繼續作業。`,unknown:`無法載入服務狀態`,unknownText:`這不代表服務本身發生異常。`,tryAgain:`重試`},code:{now:`import { Activity, Bell, BellRing } from "lucide-react";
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
      name: "檔案同步",
      troubles: [{ ago: 0, state: "slow", note: "自09:32起回應緩慢" }],
    },
    {
      id: "signIn",
      name: "登入",
      troubles: [{ ago: 48, state: "slow", note: "回應緩慢，持續2小時10分鐘" }],
    },
    {
      id: "messages",
      name: "訊息",
      troubles: [{ ago: 69, state: "slow", note: "回應緩慢，持續2小時10分鐘" }],
    },
    {
      id: "payments",
      name: "付款",
      troubles: [{ ago: 26, state: "down", note: "服務中斷，持續42分鐘" }],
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
    up: { label: "正常", tone: tones.up },
    slow: { label: "緩慢", tone: tones.slow },
    down: { label: "中斷", tone: tones.down },
    planned: { label: "維護中", tone: tones.planned },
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
  const [mail, setMail] = useState<string>("zhixia.lin@example.com");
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
          <DialogTitle>透過電子郵件接收狀態更新</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={isChecked && !isRight}>
            <FieldLabel>電子郵件</FieldLabel>
            <Input
              type="email"
              autoComplete="email"
              value={mail}
              onChange={(event) => setMail(event.target.value)}
            />
            <FieldMessage
              error={
                isChecked && !isRight
                  ? "請輸入如name@example.com格式的電子郵件地址。"
                  : undefined
              }
            />
          </Field>
          <Fieldset>
            <FieldsetLegend>要接收通知的項目</FieldsetLegend>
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
              取消訂閱
            </DialogClose>
          ) : (
            <DialogClose render={<Button tone="ghost" />}>取消</DialogClose>
          )}
          <FeedbackButton
            tone="primary"
            disabled={chosen.length === 0}
            feedback={isSending ? "working" : "idle"}
            onClick={() => void subscribe()}
          >
            {isFollowing ? "儲存" : "訂閱"}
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
        <CardTitle>過去90天</CardTitle>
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
      title: "付款功能暫時無法使用",
      when: "11月21日，持續42分鐘",
      text: "憑證過期導致連線失敗。我們現已改為到期前一個月自動續約。",
    },
    {
      id: "signIn",
      title: "登入驗證碼寄送延遲",
      when: "10月30日，持續2小時10分鐘",
      text: "郵件發送服務商負載過高。我們已新增第二家服務商作為備援。",
    },
    {
      id: "messages",
      title: "訊息傳送延遲",
      when: "10月9日，持續35分鐘",
      text: "一次系統更新導致佇列處理變慢，我們已退回該次更新。",
    },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>過往事件</CardTitle>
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
          <PageTitle icon={Activity} title="服務運作狀態" />
          <PageHeaderActions>
            {isPhone ? (
              <IconButton
                label={isFollowing ? "已開啟通知" : "訂閱狀態通知"}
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
                {isFollowing ? "已開啟通知" : "訂閱狀態通知"}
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
              <Notice tone="warning" emphasis="strong" title="檔案同步速度較慢">
                其餘服務皆正常運作。
              </Notice>
              <Card>
                <CardHeader>
                  <CardTitle>目前進度</CardTitle>
                </CardHeader>
                <Timeline>
                  <TimelineItem
                    title="陸續套用修復更新"
                    at={new Date(2026, 11, 17, 11, 5).getTime()}
                    tone="warning"
                  >
                    半數帳號已恢復正常速度，預計中午前全面恢復。
                  </TimelineItem>
                  <TimelineItem
                    title="已確認原因"
                    at={new Date(2026, 11, 17, 10, 20).getTime()}
                  >
                    磁碟空間吃緊導致大型檔案處理變慢，我們正在擴充容量。
                  </TimelineItem>
                  <TimelineItem
                    title="確認上傳速度緩慢"
                    at={new Date(2026, 11, 17, 9, 41).getTime()}
                  >
                    超過10MB的檔案需要數分鐘才能完成，沒有任何資料遺失。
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
      name: "檔案同步",
      troubles: [{ ago: 0, state: "slow", note: "自09:32起回應緩慢" }],
    },
    {
      id: "signIn",
      name: "登入",
      troubles: [{ ago: 48, state: "slow", note: "回應緩慢，持續2小時10分鐘" }],
    },
    {
      id: "messages",
      name: "訊息",
      troubles: [{ ago: 69, state: "slow", note: "回應緩慢，持續2小時10分鐘" }],
    },
    {
      id: "payments",
      name: "付款",
      troubles: [{ ago: 26, state: "down", note: "服務中斷，持續42分鐘" }],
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
    up: { label: "正常", tone: tones.up },
    slow: { label: "緩慢", tone: tones.slow },
    down: { label: "中斷", tone: tones.down },
    planned: { label: "維護中", tone: tones.planned },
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
    label: "狀態",
    options: [
      { value: "up", label: "一切正常" },
      { value: "planned", label: "維護中" },
      { value: "down", label: "中斷" },
      { value: "unknown", label: "錯誤" },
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
            title="無法載入服務狀態"
            actions={
              <Button
                tone="danger"
                size="compact"
                onClick={() => setState("retrying")}
              >
                重試
              </Button>
            }
          >
            這不代表服務本身發生異常。
          </ErrorBanner>
        ) : (
          <div style={column}>
            {state === "down" ? (
              <Notice tone="danger" emphasis="strong" title="目前無法登入">
                我們正在搶修中，已登入的使用者仍可繼續作業。
              </Notice>
            ) : state === "planned" ? (
              <Notice emphasis="strong" title="系統維護至03:00">
                付款功能暫停，維護結束後會立即處理。
              </Notice>
            ) : (
              <Notice
                tone="success"
                emphasis="strong"
                title="所有服務皆正常運作"
              >
                過去14天內無任何異常事件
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