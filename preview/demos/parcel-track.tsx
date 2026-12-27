import { Fragment, useState } from "react";
import { Button } from "../../registry/ui/button";
import { CopyButton } from "../../registry/ui/copy-button";
import { DescriptionList } from "../../registry/ui/metadata";
import { ParcelTrack } from "../../registry/ui/parcel-track";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "配送状況", zh: "物流进度", en: "Parcel track" },
  group: "agents",
  order: 41,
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
  },
});

function OnItsWay() {
  const t = useTexts(texts);
  return (
    <ParcelTrack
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
      <ParcelTrack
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
      <ParcelTrack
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
    <ParcelTrack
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

export default function ParcelTrackDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.way} note={t.wayNote} of={OnItsWay} />
      <Example title={t.moving} of={MovingOn} />
      <Example title={t.cancelled} of={Cancelled} />
      <Example title={t.withFacts} of={WithOrderDetails} />
    </Examples>
  );
}
