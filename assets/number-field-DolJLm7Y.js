var e={texts:{basic:`기본`,basicNote:`위아래 방향키로 1씩, Shift를 누른 채로는 10씩 값을 조절합니다.`,unit:`단위 표시`,limits:`최솟값, 최댓값, 증감 단위`,money:`금액 입력`,moneyNote:`가격처럼 단위가 큰 숫자를 직접 입력할 때는 증감 버튼을 숨기는 편이 깔끔합니다.`,percent:`백분율`,sizes:`크기`,empty:`비어 있는 상태`,disabled:`비활성화`,readOnly:`읽기 전용`,invalid:`입력 오류`,over:`최대 수용 인원은 30명입니다`,time:`소요 시간`,minutes:`분`,people:`인원`,amount:`금액`,rate:`비율`,limit:`상한`,noLimit:`제한 없음`,items:`개`,scene:`팀 워크숍 예산 계산`,persons:`명`,upTo:`최대 30명까지 가능`,price:35e3,perPerson:`1인당 비용`,yen:`원`,sum:`합계`,sign:`₩`},code:{basic:`import { NumberField } from "./ui/number-field";

export function Basic() {
  return <NumberField label="인원" defaultValue={1} style={{ width: 184 }} />;
}`,"with-unit":`import { NumberField } from "./ui/number-field";

export function WithUnit() {
  return (
    <NumberField
      label="소요 시간"
      defaultValue={30}
      unit="분"
      style={{ width: 184 }}
    />
  );
}`,limits:`import { NumberField } from "./ui/number-field";

export function Limits() {
  return (
    <NumberField
      label="소요 시간"
      defaultValue={30}
      min={0}
      max={120}
      step={5}
      unit="분"
      style={{ width: 184 }}
    />
  );
}`,money:`import { NumberField } from "./ui/number-field";

export function Money() {
  return (
    <NumberField
      label="금액"
      defaultValue={128000}
      step={1000}
      leading="₩"
      steppers={false}
      style={{ width: 184 }}
    />
  );
}`,percent:`import { NumberField } from "./ui/number-field";

export function Percent() {
  return (
    <NumberField
      label="비율"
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
      <NumberField size="large" label="소요 시간" defaultValue={30} unit="분" />
      <NumberField
        size="regular"
        label="소요 시간"
        defaultValue={30}
        unit="분"
      />
      <NumberField size="small" label="소요 시간" defaultValue={30} unit="분" />
      <NumberField
        size="compact"
        label="소요 시간"
        defaultValue={30}
        unit="분"
      />
    </div>
  );
}`,empty:`import { NumberField } from "./ui/number-field";

export function Empty() {
  return (
    <NumberField
      label="상한"
      placeholder="제한 없음"
      unit="개"
      style={{ width: 184 }}
    />
  );
}`,disabled:`import { NumberField } from "./ui/number-field";

export function Disabled() {
  return (
    <NumberField
      disabled
      label="소요 시간"
      defaultValue={45}
      unit="분"
      style={{ width: 184 }}
    />
  );
}`,"read-only":`import { NumberField } from "./ui/number-field";

export function ReadOnly() {
  return (
    <NumberField
      readOnly
      label="소요 시간"
      defaultValue={45}
      unit="분"
      style={{ width: 184 }}
    />
  );
}`,invalid:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function Invalid() {
  return (
    <Field invalid style={{ width: 240 }}>
      <FieldLabel>인원</FieldLabel>
      <NumberField defaultValue={42} unit="명" />
      <FieldMessage error="최대 수용 인원은 30명입니다" />
    </Field>
  );
}`,"room-cost":`import { useState } from "react";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { NumberField } from "./ui/number-field";

export function RoomCost() {
  const [people, setPeople] = useState<number | null>(8);
  const [price, setPrice] = useState<number | null>(35000);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 320 }}>
      <Field>
        <FieldLabel>인원</FieldLabel>
        <NumberField
          value={people}
          onValueChange={setPeople}
          min={1}
          max={30}
          unit="명"
        />
        <FieldMessage>최대 30명까지 가능</FieldMessage>
      </Field>
      <Field>
        <FieldLabel>1인당 비용</FieldLabel>
        <NumberField
          value={price}
          onValueChange={setPrice}
          min={0}
          step={100}
          unit="원"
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
          합계
        </span>
        <strong
          className="ui-tabular"
          style={{ fontSize: "var(--text-subtitle)" }}
        >
          {((people ?? 0) * (price ?? 0)).toLocaleString()} 원
        </strong>
      </p>
    </div>
  );
}`}};export{e as default};