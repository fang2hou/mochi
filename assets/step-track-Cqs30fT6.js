var e={texts:{way:`배송 진행 단계`,wayNote:`current는 현재 머물러 있는 단계이며, 그 앞 단계는 모두 완료로 표시됩니다.`,moving:`단계 이동`,move:`다음 단계`,restart:`처음부터`,cancelled:`주문 취소`,label:`배송 현황`,ordered:`주문 완료`,packed:`상품 준비`,shipped:`배송 중`,delivered:`배송 완료`,orderedAt:`1월 19일`,packedAt:`1월 20일`,shippedAt:`1월 20일`,deliveredAt:`1월 21일`,withFacts:`주문 정보 함께 표시`,number:`주문번호`,arrival:`도착 예정`,sendTo:`배송지`,address:`서울특별시 마포구 성미산로 42, 302호`,press:`이전 단계로 이동`,pressNote:`reached까지의 단계를 누를 수 있으며 onCurrentChange로 해당 단계로 이동합니다.`,checkout:`주문 결제`,addressStep:`배송지`,shippingStep:`배송`,paymentStep:`결제`,checkStep:`확인`,place:`서울 성동구`,speed:`빠른 배송`,failedTitle:`실패한 단계`,declined:`카드 승인 거절`,retry:`다른 카드 사용`,form:`단계별 양식`,claim:`출장비 정산`,tripStep:`출장`,costsStep:`비용`,receiptsStep:`영수증`,sendStep:`제출`,next:`다음`,back:`이전`},code:{"on-its-way":`import { StepTrack } from "./ui/step-track";

export function OnItsWay() {
  return (
    <StepTrack
      style={{ width: 460 }}
      label="배송 현황"
      current="shipped"
      steps={[
        { id: "ordered", label: "주문 완료", note: "1월 19일" },
        { id: "packed", label: "상품 준비", note: "1월 20일" },
        { id: "shipped", label: "배송 중", note: "1월 20일" },
        { id: "delivered", label: "배송 완료", note: "1월 21일" },
      ]}
    />
  );
}`,"moving-on":`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function MovingOn() {
  const [at, setAt] = useState(0);
  const steps = [
    { id: "ordered", label: "주문 완료" },
    { id: "packed", label: "상품 준비" },
    { id: "shipped", label: "배송 중" },
    { id: "delivered", label: "배송 완료" },
  ];
  const isLast = at === steps.length - 1;
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <Button tone="secondary" onClick={() => setAt(isLast ? 0 : at + 1)}>
        {isLast ? "처음부터" : "다음 단계"}
      </Button>
      <StepTrack
        style={{ width: "100%" }}
        label="배송 현황"
        current={steps[at]?.id ?? "ordered"}
        steps={steps}
      />
    </div>
  );
}`,"going-back":`import { useState } from "react";
import { StepTrack } from "./ui/step-track";

export function GoingBack() {
  const [current, setCurrent] = useState("payment");
  return (
    <StepTrack
      style={{ width: 460 }}
      label="주문 결제"
      current={current}
      reached="payment"
      onCurrentChange={setCurrent}
      steps={[
        { id: "address", label: "배송지", note: "서울 성동구" },
        { id: "shipping", label: "배송", note: "빠른 배송" },
        { id: "payment", label: "결제" },
        { id: "check", label: "확인" },
      ]}
    />
  );
}`,"form-in-steps":`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function FormInSteps() {
  const [at, setAt] = useState(1);
  const [furthest, setFurthest] = useState(1);
  const steps = [
    { id: "trip", label: "출장" },
    { id: "costs", label: "비용" },
    { id: "receipts", label: "영수증" },
    { id: "send", label: "제출" },
  ];
  const goTo = (next: number) => {
    setAt(next);
    setFurthest(Math.max(furthest, next));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="ghost" disabled={at === 0} onClick={() => goTo(at - 1)}>
          이전
        </Button>
        <Button
          tone="primary"
          disabled={at === steps.length - 1}
          onClick={() => goTo(at + 1)}
        >
          다음
        </Button>
      </div>
      <StepTrack
        label="출장비 정산"
        current={steps[at]?.id ?? "trip"}
        reached={steps[furthest]?.id}
        onCurrentChange={(id) =>
          goTo(steps.findIndex((step) => step.id === id))
        }
        steps={steps}
      />
    </div>
  );
}`,"failed-step":`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function FailedStep() {
  const [current, setCurrent] = useState("payment");
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <StepTrack
        style={{ width: "100%" }}
        label="주문 결제"
        current={current}
        reached="payment"
        onCurrentChange={setCurrent}
        steps={[
          { id: "address", label: "배송지", note: "서울 성동구" },
          { id: "shipping", label: "배송", note: "빠른 배송" },
          {
            id: "payment",
            label: "결제",
            note: "카드 승인 거절",
            failed: true,
          },
          { id: "check", label: "확인" },
        ]}
      />
      <Button tone="secondary">다른 카드 사용</Button>
    </div>
  );
}`,cancelled:`import { StepTrack } from "./ui/step-track";

export function Cancelled() {
  return (
    <StepTrack
      cancelled
      style={{ width: 460 }}
      label="배송 현황"
      current="packed"
      steps={[
        { id: "ordered", label: "주문 완료" },
        { id: "packed", label: "상품 준비" },
        { id: "shipped", label: "배송 중" },
        { id: "delivered", label: "배송 완료" },
      ]}
    />
  );
}`,"with-order-details":`import { Fragment } from "react";
import { CopyButton } from "./ui/copy-button";
import { DescriptionList } from "./ui/metadata";
import { StepTrack } from "./ui/step-track";

export function WithOrderDetails() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <StepTrack
        label="배송 현황"
        current="ordered"
        steps={[
          { id: "ordered", label: "주문 완료", note: "1월 19일" },
          { id: "packed", label: "상품 준비", note: "1월 20일" },
          { id: "shipped", label: "배송 중" },
          { id: "delivered", label: "배송 완료", note: "1월 21일" },
        ]}
      />
      <DescriptionList
        items={[
          [
            "주문번호",
            <Fragment key="number">
              <span>KM-70596</span>
              <CopyButton text="KM-70596" />
            </Fragment>,
          ],
          ["도착 예정", "1월 21일"],
          ["배송지", "서울특별시 마포구 성미산로 42, 302호"],
        ]}
      />
    </div>
  );
}`}};export{e as default};