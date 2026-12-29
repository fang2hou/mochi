import { Activity, Bell, BellRing } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../../registry/ui/accordion";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Checkbox, CheckboxGroup } from "../../registry/ui/checkbox";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../registry/ui/dialog";
import { ErrorBanner } from "../../registry/ui/error-banner";
import { FeedbackButton } from "../../registry/ui/feedback";
import {
  Field,
  FieldLabel,
  FieldMessage,
  Fieldset,
  FieldsetLegend,
} from "../../registry/ui/field";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { Notice } from "../../registry/ui/notice";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SimpleSelect } from "../../registry/ui/simple-select";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { StateStrip, type StripDay } from "../../registry/ui/state-strip";
import type { StateTone } from "../../registry/ui/state-sign";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "稼働状況ページ", zh: "服务状态页", en: "Status page" },
  group: "screens",
  topic: "support",
};

export const texts = defineTexts({
  ja: {
    exampleNow: "一部サービスに遅延",
    exampleStates: "すべての状態",
    title: "サービス稼働状況",
    slowTitle: "ファイル同期に遅延が発生しています",
    slowText: "その他の機能はすべて正常に稼働しています。",
    going: "現在の状況",
    news3: "修正を順次適用中",
    news3Text:
      "半数のアカウントで通常の速度に戻りました。正午までにすべてのアカウントで復旧する見込みです。",
    news2: "原因を特定",
    news2Text:
      "ディスク容量の逼迫により大きなファイルの処理が遅くなっています。現在ストレージを増設しています。",
    news1: "アップロードの遅延を確認",
    news1Text:
      "10MBを超えるファイルに数分かかっています。データの消失はありません。",
    days: "過去90日間",
    signIn: "ログイン",
    sync: "ファイル同期",
    messages: "メッセージ",
    payments: "決済",
    api: "API",
    up: "正常",
    slow: "遅延",
    down: "停止",
    planned: "メンテナンス",
    slowFor: "遅延（2時間10分）",
    slowSince: "9:32から遅延中",
    downFor: "停止（42分間）",
    earlier: "過去の障害履歴",
    past1: "決済機能の利用不可",
    past1When: "11月21日（42分間）",
    past1Text:
      "証明書の有効期限が切れていました。現在は期限の1か月前に自動更新する仕組みに変更しています。",
    past2: "ログイン確認コードの遅延",
    past2When: "10月30日（2時間10分）",
    past2Text:
      "メール配信事業者に高負荷が発生していました。予備の配信経路を追加し二重化しました。",
    past3: "メッセージの配信遅延",
    past3When: "10月9日（35分間）",
    past3Text:
      "アップデートにより処理キューの速度が低下していました。変更をロールバックして解消しました。",
    follow: "更新通知を受け取る",
    following: "通知を受信中",
    followTitle: "稼働状況の更新をメールで受け取る",
    mail: "メールアドレス",
    mailValue: "yui.saeki@example.com",
    mailWrong: "name@example.comの形式でメールアドレスを入力してください。",
    which: "通知を受け取る対象",
    subscribe: "登録する",
    stop: "配信を停止",
    cancel: "キャンセル",
    save: "保存",
    state: "状態",
    stateUp: "すべて正常",
    statePlanned: "メンテナンス",
    stateDown: "停止",
    stateUnknown: "エラー",
    upTitle: "すべてのサービスが正常に稼働しています",
    upText: "過去14日間に障害は発生していません",
    plannedTitle: "3:00まで定期メンテナンスを実施中",
    plannedText: "決済処理を一時停止しています。終了後に順次処理されます。",
    downTitle: "現在ログインできない状態です",
    downText:
      "復旧作業を進めています。すでにログイン中の方はそのままご利用いただけます。",
    unknown: "稼働状況を読み込めませんでした",
    unknownText: "サービス自体の異常を示すものではありません。",
    tryAgain: "再試行",
  },
  zh: {
    exampleNow: "单项服务响应缓慢",
    exampleStates: "全部状态",
    title: "服务状态",
    slowTitle: "文件同步速度较慢",
    slowText: "其余服务均运行正常。",
    going: "最新进展",
    news3: "正在逐步部署修复",
    news3Text: "半数账户已恢复正常速度，预计中午前全部恢复。",
    news2: "已查明原因",
    news2Text: "磁盘空间不足导致大文件处理缓慢，我们正在扩容。",
    news1: "收到上传缓慢反馈",
    news1Text: "超过10MB的文件上传需耗时数分钟，文件数据没有丢失。",
    days: "过去90天",
    signIn: "登录",
    sync: "文件同步",
    messages: "消息",
    payments: "支付",
    api: "API",
    up: "正常",
    slow: "缓慢",
    down: "中断",
    planned: "维护中",
    slowFor: "响应缓慢，持续2小时10分钟",
    slowSince: "自09:32起响应缓慢",
    downFor: "服务中断，持续42分钟",
    earlier: "历史故障",
    past1: "支付服务暂时不可用",
    past1When: "11月21日，持续42分钟",
    past1Text: "一份安全证书过期导致服务中断。我们现已改为提前一个月自动续期。",
    past2: "登录验证码发送延迟",
    past2When: "10月30日，持续2小时10分钟",
    past2Text: "邮件服务商负载过高。我们已接入第二家服务商作为备用通道。",
    past3: "消息送达延迟",
    past3When: "10月9日，持续35分钟",
    past3Text: "一次版本更新拖慢了消息队列，我们已回滚该次变更。",
    follow: "订阅状态更新",
    following: "已开启通知",
    followTitle: "通过邮件接收状态更新",
    mail: "邮箱地址",
    mailValue: "zhixia.lin@example.com",
    mailWrong: "请输入有效的邮箱地址，例如name@example.com。",
    which: "关注的服务",
    subscribe: "订阅",
    stop: "取消订阅",
    cancel: "取消",
    save: "保存",
    state: "状态",
    stateUp: "全部正常",
    statePlanned: "维护中",
    stateDown: "中断",
    stateUnknown: "错误",
    upTitle: "所有服务运行正常",
    upText: "过去14天内无故障记录",
    plannedTitle: "系统维护中，预计持续至03:00",
    plannedText: "支付功能暂停，维护结束后将立即处理。",
    downTitle: "登录服务当前不可用",
    downText: "我们正在紧急抢修。已登录的用户可继续正常使用。",
    unknown: "无法加载状态信息",
    unknownText: "这并不代表服务本身出现了故障。",
    tryAgain: "重试",
  },
  en: {
    exampleNow: "One service is slow",
    exampleStates: "All states",
    title: "Service status",
    slowTitle: "File sync is running slow",
    slowText: "Everything else is working normally.",
    going: "Current incident",
    news3: "Fix rolling out",
    news3Text:
      "Half of all accounts are back to normal speed. We expect the rest by noon.",
    news2: "Cause identified",
    news2Text:
      "A full disk is slowing down large files. We’re adding storage capacity.",
    news1: "Slow uploads reported",
    news1Text:
      "Files over 10 MB are taking several minutes. No files have been lost.",
    days: "Last 90 days",
    signIn: "Sign-in",
    sync: "File sync",
    messages: "Messages",
    payments: "Payments",
    api: "API",
    up: "Operational",
    slow: "Slow",
    down: "Down",
    planned: "Maintenance",
    slowFor: "Slow for 2 hr 10 min",
    slowSince: "Slow since 09:32",
    downFor: "Down for 42 min",
    earlier: "Past incidents",
    past1: "Payments unavailable",
    past1When: "November 21, 42 minutes",
    past1Text: "A certificate had expired. We now renew it a month ahead.",
    past2: "Sign-in codes delayed",
    past2When: "October 30, 2 hours 10 minutes",
    past2Text:
      "Our email provider was overloaded. We’ve added a second provider as backup.",
    past3: "Messages arrived late",
    past3When: "October 9, 35 minutes",
    past3Text: "An update slowed down the message queue. We rolled it back.",
    follow: "Get updates",
    following: "Updates on",
    followTitle: "Get updates by email",
    mail: "Email",
    mailValue: "dana@example.com",
    mailWrong: "Enter an email address like name@example.com.",
    which: "Notify me about",
    subscribe: "Subscribe",
    stop: "Unsubscribe",
    cancel: "Cancel",
    save: "Save",
    state: "State",
    stateUp: "All good",
    statePlanned: "Maintenance",
    stateDown: "Down",
    stateUnknown: "Error",
    upTitle: "All systems are operational",
    upText: "No incidents in the last 14 days",
    plannedTitle: "Scheduled maintenance until 03:00",
    plannedText: "Payments are paused. We’ll process them right after.",
    downTitle: "Sign-in is currently unavailable",
    downText:
      "We’re working on a fix. Anyone already signed in can keep working.",
    unknown: "Couldn’t load service status",
    unknownText: "This doesn’t mean the service itself is affected.",
    tryAgain: "Try again",
  },
});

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
  const t = useTexts(texts);
  return [
    {
      id: "sync",
      name: t.sync,
      troubles: [{ ago: 0, state: "slow", note: t.slowSince }],
    },
    {
      id: "signIn",
      name: t.signIn,
      troubles: [{ ago: 48, state: "slow", note: t.slowFor }],
    },
    {
      id: "messages",
      name: t.messages,
      troubles: [{ ago: 69, state: "slow", note: t.slowFor }],
    },
    {
      id: "payments",
      name: t.payments,
      troubles: [{ ago: 26, state: "down", note: t.downFor }],
    },
    { id: "api", name: t.api, troubles: [] },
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
  const t = useTexts(texts);
  return {
    up: { label: t.up, tone: tones.up },
    slow: { label: t.slow, tone: tones.slow },
    down: { label: t.down, tone: tones.down },
    planned: { label: t.planned, tone: tones.planned },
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
  const t = useTexts(texts);
  const services = useServices();
  const all = services.map(({ id }) => id);
  const [mail, setMail] = useState<string>(t.mailValue);
  const [chosen, setChosen] = useState<readonly ServiceId[]>(all);
  const [isSending, setIsSending] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const isRight = /^\S+@\S+\.\S+$/.test(mail);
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
          <DialogTitle>{t.followTitle}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={isChecked && !isRight}>
            <FieldLabel>{t.mail}</FieldLabel>
            <Input
              type="email"
              autoComplete="email"
              value={mail}
              onChange={(event) => setMail(event.target.value)}
            />
            <FieldMessage
              error={isChecked && !isRight ? t.mailWrong : undefined}
            />
          </Field>
          <Fieldset>
            <FieldsetLegend>{t.which}</FieldsetLegend>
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
              {t.stop}
            </DialogClose>
          ) : (
            <DialogClose render={<Button tone="ghost" />}>
              {t.cancel}
            </DialogClose>
          )}
          <FeedbackButton
            tone="primary"
            disabled={chosen.length === 0}
            feedback={isSending ? "working" : "idle"}
            onClick={() => void subscribe()}
          >
            {isFollowing ? t.save : t.subscribe}
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Days() {
  const t = useTexts(texts);
  const services = useServices();
  const states = useStates();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.days}</CardTitle>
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
  const t = useTexts(texts);
  const past = [
    { id: "payments", title: t.past1, when: t.past1When, text: t.past1Text },
    { id: "signIn", title: t.past2, when: t.past2When, text: t.past2Text },
    { id: "messages", title: t.past3, when: t.past3When, text: t.past3Text },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.earlier}</CardTitle>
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

function Now() {
  const t = useTexts(texts);
  const isPhone = useNarrow(600);
  const [isAsking, setIsAsking] = useState(false);
  const [followed, setFollowed] = useState<readonly ServiceId[]>([]);
  const isFollowing = followed.length > 0;
  return (
    <div style={{ width: "100%", height: 760 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={Activity} title={t.title} />
          <PageHeaderActions>
            {isPhone ? (
              <IconButton
                label={isFollowing ? t.following : t.follow}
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
                {isFollowing ? t.following : t.follow}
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
              <Notice tone="warning" emphasis="strong" title={t.slowTitle}>
                {t.slowText}
              </Notice>
              <Card>
                <CardHeader>
                  <CardTitle>{t.going}</CardTitle>
                </CardHeader>
                <Timeline>
                  <TimelineItem
                    title={t.news3}
                    at={new Date(2026, 11, 17, 11, 5).getTime()}
                    tone="warning"
                  >
                    {t.news3Text}
                  </TimelineItem>
                  <TimelineItem
                    title={t.news2}
                    at={new Date(2026, 11, 17, 10, 20).getTime()}
                  >
                    {t.news2Text}
                  </TimelineItem>
                  <TimelineItem
                    title={t.news1}
                    at={new Date(2026, 11, 17, 9, 41).getTime()}
                  >
                    {t.news1Text}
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
}

type State = "up" | "planned" | "down" | "unknown" | "retrying";

function AllStates() {
  const t = useTexts(texts);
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
    label: t.state,
    options: [
      { value: "up", label: t.stateUp },
      { value: "planned", label: t.statePlanned },
      { value: "down", label: t.stateDown },
      { value: "unknown", label: t.stateUnknown },
    ],
    value: state === "retrying" ? "unknown" : state,
    onValueChange: setState,
  } as const;
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      {isPhone ? (
        <SimpleSelect {...choice} />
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
            title={t.unknown}
            action={
              <Button
                tone="danger"
                size="compact"
                onClick={() => setState("retrying")}
              >
                {t.tryAgain}
              </Button>
            }
          >
            {t.unknownText}
          </ErrorBanner>
        ) : (
          <div style={column}>
            {state === "down" ? (
              <Notice tone="danger" emphasis="strong" title={t.downTitle}>
                {t.downText}
              </Notice>
            ) : state === "planned" ? (
              <Notice emphasis="strong" title={t.plannedTitle}>
                {t.plannedText}
              </Notice>
            ) : (
              <Notice tone="success" emphasis="strong" title={t.upTitle}>
                {t.upText}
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
}

export default function StatusPageDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleNow} flush of={Now} />
      <Example title={t.exampleStates} ground="desk" of={AllStates} />
    </Examples>
  );
}
