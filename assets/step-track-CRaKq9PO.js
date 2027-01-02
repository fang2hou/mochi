var e={texts:{way:`配送進度`,wayNote:`current 代表包裹目前所在的階段，排在前面的步驟都會視為已完成。`,moving:`推進狀態`,move:`下一步`,restart:`重新開始`,cancelled:`已取消訂單`,label:`包裹配送進度`,ordered:`已下單`,packed:`已包裝`,shipped:`配送中`,delivered:`已送達`,orderedAt:`1月19日`,packedAt:`1月20日`,shippedAt:`1月20日`,deliveredAt:`1月21日`,withFacts:`搭配訂單資訊`,number:`訂單編號`,arrival:`預計送達`,sendTo:`收件地址`,address:`台北市大安區仁愛路四段112巷8號5樓`,press:`返回已完成步驟`,pressNote:`reached及之前的步驟皆可點擊，透過onCurrentChange切換至該步驟。`,checkout:`結帳`,addressStep:`地址`,shippingStep:`配送`,paymentStep:`付款`,checkStep:`確認`,place:`台北市大安區`,speed:`快速到貨`,failedTitle:`失敗的步驟`,declined:`刷卡失敗`,retry:`改用其他卡片`,form:`分步表單`,claim:`差旅費申報`,tripStep:`行程`,costsStep:`費用`,receiptsStep:`收據`,sendStep:`送出`,next:`下一步`,back:`上一步`},code:{"on-its-way":`import { StepTrack } from "./ui/step-track";

export function OnItsWay() {
  return (
    <StepTrack
      style={{ width: 460 }}
      label="包裹配送進度"
      current="shipped"
      steps={[
        { id: "ordered", label: "已下單", note: "1月19日" },
        { id: "packed", label: "已包裝", note: "1月20日" },
        { id: "shipped", label: "配送中", note: "1月20日" },
        { id: "delivered", label: "已送達", note: "1月21日" },
      ]}
    />
  );
}`,"moving-on":`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function MovingOn() {
  const [at, setAt] = useState(0);
  const steps = [
    { id: "ordered", label: "已下單" },
    { id: "packed", label: "已包裝" },
    { id: "shipped", label: "配送中" },
    { id: "delivered", label: "已送達" },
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
        {isLast ? "重新開始" : "下一步"}
      </Button>
      <StepTrack
        style={{ width: "100%" }}
        label="包裹配送進度"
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
      label="結帳"
      current={current}
      reached="payment"
      onCurrentChange={setCurrent}
      steps={[
        { id: "address", label: "地址", note: "台北市大安區" },
        { id: "shipping", label: "配送", note: "快速到貨" },
        { id: "payment", label: "付款" },
        { id: "check", label: "確認" },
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
    { id: "trip", label: "行程" },
    { id: "costs", label: "費用" },
    { id: "receipts", label: "收據" },
    { id: "send", label: "送出" },
  ];
  const goTo = (next: number) => {
    setAt(next);
    setFurthest(Math.max(furthest, next));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="ghost" disabled={at === 0} onClick={() => goTo(at - 1)}>
          上一步
        </Button>
        <Button
          tone="primary"
          disabled={at === steps.length - 1}
          onClick={() => goTo(at + 1)}
        >
          下一步
        </Button>
      </div>
      <StepTrack
        label="差旅費申報"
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
        label="結帳"
        current={current}
        reached="payment"
        onCurrentChange={setCurrent}
        steps={[
          { id: "address", label: "地址", note: "台北市大安區" },
          { id: "shipping", label: "配送", note: "快速到貨" },
          {
            id: "payment",
            label: "付款",
            note: "刷卡失敗",
            failed: true,
          },
          { id: "check", label: "確認" },
        ]}
      />
      <Button tone="secondary">改用其他卡片</Button>
    </div>
  );
}`,cancelled:`import { StepTrack } from "./ui/step-track";

export function Cancelled() {
  return (
    <StepTrack
      cancelled
      style={{ width: 460 }}
      label="包裹配送進度"
      current="packed"
      steps={[
        { id: "ordered", label: "已下單" },
        { id: "packed", label: "已包裝" },
        { id: "shipped", label: "配送中" },
        { id: "delivered", label: "已送達" },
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
        label="包裹配送進度"
        current="ordered"
        steps={[
          { id: "ordered", label: "已下單", note: "1月19日" },
          { id: "packed", label: "已包裝", note: "1月20日" },
          { id: "shipped", label: "配送中" },
          { id: "delivered", label: "已送達", note: "1月21日" },
        ]}
      />
      <DescriptionList
        items={[
          [
            "訂單編號",
            <Fragment key="number">
              <span>KM-70596</span>
              <CopyButton text="KM-70596" />
            </Fragment>,
          ],
          ["預計送達", "1月21日"],
          ["收件地址", "台北市大安區仁愛路四段112巷8號5樓"],
        ]}
      />
    </div>
  );
}`}};export{e as default};