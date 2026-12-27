import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { NumberField } from "../../registry/ui/number-field";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "数値フィールド", zh: "数字输入框", en: "Number field" },
  group: "inputs",
  order: 6,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "上下キーで1ずつ、Shift + 上下キーで10ずつ増減します。",
    unit: "単位付き",
    limits: "範囲とステップ",
    money: "金額",
    moneyNote:
      "金額など桁の大きい値では、steppers={false} で増減ボタンを非表示にできます。",
    percent: "パーセント表示",
    sizes: "サイズ",
    empty: "未入力",
    disabled: "無効",
    readOnly: "読み取り専用",
    invalid: "エラー",
    over: "定員の30名を超えています",
    time: "時間",
    minutes: "分",
    people: "人数",
    amount: "金額",
    rate: "割合",
    limit: "上限",
    noLimit: "上限なし",
    items: "件",
    scene: "会議室の料金",
    persons: "名",
    upTo: "定員は30名です",
    perPerson: "1名あたりの料金",
    price: 4800,
    yen: "円",
    sum: "合計",
    sign: "¥",
  },
  zh: {
    basic: "基本用法",
    basicNote: "按上下方向键增减数值，按住 Shift 按 10 倍步长增减。",
    unit: "带单位",
    limits: "范围与步长",
    money: "金额",
    moneyNote: "输入金额等较大数值时，可以隐藏加减按钮。",
    percent: "百分比",
    sizes: "尺寸",
    empty: "空值",
    disabled: "禁用",
    readOnly: "只读",
    invalid: "校验未通过",
    over: "超出 30 人上限",
    time: "时长",
    minutes: "分钟",
    people: "人数",
    amount: "金额",
    rate: "百分比",
    limit: "上限",
    noLimit: "不限",
    items: "件",
    scene: "会议室费用",
    persons: "人",
    upTo: "最多可容纳 30 人",
    perPerson: "每人费用",
    price: 4800,
    yen: "元",
    sum: "合计",
    sign: "¥",
  },
  en: {
    basic: "Basic",
    basicNote: "Use the arrow keys to step by 1, or hold Shift to step by 10.",
    unit: "With unit",
    limits: "Min, max, and step",
    money: "Currency",
    moneyNote:
      "Hide the stepper buttons when users enter large numbers like prices.",
    percent: "Percentage",
    sizes: "Sizes",
    empty: "Empty",
    disabled: "Disabled",
    readOnly: "Read-only",
    invalid: "Invalid",
    over: "Maximum capacity is 30 people",
    time: "Duration",
    minutes: "min",
    people: "People",
    amount: "Amount",
    rate: "Percent",
    limit: "Limit",
    noLimit: "Unlimited",
    items: "items",
    scene: "Team offsite budget",
    persons: "people",
    upTo: "Up to 30 people",
    perPerson: "Price per person",
    price: 4800,
    yen: "USD",
    sum: "Total",
    sign: "¥",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <NumberField label={t.people} defaultValue={1} style={{ width: 184 }} />
  );
}

function WithUnit() {
  const t = useTexts(texts);
  return (
    <NumberField
      label={t.time}
      defaultValue={30}
      unit={t.minutes}
      style={{ width: 184 }}
    />
  );
}

function Limits() {
  const t = useTexts(texts);
  return (
    <NumberField
      label={t.time}
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit={t.minutes}
      style={{ width: 184 }}
    />
  );
}

function Money() {
  const t = useTexts(texts);
  return (
    <NumberField
      label={t.amount}
      defaultValue={128000}
      step={1000}
      leading={t.sign}
      steppers={false}
      style={{ width: 184 }}
    />
  );
}

function Percent() {
  const t = useTexts(texts);
  return (
    <NumberField
      label={t.rate}
      defaultValue={0.35}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 184 }}
    />
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size" wide>
      <NumberField
        size="large"
        label={t.time}
        defaultValue={30}
        unit={t.minutes}
      />
      <NumberField
        size="regular"
        label={t.time}
        defaultValue={30}
        unit={t.minutes}
      />
      <NumberField
        size="small"
        label={t.time}
        defaultValue={30}
        unit={t.minutes}
      />
      <NumberField
        size="compact"
        label={t.time}
        defaultValue={30}
        unit={t.minutes}
      />
    </Variants>
  );
}

function Empty() {
  const t = useTexts(texts);
  return (
    <NumberField
      label={t.limit}
      placeholder={t.noLimit}
      unit={t.items}
      style={{ width: 184 }}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <NumberField
      disabled
      label={t.time}
      defaultValue={45}
      unit={t.minutes}
      style={{ width: 184 }}
    />
  );
}

function ReadOnly() {
  const t = useTexts(texts);
  return (
    <NumberField
      readOnly
      label={t.time}
      defaultValue={45}
      unit={t.minutes}
      style={{ width: 184 }}
    />
  );
}

function Invalid() {
  const t = useTexts(texts);
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>{t.people}</FieldLabel>
      <NumberField defaultValue={42} unit={t.persons} />
      <FieldMessage error={t.over} />
    </Field>
  );
}

function RoomCost() {
  const t = useTexts(texts);
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(t.price);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>{t.people}</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit={t.persons}
        />
        <FieldMessage>{t.upTo}</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>{t.perPerson}</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit={t.yen}
        />
      </Field>
      <p
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          margin: 0,
        }}
      >
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          {t.sum}
        </span>
        <strong
          className="ui-tabular"
          style={{ fontSize: "var(--text-subtitle)" }}
        >
          {((people ?? 0) * (price ?? 0)).toLocaleString()} {t.yen}
        </strong>
      </p>
    </div>
  );
}

export default function NumberFieldDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.unit} of={WithUnit} />
      <Example title={t.limits} of={Limits} />
      <Example title={t.money} note={t.moneyNote} of={Money} />
      <Example title={t.percent} of={Percent} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.empty} of={Empty} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.readOnly} of={ReadOnly} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.scene} of={RoomCost} />
    </Examples>
  );
}
