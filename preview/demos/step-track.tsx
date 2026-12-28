import { Fragment, useState } from "react";
import { Button } from "../../registry/ui/button";
import { CopyButton } from "../../registry/ui/copy-button";
import { DescriptionList } from "../../registry/ui/metadata";
import { StepTrack } from "../../registry/ui/step-track";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ステップトラック", zh: "步骤条", en: "Step track" },
  group: "navigation",
};

export const texts = defineTexts({
  ja: {
    way: "配送の進み具合",
    wayNote: "現在の工程をcurrentに渡すと、それより前の工程は完了になります。",
    moving: "工程を進める",
    move: "次の工程へ",
    restart: "最初に戻す",
    cancelled: "キャンセル済み",
    label: "荷物の状況",
    ordered: "注文済み",
    packed: "梱包済み",
    shipped: "配送中",
    delivered: "配達完了",
    orderedAt: "1月19日",
    packedAt: "1月20日",
    shippedAt: "1月20日",
    deliveredAt: "1月21日",
    withFacts: "注文情報を添える",
    number: "注文番号",
    arrival: "お届け予定",
    sendTo: "お届け先",
    address: "〒150-0001 東京都渋谷区神宮前1-2-3 青葉ハイツ402",
    press: "前のステップへの移動",
    pressNote:
      "reachedまでのステップを押せるようになり、onCurrentChangeで移動先を切り替えます。",
    checkout: "購入手続き",
    addressStep: "お届け先",
    shippingStep: "配送",
    paymentStep: "支払い",
    checkStep: "確認",
    place: "東京都渋谷区",
    speed: "お急ぎ便",
    failedTitle: "失敗したステップ",
    declined: "カード決済不可",
    retry: "別のカードに変更",
    form: "ステップ形式のフォーム",
    claim: "出張費の精算",
    tripStep: "出張",
    costsStep: "費用",
    receiptsStep: "領収書",
    sendStep: "申請",
    next: "次へ",
    back: "前へ",
  },
  zh: {
    way: "配送途中",
    wayNote: "current 指定包裹当前所在的节点，此前的节点都会标为已完成。",
    moving: "推进状态",
    move: "下一步",
    restart: "重置",
    cancelled: "已取消",
    label: "物流进度",
    ordered: "已下单",
    packed: "已打包",
    shipped: "运输中",
    delivered: "已签收",
    orderedAt: "1月19日",
    packedAt: "1月20日",
    shippedAt: "1月20日",
    deliveredAt: "1月21日",
    withFacts: "附带订单信息",
    number: "订单编号",
    arrival: "预计送达",
    sendTo: "收货地址",
    address: "上海市徐汇区桂林路128弄6号502室",
    press: "返回已完成步骤",
    pressNote:
      "reached及之前的步骤均可点击，通过onCurrentChange切换到目标步骤。",
    checkout: "结账",
    addressStep: "地址",
    shippingStep: "配送",
    paymentStep: "支付",
    checkStep: "核对",
    place: "上海静安区",
    speed: "次日达",
    failedTitle: "失败的步骤",
    declined: "扣款失败",
    retry: "更换银行卡",
    form: "分步表单",
    claim: "差旅费报销",
    tripStep: "行程",
    costsStep: "费用",
    receiptsStep: "票据",
    sendStep: "提交",
    next: "下一步",
    back: "上一步",
  },
  en: {
    way: "In transit",
    wayNote:
      "current marks the active step, and all earlier steps show as completed.",
    moving: "Advancing steps",
    move: "Next step",
    restart: "Reset",
    cancelled: "Canceled",
    label: "Package status",
    ordered: "Ordered",
    packed: "Packed",
    shipped: "In transit",
    delivered: "Delivered",
    orderedAt: "Jan 19",
    packedAt: "Jan 20",
    shippedAt: "Jan 20",
    deliveredAt: "Jan 21",
    withFacts: "With order details",
    number: "Order number",
    arrival: "Delivery",
    sendTo: "Ship to",
    address: "218 Maple St, Apt 4B, Brooklyn, NY 11215",
    press: "Go back to a step",
    pressNote:
      "Steps up to reached can be pressed, and onCurrentChange moves to the chosen step.",
    checkout: "Checkout",
    addressStep: "Address",
    shippingStep: "Delivery",
    paymentStep: "Payment",
    checkStep: "Review",
    place: "Brooklyn, NY",
    speed: "Express",
    failedTitle: "Failed step",
    declined: "Card declined",
    retry: "Use another card",
    form: "Multi-step form",
    claim: "Travel expenses",
    tripStep: "Trip",
    costsStep: "Costs",
    receiptsStep: "Receipts",
    sendStep: "Submit",
    next: "Continue",
    back: "Back",
  },
});

function OnItsWay() {
  const t = useTexts(texts);
  return (
    <StepTrack
      style={{ width: 460 }}
      label={t.label}
      current="shipped"
      steps={[
        { id: "ordered", label: t.ordered, note: t.orderedAt },
        { id: "packed", label: t.packed, note: t.packedAt },
        { id: "shipped", label: t.shipped, note: t.shippedAt },
        { id: "delivered", label: t.delivered, note: t.deliveredAt },
      ]}
    />
  );
}

function WithOrderDetails() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <StepTrack
        label={t.label}
        current="ordered"
        steps={[
          { id: "ordered", label: t.ordered, note: t.orderedAt },
          { id: "packed", label: t.packed, note: t.packedAt },
          { id: "shipped", label: t.shipped },
          { id: "delivered", label: t.delivered, note: t.deliveredAt },
        ]}
      />
      <DescriptionList
        items={[
          [
            t.number,
            <Fragment key="number">
              <span>KM-70596</span>
              <CopyButton text="KM-70596" />
            </Fragment>,
          ],
          [t.arrival, t.deliveredAt],
          [t.sendTo, t.address],
        ]}
      />
    </div>
  );
}

function MovingOn() {
  const t = useTexts(texts);
  const [at, setAt] = useState(0);
  const steps = [
    { id: "ordered", label: t.ordered },
    { id: "packed", label: t.packed },
    { id: "shipped", label: t.shipped },
    { id: "delivered", label: t.delivered },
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
        {isLast ? t.restart : t.move}
      </Button>
      <StepTrack
        style={{ width: "100%" }}
        label={t.label}
        current={steps[at]?.id ?? "ordered"}
        steps={steps}
      />
    </div>
  );
}

function Cancelled() {
  const t = useTexts(texts);
  return (
    <StepTrack
      cancelled
      style={{ width: 460 }}
      label={t.label}
      current="packed"
      steps={[
        { id: "ordered", label: t.ordered },
        { id: "packed", label: t.packed },
        { id: "shipped", label: t.shipped },
        { id: "delivered", label: t.delivered },
      ]}
    />
  );
}

function GoingBack() {
  const t = useTexts(texts);
  const [current, setCurrent] = useState("payment");
  return (
    <StepTrack
      style={{ width: 460 }}
      label={t.checkout}
      current={current}
      reached="payment"
      onCurrentChange={setCurrent}
      steps={[
        { id: "address", label: t.addressStep, note: t.place },
        { id: "shipping", label: t.shippingStep, note: t.speed },
        { id: "payment", label: t.paymentStep },
        { id: "check", label: t.checkStep },
      ]}
    />
  );
}

function FailedStep() {
  const t = useTexts(texts);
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
        label={t.checkout}
        current={current}
        reached="payment"
        onCurrentChange={setCurrent}
        steps={[
          { id: "address", label: t.addressStep, note: t.place },
          { id: "shipping", label: t.shippingStep, note: t.speed },
          {
            id: "payment",
            label: t.paymentStep,
            note: t.declined,
            failed: true,
          },
          { id: "check", label: t.checkStep },
        ]}
      />
      <Button tone="secondary">{t.retry}</Button>
    </div>
  );
}

function FormInSteps() {
  const t = useTexts(texts);
  const [at, setAt] = useState(1);
  const [furthest, setFurthest] = useState(1);
  const steps = [
    { id: "trip", label: t.tripStep },
    { id: "costs", label: t.costsStep },
    { id: "receipts", label: t.receiptsStep },
    { id: "send", label: t.sendStep },
  ];
  const goTo = (next: number) => {
    setAt(next);
    setFurthest(Math.max(furthest, next));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="ghost" disabled={at === 0} onClick={() => goTo(at - 1)}>
          {t.back}
        </Button>
        <Button
          tone="primary"
          disabled={at === steps.length - 1}
          onClick={() => goTo(at + 1)}
        >
          {t.next}
        </Button>
      </div>
      <StepTrack
        label={t.claim}
        current={steps[at]?.id ?? "trip"}
        reached={steps[furthest]?.id}
        onCurrentChange={(id) =>
          goTo(steps.findIndex((step) => step.id === id))
        }
        steps={steps}
      />
    </div>
  );
}

export default function StepTrackDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.way} note={t.wayNote} of={OnItsWay} />
      <Example title={t.moving} of={MovingOn} />
      <Example title={t.press} note={t.pressNote} of={GoingBack} />
      <Example title={t.form} of={FormInSteps} />
      <Example title={t.failedTitle} of={FailedStep} />
      <Example title={t.cancelled} of={Cancelled} />
      <Example title={t.withFacts} of={WithOrderDetails} />
    </Examples>
  );
}
