import {
  BedDouble,
  CarTaxiFront,
  CircleCheckBig,
  type LucideIcon,
  Plus,
  ReceiptText,
  TrainFront,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Attachment } from "../../registry/ui/attachment";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import type { DayRange } from "../../registry/ui/calendar-days";
import { Card } from "../../registry/ui/card";
import { ContentTransition } from "../../registry/ui/content-transition";
import { DatePicker } from "../../registry/ui/date-picker";
import { EmptyState } from "../../registry/ui/empty-state";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { FileDrop } from "../../registry/ui/file-drop";
import { Form, FormSubmit } from "../../registry/ui/form";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { DescriptionList } from "../../registry/ui/metadata";
import { formatMoney } from "../../registry/ui/money-format";
import { Notice } from "../../registry/ui/notice";
import { NumberField } from "../../registry/ui/number-field";
import { OrderSummary } from "../../registry/ui/order-summary";
import { Page } from "../../registry/ui/page";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SimpleSelect } from "../../registry/ui/simple-select";
import { StepTrack } from "../../registry/ui/step-track";
import { TextMorph } from "../../registry/ui/text-morph";
import { formatDateRange } from "../../registry/ui/time-format";
import { useUiLocale } from "../../registry/ui/ui-text";
import { useNarrow } from "../../registry/ui/use-narrow";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "経費精算", zh: "费用报销", en: "Expense report" },
  group: "screens",
  topic: "app",
};

export const texts = defineTexts({
  ja: {
    exampleReport: "4ステップの経費精算",
    exampleStates: "下書き、差し戻し、未送信、振込済み",
    title: "出張経費の精算",
    saved: "保存済み",
    saving: "保存中",
    steps: "手順",
    trip: "出張",
    costs: "費用",
    receipts: "領収書",
    check: "確認",
    purpose: "目的",
    purposeValue: "春の展示会",
    place: "出張先",
    placeValue: "大阪",
    dates: "期間",
    project: "プロジェクト",
    projectHint: "プロジェクトを選択",
    fair: "展示会",
    sales: "営業",
    hiring: "採用",
    hotel: "宿泊",
    train: "鉄道",
    taxi: "タクシー",
    meal: "食事",
    other: "その他",
    kind: "費目",
    amountOf: (name: string) => `${name}の金額`,
    remove: (name: string) => `${name}を削除`,
    addCost: "費用を追加",
    total: "合計",
    allCosts: "費用と領収書",
    attached: "添付済み",
    lost: "紛失",
    noReceipt: "領収書がない場合",
    hotelFile: "hotel-osaka.pdf",
    trainFile: "shinkansen-ticket.pdf",
    back: "戻る",
    next: "次へ",
    fixTitle: (n: string) => `${n}件の未入力があります`,
    fixOne: "1件の未入力があります",
    needPurpose: "目的を入力してください",
    needPlace: "出張先を入力してください",
    needAmount: (name: string) => `${name}の金額を入力してください`,
    needReceipt: (name: string) => `${name}の領収書を添付してください`,
    change: "変更",
    changePart: (name: string) => `${name}を変更`,
    files: "添付ファイル",
    without: "領収書なし",
    send: "申請する",
    sentTitle: (name: string) => `${name}に申請しました`,
    manager: "佐藤 健一",
    sentText: (sum: string) => `${sum}は1月8日までに口座へ振り込まれます。`,
    newReport: "新規作成",
    report: "大阪 春の展示会",
    state: "状態",
    stateDraft: "下書き",
    stateReturned: "差し戻し",
    stateFailed: "未送信",
    statePaid: "振込済み",
    sent: "申請",
    approved: "承認",
    paid: "振込",
    draftTitle: "4ステップ中2ステップ完了",
    draftText: "昨日の18:20に自動保存されました。",
    returnedTitle: (name: string) => `${name}からの確認メッセージ`,
    returnedText:
      "ホテルの領収書の下部が切れています。もう一度撮影してもらえますか？",
    failedTitle: "送信できませんでした",
    failedText: "オフラインです。入力内容はすべてこの端末に保存されています。",
    paidTitle: (sum: string) => `${sum}を振り込みました`,
    paidText: "1月6日に口座へ入金されました。",
    goOn: "続きを入力",
    newPhoto: "撮り直す",
    tryAgain: "再試行",
    similar: "複製して作成",
    currency: "JPY",
    rate: 100,
  },
  zh: {
    exampleReport: "四步完成差旅报销",
    exampleStates: "草稿、退回、未发送、已打款",
    title: "差旅报销",
    saved: "已保存",
    saving: "保存中",
    steps: "步骤",
    trip: "行程",
    costs: "费用",
    receipts: "票据",
    check: "核对",
    purpose: "事由",
    purposeValue: "春季展会",
    place: "地点",
    placeValue: "杭州",
    dates: "日期",
    project: "项目",
    projectHint: "选择项目",
    fair: "展会活动",
    sales: "销售业务",
    hiring: "校园与社会招聘",
    hotel: "住宿",
    train: "火车",
    taxi: "打车",
    meal: "餐饮",
    other: "其他",
    kind: "费用类型",
    amountOf: (name: string) => `${name}金额`,
    remove: (name: string) => `删除${name}`,
    addCost: "添加费用",
    total: "合计",
    allCosts: "费用与票据",
    attached: "已附票据",
    lost: "票据遗失",
    noReceipt: "没有票据？",
    hotelFile: "hotel-hangzhou.pdf",
    trainFile: "train-ticket.pdf",
    back: "上一步",
    next: "继续",
    fixTitle: (n: string) => `还有 ${n} 项待补充`,
    fixOne: "还有 1 项待补充",
    needPurpose: "请填写出差事由",
    needPlace: "请填写出差地点",
    needAmount: (name: string) => `请填写${name}金额`,
    needReceipt: (name: string) => `请添加${name}票据`,
    change: "修改",
    changePart: (name: string) => `修改${name}`,
    files: "附件",
    without: "无票据",
    send: "提交报销",
    sentTitle: (name: string) => `已提交给${name}`,
    manager: "陈默",
    sentText: (sum: string) => `${sum}将于 1 月 8 日前打入你的账户。`,
    newReport: "新建报销",
    report: "杭州春季展会",
    state: "状态",
    stateDraft: "草稿",
    stateReturned: "已退回",
    stateFailed: "未发送",
    statePaid: "已打款",
    sent: "已提交",
    approved: "已审批",
    paid: "已打款",
    draftTitle: "已完成四步中的两步",
    draftText: "上次修改于昨天 18:20。",
    returnedTitle: (name: string) => `${name}发来提问`,
    returnedText: "酒店发票底部没拍全，方便重新拍一张吗？",
    failedTitle: "报销单未发送",
    failedText: "当前处于离线状态，所有内容已保存在本设备。",
    paidTitle: (sum: string) => `已打款 ${sum}`,
    paidText: "已于 1 月 6 日到账。",
    goOn: "继续填写",
    newPhoto: "重新拍照",
    tryAgain: "重试",
    similar: "复制为新报销",
    currency: "CNY",
    rate: 5,
  },
  en: {
    exampleReport: "A report in four steps",
    exampleStates: "Draft, sent back, not sent, paid",
    title: "Travel expenses",
    saved: "Saved",
    saving: "Saving",
    steps: "Steps",
    trip: "Trip",
    costs: "Expenses",
    receipts: "Receipts",
    check: "Review",
    purpose: "Purpose",
    purposeValue: "Spring trade show",
    place: "Location",
    placeValue: "Chicago",
    dates: "Dates",
    project: "Project",
    projectHint: "Choose a project",
    fair: "Trade shows",
    sales: "Sales",
    hiring: "Recruiting",
    hotel: "Hotel",
    train: "Train",
    taxi: "Taxi",
    meal: "Meal",
    other: "Other",
    kind: "Expense type",
    amountOf: (name: string) => `Amount for ${name}`,
    remove: (name: string) => `Remove ${name}`,
    addCost: "Add expense",
    total: "Total",
    allCosts: "Expenses and receipts",
    attached: "Receipt added",
    lost: "Receipt lost",
    noReceipt: "Lost receipt?",
    hotelFile: "hotel-chicago.pdf",
    trainFile: "train-ticket.pdf",
    back: "Back",
    next: "Continue",
    fixTitle: (n: string) => `${n} items need attention`,
    fixOne: "1 item needs attention",
    needPurpose: "Enter a purpose",
    needPlace: "Enter a location",
    needAmount: (name: string) => `Enter an amount for ${name}`,
    needReceipt: (name: string) => `Add a receipt for ${name}`,
    change: "Edit",
    changePart: (name: string) => `Edit ${name}`,
    files: "Files",
    without: "No receipt",
    send: "Submit report",
    sentTitle: (name: string) => `Sent to ${name}`,
    manager: "Jonas Weber",
    sentText: (sum: string) => `${sum} will arrive in your account by Jan 8.`,
    newReport: "New report",
    report: "Spring trade show in Chicago",
    state: "Status",
    stateDraft: "Draft",
    stateReturned: "Sent back",
    stateFailed: "Not sent",
    statePaid: "Paid",
    sent: "Sent",
    approved: "Approved",
    paid: "Paid",
    draftTitle: "2 of 4 steps complete",
    draftText: "Last edited yesterday at 6:20 PM.",
    returnedTitle: (name: string) => `Question from ${name}`,
    returnedText:
      "The bottom of the hotel receipt is cut off. Could you take another photo?",
    failedTitle: "Report not sent",
    failedText: "You're offline. Your changes are saved on this device.",
    paidTitle: (sum: string) => `${sum} paid`,
    paidText: "Deposited in your account on Jan 6.",
    goOn: "Continue",
    newPhoto: "Retake photo",
    tryAgain: "Try again",
    similar: "Duplicate",
    currency: "USD",
    rate: 1,
  },
});

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

type Step = "trip" | "costs" | "receipts" | "check";
const order: readonly Step[] = ["trip", "costs", "receipts", "check"];

type Kind = "hotel" | "train" | "taxi" | "meal" | "other";
type Project = "fair" | "sales" | "hiring";

interface Cost {
  readonly id: number;
  readonly kind: Kind;
  readonly amount: number | null;
  readonly isLost?: boolean;
}

interface Receipt {
  readonly id: number;
  readonly cost: number | undefined;
  readonly name: string;
  readonly bytes: number;
  // From 0 to 100.
  readonly sent: number;
}

interface Report {
  readonly purpose: string;
  readonly place: string;
  readonly dates: DayRange;
  readonly project: Project | undefined;
  readonly costs: readonly Cost[];
  readonly receipts: readonly Receipt[];
}

interface Problem {
  // The id of the field it leads to.
  readonly field: string;
  readonly text: string;
}

function useKinds(): Readonly<Record<Kind, readonly [string, LucideIcon]>> {
  const t = useTexts(texts);
  return {
    hotel: [t.hotel, BedDouble],
    train: [t.train, TrainFront],
    taxi: [t.taxi, CarTaxiFront],
    meal: [t.meal, UtensilsCrossed],
    other: [t.other, ReceiptText],
  };
}

function useMoney() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  return (amount: number) =>
    formatMoney(amount, { currency: t.currency, locale, short: true });
}

const totalOf = (costs: readonly Cost[]) =>
  costs.reduce((sum, { amount }) => sum + (amount ?? 0), 0);

function useProblems({ purpose, place, project, costs, receipts }: Report) {
  const t = useTexts(texts);
  const kinds = useKinds();
  const none: readonly Problem[] = [];
  return {
    trip: [
      purpose.trim() === "" && { field: "purpose", text: t.needPurpose },
      place.trim() === "" && { field: "place", text: t.needPlace },
      project === undefined && { field: "project", text: t.projectHint },
    ].filter((each) => each !== false),
    costs: costs
      .filter(({ amount }) => !amount)
      .map(({ id, kind }) => ({
        field: `amount-${id}`,
        text: t.needAmount(kinds[kind][0]),
      })),
    receipts: costs
      .filter(
        ({ id, isLost }) =>
          !isLost && !receipts.some(({ cost }) => cost === id),
      )
      .map(({ id, kind }) => ({
        field: `lost-${id}`,
        text: t.needReceipt(kinds[kind][0]),
      })),
    check: none,
  };
}

interface StepProps {
  readonly report: Report;
  readonly problems: readonly Problem[];
  readonly onChange: (change: Partial<Report>) => void;
}

const problemOf = (problems: readonly Problem[], field: string) =>
  problems.find((each) => each.field === field)?.text;

function Trip({ report, problems, onChange }: StepProps) {
  const t = useTexts(texts);
  const isPhone = useNarrow(600);
  const purpose = problemOf(problems, "purpose");
  const place = problemOf(problems, "place");
  const project = problemOf(problems, "project");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${isPhone ? 1 : 2}, minmax(0, 1fr))`,
        gap: "var(--space-2) var(--space-8)",
      }}
    >
      <Field invalid={purpose !== undefined}>
        <FieldLabel>{t.purpose}</FieldLabel>
        <Input
          id="purpose"
          value={report.purpose}
          onChange={(event) => onChange({ purpose: event.target.value })}
        />
        <FieldMessage error={purpose} />
      </Field>
      <Field invalid={place !== undefined}>
        <FieldLabel>{t.place}</FieldLabel>
        <Input
          id="place"
          value={report.place}
          onChange={(event) => onChange({ place: event.target.value })}
        />
        <FieldMessage error={place} />
      </Field>
      <Field>
        <FieldLabel>{t.dates}</FieldLabel>
        <DatePicker
          label={t.dates}
          mode="range"
          clearable={false}
          max="2026-12-18"
          value={report.dates}
          onValueChange={(dates) => onChange({ dates })}
        />
        <FieldMessage />
      </Field>
      <Field invalid={project !== undefined}>
        <FieldLabel>{t.project}</FieldLabel>
        <div id="project">
          <SimpleSelect<Project>
            label={t.project}
            placeholder={t.projectHint}
            options={[
              { value: "fair", label: t.fair },
              { value: "sales", label: t.sales },
              { value: "hiring", label: t.hiring },
            ]}
            value={report.project}
            onValueChange={(next) => onChange({ project: next })}
          />
        </div>
        <FieldMessage error={project} />
      </Field>
    </div>
  );
}

function Costs({ report, problems, onChange }: StepProps) {
  const t = useTexts(texts);
  const isPhone = useNarrow(600);
  const kinds = useKinds();
  const money = useMoney();
  const nextId = useRef(100);
  const { costs } = report;
  const put = (id: number, change: Partial<Cost>) =>
    onChange({
      costs: costs.map((each) =>
        each.id === id ? { ...each, ...change } : each,
      ),
    });
  return (
    <div style={column}>
      <ul
        style={{
          display: "grid",
          gap: isPhone ? "var(--space-8)" : "var(--space-4)",
          margin: 0,
          padding: 0,
          listStyle: "none",
        }}
      >
        {costs.map(({ id, kind, amount }) => {
          const name = kinds[kind][0];
          return (
            <li
              key={id}
              style={{
                display: "grid",
                gridTemplateColumns: isPhone
                  ? "minmax(0, 1fr) auto"
                  : "minmax(0, 1fr) 168px auto",
                gap: "var(--space-4)",
              }}
            >
              <SimpleSelect<Kind>
                label={t.kind}
                options={(Object.keys(kinds) as Kind[]).map((value) => ({
                  value,
                  label: kinds[value][0],
                  icon: kinds[value][1],
                }))}
                value={kind}
                onValueChange={(next) => put(id, { kind: next })}
                style={{ gridColumn: isPhone ? "1 / -1" : undefined }}
              />
              <Field
                invalid={problemOf(problems, `amount-${id}`) !== undefined}
              >
                <NumberField
                  id={`amount-${id}`}
                  label={t.amountOf(name)}
                  min={0}
                  steppers={false}
                  format={{ style: "currency", currency: t.currency }}
                  value={amount}
                  onValueChange={(next) => put(id, { amount: next })}
                />
              </Field>
              <IconButton
                label={t.remove(name)}
                tone="plain"
                tooltipAlign="end"
                disabled={costs.length === 1}
                onClick={() =>
                  onChange({ costs: costs.filter((each) => each.id !== id) })
                }
              >
                <Icon icon={X} />
              </IconButton>
            </li>
          );
        })}
      </ul>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          leading={<Icon icon={Plus} />}
          onClick={() =>
            onChange({
              costs: [
                ...costs,
                { id: nextId.current++, kind: "meal", amount: null },
              ],
            })
          }
        >
          {t.addCost}
        </Button>
        <span
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "var(--space-4)",
            marginInlineStart: "auto",
          }}
        >
          <strong>{t.total}</strong>
          <strong style={{ fontSize: "var(--text-title)" }}>
            <TextMorph text={money(totalOf(costs))} />
          </strong>
        </span>
      </div>
    </div>
  );
}

function Receipts({ report, onChange }: StepProps) {
  const t = useTexts(texts);
  const kinds = useKinds();
  const money = useMoney();
  const nextId = useRef(100);
  const { costs, receipts } = report;
  const isSending = receipts.some(({ sent }) => sent < 100);
  // Stands in for the way to your server.
  useEffect(() => {
    if (!isSending) return undefined;
    const timer = window.setTimeout(
      () =>
        onChange({
          receipts: receipts.map((each) => ({
            ...each,
            sent: Math.min(each.sent + 20, 100),
          })),
        }),
      250,
    );
    return () => window.clearTimeout(timer);
  });
  // Each new file belongs to the next cost that has none.
  const take = (files: readonly File[]) => {
    const open = costs.filter(
      ({ id, isLost }) => !isLost && !receipts.some(({ cost }) => cost === id),
    );
    onChange({
      receipts: [
        ...receipts,
        ...files.map((file, index) => ({
          id: nextId.current++,
          cost: open[index]?.id,
          name: file.name,
          bytes: file.size,
          sent: 0,
        })),
      ],
    });
  };
  return (
    <div style={{ ...column, gap: "var(--space-12)" }}>
      <FileDrop
        multiple
        accept="image/*, .pdf"
        maxBytes={10_000_000}
        onFiles={take}
      >
        {receipts.map(({ id, name, bytes, sent }) => (
          <Attachment
            key={id}
            name={name}
            bytes={bytes}
            progress={sent < 100 ? sent : undefined}
            onRemove={() =>
              onChange({ receipts: receipts.filter((each) => each.id !== id) })
            }
          />
        ))}
      </FileDrop>
      <List
        aria-label={t.allCosts}
        divided
        style={{ marginInline: "calc(var(--space-8) * -1)" }}
      >
        {costs.map((cost) => {
          const [name, icon] = kinds[cost.kind];
          const hasFile = receipts.some((each) => each.cost === cost.id);
          return (
            <ListItem key={cost.id}>
              <ListRow render={<div />}>
                <Icon icon={icon} sign />
                <ListText
                  title={name}
                  description={money(cost.amount ?? 0)}
                  status={
                    hasFile ? (
                      <Badge tone="success">{t.attached}</Badge>
                    ) : cost.isLost ? (
                      <Badge>{t.lost}</Badge>
                    ) : (
                      <Button
                        id={`lost-${cost.id}`}
                        tone="secondary"
                        size="compact"
                        onClick={() =>
                          onChange({
                            costs: costs.map((each) =>
                              each.id === cost.id
                                ? { ...each, isLost: true }
                                : each,
                            ),
                          })
                        }
                      >
                        {t.noReceipt}
                      </Button>
                    )
                  }
                />
              </ListRow>
            </ListItem>
          );
        })}
      </List>
    </div>
  );
}

interface PartProps {
  readonly name: string;
  readonly onEdit: () => void;
  readonly children: ReactNode;
}

function Part({ name, onEdit, children }: PartProps) {
  const t = useTexts(texts);
  return (
    <section style={{ ...column, gap: "var(--space-4)" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h3
          style={{
            margin: 0,
            color: "var(--color-text-strong)",
            fontSize: "var(--text-heading)",
            lineHeight: "var(--leading-heading)",
          }}
        >
          {name}
        </h3>
        <Button
          tone="ghost"
          size="compact"
          aria-label={t.changePart(name)}
          onClick={onEdit}
        >
          {t.change}
        </Button>
      </div>
      {children}
    </section>
  );
}

interface CheckProps {
  readonly report: Report;
  readonly onEdit: (step: Step) => void;
}

function Check({ report, onEdit }: CheckProps) {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const kinds = useKinds();
  const money = useMoney();
  const { purpose, place, dates, project, costs, receipts } = report;
  const projects = { fair: t.fair, sales: t.sales, hiring: t.hiring };
  const lost = costs.filter(({ isLost }) => isLost);
  const time = (day: string) => new Date(`${day}T12:00`).getTime();
  const list = new Intl.ListFormat(locale, { type: "unit" });
  return (
    <div style={{ ...column, gap: "var(--space-12)" }}>
      <Part name={t.trip} onEdit={() => onEdit("trip")}>
        <DescriptionList
          items={[
            [t.purpose, purpose],
            [t.place, place],
            [
              t.dates,
              formatDateRange(time(dates.from), time(dates.to), locale),
            ],
            [t.project, project === undefined ? "" : projects[project]],
          ]}
        />
      </Part>
      <Part name={t.costs} onEdit={() => onEdit("costs")}>
        <OrderSummary
          items={[]}
          parts={costs.map(({ kind, amount }) => [
            kinds[kind][0],
            money(amount ?? 0),
          ])}
          total={money(totalOf(costs))}
        />
      </Part>
      <Part name={t.receipts} onEdit={() => onEdit("receipts")}>
        <DescriptionList
          items={[
            [t.files, list.format(receipts.map(({ name }) => name))],
            ...(lost.length === 0
              ? []
              : [
                  [
                    t.without,
                    list.format(lost.map(({ kind }) => kinds[kind][0])),
                  ] as const,
                ]),
          ]}
        />
      </Part>
    </div>
  );
}

const bringIntoView = (element: HTMLElement | null) =>
  element?.scrollIntoView({ block: "nearest", behavior: "smooth" });

interface ProblemsProps {
  readonly problems: readonly Problem[];
}

// Every error leads to its field.
function Problems({ problems }: ProblemsProps) {
  const t = useTexts(texts);
  return (
    <Notice
      ref={bringIntoView}
      tone="danger"
      emphasis="strong"
      title={
        problems.length === 1 ? t.fixOne : t.fixTitle(String(problems.length))
      }
    >
      <ul
        style={{
          display: "grid",
          justifyItems: "start",
          gap: "var(--space-2)",
          margin: 0,
          padding: 0,
          listStyle: "none",
        }}
      >
        {problems.map(({ field, text }) => (
          <li key={field}>
            <a
              href={`#${field}`}
              style={{ color: "inherit" }}
              onClick={(event) => {
                event.preventDefault();
                const place = document.getElementById(field);
                (place?.querySelector("button") ?? place)?.focus();
              }}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </Notice>
  );
}

function ExpenseReport() {
  const t = useTexts(texts);
  const money = useMoney();
  const first: Report = {
    purpose: t.purposeValue,
    place: t.placeValue,
    dates: { from: "2026-12-14", to: "2026-12-16" },
    project: "fair",
    costs: [
      { id: 1, kind: "hotel", amount: 268 * t.rate },
      { id: 2, kind: "train", amount: 94 * t.rate },
      { id: 3, kind: "taxi", amount: null },
    ],
    receipts: [
      { id: 1, cost: 1, name: t.hotelFile, bytes: 248_000, sent: 100 },
      { id: 2, cost: 2, name: t.trainFile, bytes: 91_000, sent: 100 },
    ],
  };
  const [report, setReport] = useState(first);
  const [step, setStep] = useState<Step>("costs");
  const [reached, setReached] = useState<Step>("costs");
  const [isChecked, setIsChecked] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [saved, setSaved] = useState(report);
  const problems = useProblems(report);
  const shown = isChecked ? problems[step] : [];

  // Stands in for keeping it on your server after every change.
  useEffect(() => {
    const timer = window.setTimeout(() => setSaved(report), 700);
    return () => window.clearTimeout(timer);
  }, [report]);

  const go = (next: Step) => {
    setIsChecked(false);
    setStep(next);
    if (order.indexOf(next) > order.indexOf(reached)) setReached(next);
  };
  const goOn = async () => {
    if (problems[step].length > 0) {
      setIsChecked(true);
      return false;
    }
    if (step !== "check") {
      // Who came to change one thing goes back to the check.
      go(
        reached === "check"
          ? "check"
          : (order[order.indexOf(step) + 1] ?? "check"),
      );
      return false;
    }
    const wrong = order.find((each) => problems[each].length > 0);
    if (wrong !== undefined) {
      go(wrong);
      setIsChecked(true);
      return false;
    }
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1400);
    });
    window.setTimeout(() => setIsSent(true), 700);
    return undefined;
  };
  const part = {
    report,
    problems: shown,
    onChange: (change: Partial<Report>) =>
      setReport((now) => ({ ...now, ...change })),
  };
  return (
    <div style={{ height: 760 }}>
      <Page>
        <ScrollArea style={{ flex: 1 }}>
          <main
            style={{
              ...column,
              gap: "var(--space-12)",
              maxWidth: 640,
              marginInline: "auto",
              // The scroll bar has its own 16 px at the end.
              padding: "var(--space-12) 0 var(--space-12) var(--space-8)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: "var(--space-8)",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  color: "var(--color-text-strong)",
                  fontSize: "var(--text-page)",
                  lineHeight: "var(--leading-page)",
                }}
              >
                {t.title}
              </h2>
              <span
                role="status"
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                <TextMorph text={saved === report ? t.saved : t.saving} />
              </span>
            </div>
            {!isSent && (
              <StepTrack
                label={t.steps}
                steps={[
                  { id: "trip", label: t.trip },
                  { id: "costs", label: t.costs },
                  { id: "receipts", label: t.receipts },
                  { id: "check", label: t.check },
                ]}
                current={step}
                reached={reached}
                onCurrentChange={(next) => go(next as Step)}
              />
            )}
            <Form onFormSubmit={goOn}>
              <Card>
                <ContentTransition value={isSent ? "sent" : step}>
                  {isSent ? (
                    <EmptyState
                      icon={CircleCheckBig}
                      title={t.sentTitle(t.manager)}
                      description={t.sentText(money(totalOf(report.costs)))}
                      actions={
                        <Button
                          tone="primary"
                          onClick={() => {
                            setReport({
                              ...first,
                              purpose: "",
                              place: "",
                              project: undefined,
                              costs: [{ id: 9, kind: "train", amount: null }],
                              receipts: [],
                            });
                            setStep("trip");
                            setReached("trip");
                            setIsSent(false);
                          }}
                        >
                          {t.newReport}
                        </Button>
                      }
                    />
                  ) : step === "trip" ? (
                    <Trip {...part} />
                  ) : step === "costs" ? (
                    <Costs {...part} />
                  ) : step === "receipts" ? (
                    <Receipts {...part} />
                  ) : (
                    <Check report={report} onEdit={go} />
                  )}
                </ContentTransition>
                {!isSent && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: "var(--group-gap)",
                    }}
                  >
                    {step !== "trip" && (
                      <Button
                        tone="ghost"
                        onClick={() =>
                          go(order[order.indexOf(step) - 1] ?? "trip")
                        }
                      >
                        {t.back}
                      </Button>
                    )}
                    <FormSubmit>
                      {step === "check" ? t.send : t.next}
                    </FormSubmit>
                  </div>
                )}
                {shown.length > 0 && <Problems problems={shown} />}
              </Card>
            </Form>
          </main>
        </ScrollArea>
      </Page>
    </div>
  );
}

function WhatBecameOfIt() {
  const t = useTexts(texts);
  const money = useMoney();
  const sum = money(400 * t.rate);
  const [state, setState] = useState("returned");
  return (
    <div style={{ ...column, alignItems: "center", width: 520 }}>
      <SegmentedControl
        label={t.state}
        widths="own"
        options={[
          { value: "draft", label: t.stateDraft },
          { value: "returned", label: t.stateReturned },
          { value: "failed", label: t.stateFailed },
          { value: "paid", label: t.statePaid },
        ]}
        value={state}
        onValueChange={setState}
      />
      <Card style={{ gap: "var(--space-8)", width: "100%" }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: "var(--space-8)",
            fontSize: "var(--text-title)",
            lineHeight: "var(--leading-title)",
          }}
        >
          <strong>{t.report}</strong>
          <strong style={{ whiteSpace: "nowrap" }}>{sum}</strong>
        </div>
        {state === "draft" ? (
          <Notice title={t.draftTitle}>{t.draftText}</Notice>
        ) : state === "returned" ? (
          <Notice tone="warning" title={t.returnedTitle(t.manager)}>
            {t.returnedText}
          </Notice>
        ) : state === "failed" ? (
          <Notice tone="danger" title={t.failedTitle}>
            {t.failedText}
          </Notice>
        ) : (
          <Notice tone="success" title={t.paidTitle(sum)}>
            {t.paidText}
          </Notice>
        )}
        {(state === "returned" || state === "paid") && (
          <StepTrack
            label={t.state}
            steps={[
              { id: "sent", label: t.sent },
              {
                id: "approved",
                label: state === "returned" ? t.stateReturned : t.approved,
                failed: state === "returned",
              },
              { id: "paid", label: t.paid },
            ]}
            current={state === "returned" ? "approved" : "paid"}
          />
        )}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            tone="primary"
            onClick={() => setState(state === "paid" ? "draft" : "paid")}
          >
            {state === "draft"
              ? t.goOn
              : state === "returned"
                ? t.newPhoto
                : state === "failed"
                  ? t.tryAgain
                  : t.similar}
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default function ExpenseReportDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleReport} flush of={ExpenseReport} />
      <Example title={t.exampleStates} ground="desk" of={WhatBecameOfIt} />
    </Examples>
  );
}
