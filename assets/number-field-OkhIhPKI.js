var e={texts:{basic:`基本用法`,basicNote:`按上下方向鍵每次增減 1，按住 Shift 則每次增減 10。`,unit:`加上單位`,limits:`上下限與增減幅度`,money:`金額`,moneyNote:`輸入金額等較大數值時，建議隱藏兩側的增減按鈕。`,percent:`百分比`,sizes:`尺寸`,empty:`空白與預設提示`,disabled:`停用`,readOnly:`唯讀`,invalid:`驗證錯誤`,over:`人數上限為 30 人`,time:`時間長度`,minutes:`分鐘`,people:`人數`,amount:`金額`,rate:`比例`,limit:`上限`,noLimit:`無上限`,items:`筆`,scene:`部門聚會預算試算`,persons:`人`,upTo:`最多 30 人`,perPerson:`每人費用`,price:1500,yen:`元`,sum:`合計`,sign:`NT$`},code:{basic:`import { NumberField } from "./ui/number-field";

export function Basic() {
  return <NumberField label="人數" defaultValue={1} style={{ width: 184 }} />;
}`,"with-unit":`import { NumberField } from "./ui/number-field";

export function WithUnit() {
  return (
    <NumberField
      label="時間長度"
      defaultValue={30}
      unit="分鐘"
      style={{ width: 184 }}
    />
  );
}`,limits:`import { NumberField } from "./ui/number-field";

export function Limits() {
  return (
    <NumberField
      label="時間長度"
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit="分鐘"
      style={{ width: 184 }}
    />
  );
}`,money:`import { NumberField } from "./ui/number-field";

export function Money() {
  return (
    <NumberField
      label="金額"
      defaultValue={128000}
      step={1000}
      leading="NT$"
      steppers={false}
      style={{ width: 184 }}
    />
  );
}`,percent:`import { NumberField } from "./ui/number-field";

export function Percent() {
  return (
    <NumberField
      label="比例"
      defaultValue={0.35}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 184 }}
    />
  );
}`,sizes:`import { NumberField } from "./ui/number-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <NumberField
        size="large"
        label="時間長度"
        defaultValue={30}
        unit="分鐘"
      />
      <NumberField
        size="regular"
        label="時間長度"
        defaultValue={30}
        unit="分鐘"
      />
      <NumberField
        size="small"
        label="時間長度"
        defaultValue={30}
        unit="分鐘"
      />
      <NumberField
        size="compact"
        label="時間長度"
        defaultValue={30}
        unit="分鐘"
      />
    </div>
  );
}`,empty:`import { NumberField } from "./ui/number-field";

export function Empty() {
  return (
    <NumberField
      label="上限"
      placeholder="無上限"
      unit="筆"
      style={{ width: 184 }}
    />
  );
}`,disabled:`import { NumberField } from "./ui/number-field";

export function Disabled() {
  return (
    <NumberField
      disabled
      label="時間長度"
      defaultValue={45}
      unit="分鐘"
      style={{ width: 184 }}
    />
  );
}`,"read-only":`import { NumberField } from "./ui/number-field";

export function ReadOnly() {
  return (
    <NumberField
      readOnly
      label="時間長度"
      defaultValue={45}
      unit="分鐘"
      style={{ width: 184 }}
    />
  );
}`,invalid:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>人數</FieldLabel>
      <NumberField defaultValue={42} unit="人" />
      <FieldMessage error="人數上限為 30 人" />
    </Field>
  );
}`,"room-cost":`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function RoomCost() {
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(1500);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>人數</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit="人"
        />
        <FieldMessage>最多 30 人</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>每人費用</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit="元"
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
          合計
        </span>
        <strong
          className="ui-tabular"
          style={{ fontSize: "var(--text-subtitle)" }}
        >
          {((people ?? 0) * (price ?? 0)).toLocaleString()} 元
        </strong>
      </p>
    </div>
  );
}`}};export{e as default};