import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Id as n,Ji as r,Kn as i,Ul as a,b as o,bn as s,qi as c,y as l}from"./index-CTq0M_w3.js";import{t as u}from"./step-track-D9A2qkOP.js";var d=e(n(),1),f=t(),p={title:{ja:`ステップトラック`,zh:`步骤条`,en:`Step track`},group:`navigation`},m=r({ja:{way:`配送の進み具合`,wayNote:`現在の工程をcurrentに渡すと、それより前の工程は完了になります。`,moving:`工程を進める`,move:`次の工程へ`,restart:`最初に戻す`,cancelled:`キャンセル済み`,label:`荷物の状況`,ordered:`注文済み`,packed:`梱包済み`,shipped:`配送中`,delivered:`配達完了`,orderedAt:`1月19日`,packedAt:`1月20日`,shippedAt:`1月20日`,deliveredAt:`1月21日`,withFacts:`注文情報を添える`,number:`注文番号`,arrival:`お届け予定`,sendTo:`お届け先`,address:`〒150-0001 東京都渋谷区神宮前1-2-3 青葉ハイツ402`,press:`前のステップへの移動`,pressNote:`reachedまでのステップを押せるようになり、onCurrentChangeで移動先を切り替えます。`,checkout:`購入手続き`,addressStep:`お届け先`,shippingStep:`配送`,paymentStep:`支払い`,checkStep:`確認`,place:`東京都渋谷区`,speed:`お急ぎ便`,failedTitle:`失敗したステップ`,declined:`カード決済不可`,retry:`別のカードに変更`,form:`ステップ形式のフォーム`,claim:`出張費の精算`,tripStep:`出張`,costsStep:`費用`,receiptsStep:`領収書`,sendStep:`申請`,next:`次へ`,back:`前へ`},zh:{way:`配送途中`,wayNote:`current 指定包裹当前所在的节点，此前的节点都会标为已完成。`,moving:`推进状态`,move:`下一步`,restart:`重置`,cancelled:`已取消`,label:`物流进度`,ordered:`已下单`,packed:`已打包`,shipped:`运输中`,delivered:`已签收`,orderedAt:`1月19日`,packedAt:`1月20日`,shippedAt:`1月20日`,deliveredAt:`1月21日`,withFacts:`附带订单信息`,number:`订单编号`,arrival:`预计送达`,sendTo:`收货地址`,address:`上海市徐汇区桂林路128弄6号502室`,press:`返回已完成步骤`,pressNote:`reached及之前的步骤均可点击，通过onCurrentChange切换到目标步骤。`,checkout:`结账`,addressStep:`地址`,shippingStep:`配送`,paymentStep:`支付`,checkStep:`核对`,place:`上海静安区`,speed:`次日达`,failedTitle:`失败的步骤`,declined:`扣款失败`,retry:`更换银行卡`,form:`分步表单`,claim:`差旅费报销`,tripStep:`行程`,costsStep:`费用`,receiptsStep:`票据`,sendStep:`提交`,next:`下一步`,back:`上一步`},en:{way:`In transit`,wayNote:`current marks the active step, and all earlier steps show as completed.`,moving:`Advancing steps`,move:`Next step`,restart:`Reset`,cancelled:`Canceled`,label:`Package status`,ordered:`Ordered`,packed:`Packed`,shipped:`In transit`,delivered:`Delivered`,orderedAt:`Jan 19`,packedAt:`Jan 20`,shippedAt:`Jan 20`,deliveredAt:`Jan 21`,withFacts:`With order details`,number:`Order number`,arrival:`Delivery`,sendTo:`Ship to`,address:`218 Maple St, Apt 4B, Brooklyn, NY 11215`,press:`Go back to a step`,pressNote:`Steps up to reached can be pressed, and onCurrentChange moves to the chosen step.`,checkout:`Checkout`,addressStep:`Address`,shippingStep:`Delivery`,paymentStep:`Payment`,checkStep:`Review`,place:`Brooklyn, NY`,speed:`Express`,failedTitle:`Failed step`,declined:`Card declined`,retry:`Use another card`,form:`Multi-step form`,claim:`Travel expenses`,tripStep:`Trip`,costsStep:`Costs`,receiptsStep:`Receipts`,sendStep:`Submit`,next:`Continue`,back:`Back`}},`step-track.texts`);function h(){let e=c(m);return(0,f.jsx)(u,{style:{width:460},label:e.label,current:`shipped`,steps:[{id:`ordered`,label:e.ordered,note:e.orderedAt},{id:`packed`,label:e.packed,note:e.packedAt},{id:`shipped`,label:e.shipped,note:e.shippedAt},{id:`delivered`,label:e.delivered,note:e.deliveredAt}]})}function g(){let e=c(m);return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:460},children:[(0,f.jsx)(u,{label:e.label,current:`ordered`,steps:[{id:`ordered`,label:e.ordered,note:e.orderedAt},{id:`packed`,label:e.packed,note:e.packedAt},{id:`shipped`,label:e.shipped},{id:`delivered`,label:e.delivered,note:e.deliveredAt}]}),(0,f.jsx)(i,{items:[[e.number,(0,f.jsxs)(d.Fragment,{children:[(0,f.jsx)(`span`,{children:`KM-70596`}),(0,f.jsx)(s,{text:`KM-70596`})]},`number`)],[e.arrival,e.deliveredAt],[e.sendTo,e.address]]})]})}function _(){let e=c(m),[t,n]=(0,d.useState)(0),r=[{id:`ordered`,label:e.ordered},{id:`packed`,label:e.packed},{id:`shipped`,label:e.shipped},{id:`delivered`,label:e.delivered}],i=t===r.length-1;return(0,f.jsxs)(`div`,{style:{display:`grid`,justifyItems:`start`,gap:`var(--space-8)`,width:460},children:[(0,f.jsx)(a,{tone:`secondary`,onClick:()=>n(i?0:t+1),children:i?e.restart:e.move}),(0,f.jsx)(u,{style:{width:`100%`},label:e.label,current:r[t]?.id??`ordered`,steps:r})]})}function v(){let e=c(m);return(0,f.jsx)(u,{cancelled:!0,style:{width:460},label:e.label,current:`packed`,steps:[{id:`ordered`,label:e.ordered},{id:`packed`,label:e.packed},{id:`shipped`,label:e.shipped},{id:`delivered`,label:e.delivered}]})}function y(){let e=c(m),[t,n]=(0,d.useState)(`payment`);return(0,f.jsx)(u,{style:{width:460},label:e.checkout,current:t,reached:`payment`,onCurrentChange:n,steps:[{id:`address`,label:e.addressStep,note:e.place},{id:`shipping`,label:e.shippingStep,note:e.speed},{id:`payment`,label:e.paymentStep},{id:`check`,label:e.checkStep}]})}function b(){let e=c(m),[t,n]=(0,d.useState)(`payment`);return(0,f.jsxs)(`div`,{style:{display:`grid`,justifyItems:`start`,gap:`var(--space-8)`,width:460},children:[(0,f.jsx)(u,{style:{width:`100%`},label:e.checkout,current:t,reached:`payment`,onCurrentChange:n,steps:[{id:`address`,label:e.addressStep,note:e.place},{id:`shipping`,label:e.shippingStep,note:e.speed},{id:`payment`,label:e.paymentStep,note:e.declined,failed:!0},{id:`check`,label:e.checkStep}]}),(0,f.jsx)(a,{tone:`secondary`,children:e.retry})]})}function x(){let e=c(m),[t,n]=(0,d.useState)(1),[r,i]=(0,d.useState)(1),o=[{id:`trip`,label:e.tripStep},{id:`costs`,label:e.costsStep},{id:`receipts`,label:e.receiptsStep},{id:`send`,label:e.sendStep}],s=e=>{n(e),i(Math.max(r,e))};return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:460},children:[(0,f.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-4)`},children:[(0,f.jsx)(a,{tone:`ghost`,disabled:t===0,onClick:()=>s(t-1),children:e.back}),(0,f.jsx)(a,{tone:`primary`,disabled:t===o.length-1,onClick:()=>s(t+1),children:e.next})]}),(0,f.jsx)(u,{label:e.claim,current:o[t]?.id??`trip`,reached:o[r]?.id,onCurrentChange:e=>s(o.findIndex(t=>t.id===e)),steps:o})]})}function S(){let e=c(m);return(0,f.jsxs)(o,{children:[(0,f.jsx)(l,{id:`on-its-way`,code:{ja:`import { StepTrack } from "./ui/step-track";

export function OnItsWay() {
  return (
    <StepTrack
      style={{ width: 460 }}
      label="荷物の状況"
      current="shipped"
      steps={[
        { id: "ordered", label: "注文済み", note: "1月19日" },
        { id: "packed", label: "梱包済み", note: "1月20日" },
        { id: "shipped", label: "配送中", note: "1月20日" },
        { id: "delivered", label: "配達完了", note: "1月21日" },
      ]}
    />
  );
}`,zh:`import { StepTrack } from "./ui/step-track";

export function OnItsWay() {
  return (
    <StepTrack
      style={{ width: 460 }}
      label="物流进度"
      current="shipped"
      steps={[
        { id: "ordered", label: "已下单", note: "1月19日" },
        { id: "packed", label: "已打包", note: "1月20日" },
        { id: "shipped", label: "运输中", note: "1月20日" },
        { id: "delivered", label: "已签收", note: "1月21日" },
      ]}
    />
  );
}`,en:`import { StepTrack } from "./ui/step-track";

export function OnItsWay() {
  return (
    <StepTrack
      style={{ width: 460 }}
      label="Package status"
      current="shipped"
      steps={[
        { id: "ordered", label: "Ordered", note: "Jan 19" },
        { id: "packed", label: "Packed", note: "Jan 20" },
        { id: "shipped", label: "In transit", note: "Jan 20" },
        { id: "delivered", label: "Delivered", note: "Jan 21" },
      ]}
    />
  );
}`,key:`step-track.code.on-its-way`},needs:{parts:[],packages:[]},title:e.way,note:e.wayNote,of:h}),(0,f.jsx)(l,{id:`moving-on`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function MovingOn() {
  const [at, setAt] = useState(0);
  const steps = [
    { id: "ordered", label: "注文済み" },
    { id: "packed", label: "梱包済み" },
    { id: "shipped", label: "配送中" },
    { id: "delivered", label: "配達完了" },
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
        {isLast ? "最初に戻す" : "次の工程へ"}
      </Button>
      <StepTrack
        style={{ width: "100%" }}
        label="荷物の状況"
        current={steps[at]?.id ?? "ordered"}
        steps={steps}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function MovingOn() {
  const [at, setAt] = useState(0);
  const steps = [
    { id: "ordered", label: "已下单" },
    { id: "packed", label: "已打包" },
    { id: "shipped", label: "运输中" },
    { id: "delivered", label: "已签收" },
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
        {isLast ? "重置" : "下一步"}
      </Button>
      <StepTrack
        style={{ width: "100%" }}
        label="物流进度"
        current={steps[at]?.id ?? "ordered"}
        steps={steps}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function MovingOn() {
  const [at, setAt] = useState(0);
  const steps = [
    { id: "ordered", label: "Ordered" },
    { id: "packed", label: "Packed" },
    { id: "shipped", label: "In transit" },
    { id: "delivered", label: "Delivered" },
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
        {isLast ? "Reset" : "Next step"}
      </Button>
      <StepTrack
        style={{ width: "100%" }}
        label="Package status"
        current={steps[at]?.id ?? "ordered"}
        steps={steps}
      />
    </div>
  );
}`,key:`step-track.code.moving-on`},needs:{parts:[`button`],packages:[]},title:e.moving,of:_}),(0,f.jsx)(l,{id:`going-back`,code:{ja:`import { useState } from "react";
import { StepTrack } from "./ui/step-track";

export function GoingBack() {
  const [current, setCurrent] = useState("payment");
  return (
    <StepTrack
      style={{ width: 460 }}
      label="購入手続き"
      current={current}
      reached="payment"
      onCurrentChange={setCurrent}
      steps={[
        { id: "address", label: "お届け先", note: "東京都渋谷区" },
        { id: "shipping", label: "配送", note: "お急ぎ便" },
        { id: "payment", label: "支払い" },
        { id: "check", label: "確認" },
      ]}
    />
  );
}`,zh:`import { useState } from "react";
import { StepTrack } from "./ui/step-track";

export function GoingBack() {
  const [current, setCurrent] = useState("payment");
  return (
    <StepTrack
      style={{ width: 460 }}
      label="结账"
      current={current}
      reached="payment"
      onCurrentChange={setCurrent}
      steps={[
        { id: "address", label: "地址", note: "上海静安区" },
        { id: "shipping", label: "配送", note: "次日达" },
        { id: "payment", label: "支付" },
        { id: "check", label: "核对" },
      ]}
    />
  );
}`,en:`import { useState } from "react";
import { StepTrack } from "./ui/step-track";

export function GoingBack() {
  const [current, setCurrent] = useState("payment");
  return (
    <StepTrack
      style={{ width: 460 }}
      label="Checkout"
      current={current}
      reached="payment"
      onCurrentChange={setCurrent}
      steps={[
        { id: "address", label: "Address", note: "Brooklyn, NY" },
        { id: "shipping", label: "Delivery", note: "Express" },
        { id: "payment", label: "Payment" },
        { id: "check", label: "Review" },
      ]}
    />
  );
}`,key:`step-track.code.going-back`},needs:{parts:[],packages:[]},title:e.press,note:e.pressNote,of:y}),(0,f.jsx)(l,{id:`form-in-steps`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function FormInSteps() {
  const [at, setAt] = useState(1);
  const [furthest, setFurthest] = useState(1);
  const steps = [
    { id: "trip", label: "出張" },
    { id: "costs", label: "費用" },
    { id: "receipts", label: "領収書" },
    { id: "send", label: "申請" },
  ];
  const goTo = (next: number) => {
    setAt(next);
    setFurthest(Math.max(furthest, next));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="ghost" disabled={at === 0} onClick={() => goTo(at - 1)}>
          前へ
        </Button>
        <Button
          tone="primary"
          disabled={at === steps.length - 1}
          onClick={() => goTo(at + 1)}
        >
          次へ
        </Button>
      </div>
      <StepTrack
        label="出張費の精算"
        current={steps[at]?.id ?? "trip"}
        reached={steps[furthest]?.id}
        onCurrentChange={(id) =>
          goTo(steps.findIndex((step) => step.id === id))
        }
        steps={steps}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function FormInSteps() {
  const [at, setAt] = useState(1);
  const [furthest, setFurthest] = useState(1);
  const steps = [
    { id: "trip", label: "行程" },
    { id: "costs", label: "费用" },
    { id: "receipts", label: "票据" },
    { id: "send", label: "提交" },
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
        label="差旅费报销"
        current={steps[at]?.id ?? "trip"}
        reached={steps[furthest]?.id}
        onCurrentChange={(id) =>
          goTo(steps.findIndex((step) => step.id === id))
        }
        steps={steps}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { StepTrack } from "./ui/step-track";

export function FormInSteps() {
  const [at, setAt] = useState(1);
  const [furthest, setFurthest] = useState(1);
  const steps = [
    { id: "trip", label: "Trip" },
    { id: "costs", label: "Costs" },
    { id: "receipts", label: "Receipts" },
    { id: "send", label: "Submit" },
  ];
  const goTo = (next: number) => {
    setAt(next);
    setFurthest(Math.max(furthest, next));
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="ghost" disabled={at === 0} onClick={() => goTo(at - 1)}>
          Back
        </Button>
        <Button
          tone="primary"
          disabled={at === steps.length - 1}
          onClick={() => goTo(at + 1)}
        >
          Continue
        </Button>
      </div>
      <StepTrack
        label="Travel expenses"
        current={steps[at]?.id ?? "trip"}
        reached={steps[furthest]?.id}
        onCurrentChange={(id) =>
          goTo(steps.findIndex((step) => step.id === id))
        }
        steps={steps}
      />
    </div>
  );
}`,key:`step-track.code.form-in-steps`},needs:{parts:[`button`],packages:[]},title:e.form,of:x}),(0,f.jsx)(l,{id:`failed-step`,code:{ja:`import { useState } from "react";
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
        label="購入手続き"
        current={current}
        reached="payment"
        onCurrentChange={setCurrent}
        steps={[
          { id: "address", label: "お届け先", note: "東京都渋谷区" },
          { id: "shipping", label: "配送", note: "お急ぎ便" },
          {
            id: "payment",
            label: "支払い",
            note: "カード決済不可",
            failed: true,
          },
          { id: "check", label: "確認" },
        ]}
      />
      <Button tone="secondary">別のカードに変更</Button>
    </div>
  );
}`,zh:`import { useState } from "react";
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
        label="结账"
        current={current}
        reached="payment"
        onCurrentChange={setCurrent}
        steps={[
          { id: "address", label: "地址", note: "上海静安区" },
          { id: "shipping", label: "配送", note: "次日达" },
          {
            id: "payment",
            label: "支付",
            note: "扣款失败",
            failed: true,
          },
          { id: "check", label: "核对" },
        ]}
      />
      <Button tone="secondary">更换银行卡</Button>
    </div>
  );
}`,en:`import { useState } from "react";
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
        label="Checkout"
        current={current}
        reached="payment"
        onCurrentChange={setCurrent}
        steps={[
          { id: "address", label: "Address", note: "Brooklyn, NY" },
          { id: "shipping", label: "Delivery", note: "Express" },
          {
            id: "payment",
            label: "Payment",
            note: "Card declined",
            failed: true,
          },
          { id: "check", label: "Review" },
        ]}
      />
      <Button tone="secondary">Use another card</Button>
    </div>
  );
}`,key:`step-track.code.failed-step`},needs:{parts:[`button`],packages:[]},title:e.failedTitle,of:b}),(0,f.jsx)(l,{id:`cancelled`,code:{ja:`import { StepTrack } from "./ui/step-track";

export function Cancelled() {
  return (
    <StepTrack
      cancelled
      style={{ width: 460 }}
      label="荷物の状況"
      current="packed"
      steps={[
        { id: "ordered", label: "注文済み" },
        { id: "packed", label: "梱包済み" },
        { id: "shipped", label: "配送中" },
        { id: "delivered", label: "配達完了" },
      ]}
    />
  );
}`,zh:`import { StepTrack } from "./ui/step-track";

export function Cancelled() {
  return (
    <StepTrack
      cancelled
      style={{ width: 460 }}
      label="物流进度"
      current="packed"
      steps={[
        { id: "ordered", label: "已下单" },
        { id: "packed", label: "已打包" },
        { id: "shipped", label: "运输中" },
        { id: "delivered", label: "已签收" },
      ]}
    />
  );
}`,en:`import { StepTrack } from "./ui/step-track";

export function Cancelled() {
  return (
    <StepTrack
      cancelled
      style={{ width: 460 }}
      label="Package status"
      current="packed"
      steps={[
        { id: "ordered", label: "Ordered" },
        { id: "packed", label: "Packed" },
        { id: "shipped", label: "In transit" },
        { id: "delivered", label: "Delivered" },
      ]}
    />
  );
}`,key:`step-track.code.cancelled`},needs:{parts:[],packages:[]},title:e.cancelled,of:v}),(0,f.jsx)(l,{id:`with-order-details`,code:{ja:`import { Fragment } from "react";
import { CopyButton } from "./ui/copy-button";
import { DescriptionList } from "./ui/metadata";
import { StepTrack } from "./ui/step-track";

export function WithOrderDetails() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <StepTrack
        label="荷物の状況"
        current="ordered"
        steps={[
          { id: "ordered", label: "注文済み", note: "1月19日" },
          { id: "packed", label: "梱包済み", note: "1月20日" },
          { id: "shipped", label: "配送中" },
          { id: "delivered", label: "配達完了", note: "1月21日" },
        ]}
      />
      <DescriptionList
        items={[
          [
            "注文番号",
            <Fragment key="number">
              <span>KM-70596</span>
              <CopyButton text="KM-70596" />
            </Fragment>,
          ],
          ["お届け予定", "1月21日"],
          ["お届け先", "〒150-0001 東京都渋谷区神宮前1-2-3 青葉ハイツ402"],
        ]}
      />
    </div>
  );
}`,zh:`import { Fragment } from "react";
import { CopyButton } from "./ui/copy-button";
import { DescriptionList } from "./ui/metadata";
import { StepTrack } from "./ui/step-track";

export function WithOrderDetails() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <StepTrack
        label="物流进度"
        current="ordered"
        steps={[
          { id: "ordered", label: "已下单", note: "1月19日" },
          { id: "packed", label: "已打包", note: "1月20日" },
          { id: "shipped", label: "运输中" },
          { id: "delivered", label: "已签收", note: "1月21日" },
        ]}
      />
      <DescriptionList
        items={[
          [
            "订单编号",
            <Fragment key="number">
              <span>KM-70596</span>
              <CopyButton text="KM-70596" />
            </Fragment>,
          ],
          ["预计送达", "1月21日"],
          ["收货地址", "上海市徐汇区桂林路128弄6号502室"],
        ]}
      />
    </div>
  );
}`,en:`import { Fragment } from "react";
import { CopyButton } from "./ui/copy-button";
import { DescriptionList } from "./ui/metadata";
import { StepTrack } from "./ui/step-track";

export function WithOrderDetails() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 460 }}>
      <StepTrack
        label="Package status"
        current="ordered"
        steps={[
          { id: "ordered", label: "Ordered", note: "Jan 19" },
          { id: "packed", label: "Packed", note: "Jan 20" },
          { id: "shipped", label: "In transit" },
          { id: "delivered", label: "Delivered", note: "Jan 21" },
        ]}
      />
      <DescriptionList
        items={[
          [
            "Order number",
            <Fragment key="number">
              <span>KM-70596</span>
              <CopyButton text="KM-70596" />
            </Fragment>,
          ],
          ["Delivery", "Jan 21"],
          ["Ship to", "218 Maple St, Apt 4B, Brooklyn, NY 11215"],
        ]}
      />
    </div>
  );
}`,key:`step-track.code.with-order-details`},needs:{parts:[`copy-button`,`metadata`],packages:[]},title:e.withFacts,of:g})]})}export{S as default,p as meta,m as texts};