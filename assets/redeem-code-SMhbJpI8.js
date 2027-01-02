var e={texts:{basic:`기본 사용법`,basicNote:`mhck 7k2p 9xw4를 입력해 보세요. 공백, 하이픈, 소문자, 전각 문자가 섞여 있어도 그대로 인식합니다.`,results:`처리 결과`,ownMessage:`맞춤 안내 문구`,ownMessageNote:`message를 넘기면 기본 문구를 대체합니다. 최소 주문 금액까지 얼마가 부족한지 알려 줄 때 유용합니다.`,advice:`해결 방법까지 안내하기`,adviceDo:`코드가 적용되지 않는 이유를 알리고 입력한 코드는 그대로 남겨 둡니다.`,adviceDont:`유효하지 않다는 말만 띄우고 입력창을 비우면 처음부터 다시 입력해야 합니다.`,gain:`₩3,000 할인`,tooSmall:`₩40,000 이상 주문 시 사용할 수 있습니다. ₩2,000 더 담아 주세요.`,vague:`유효하지 않은 코드입니다.`,code:`WINTER3000`},code:{basic:`import { useState } from "react";
import { RedeemCode, type RedeemState } from "./ui/redeem-code";

export function Basic() {
  const [code, setCode] = useState("");
  const [state, setState] = useState<RedeemState>("idle");
  const redeem = (read: string) => {
    setState("checking");
    setTimeout(
      () => setState(read === "MHCK7K2P9XW4" ? "done" : "missing"),
      900,
    );
  };
  return (
    <RedeemCode
      value={code}
      onValueChange={(next) => {
        setCode(next);
        if (state !== "checking") setState("idle");
      }}
      state={state}
      onRedeem={redeem}
      onRemove={() => setState("idle")}
      rule={{
        alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZ",
        groups: [4, 4, 4],
      }}
      gain="₩3,000 할인"
      placeholder="XXXX-XXXX-XXXX"
      style={{ width: 400 }}
    />
  );
}`,results:`import { useState } from "react";
import { RedeemCode } from "./ui/redeem-code";

const nothing = () => undefined;

export function Results() {
  const [since] = useState(Date.now);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <RedeemCode
        state="done"
        value="MHCK-7K2P"
        gain="₩3,000 할인"
        onValueChange={nothing}
        onRedeem={nothing}
        onRemove={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="used"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="expired"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="unfit"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="missing"
        value="MHCK-7K2P"
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
      <RedeemCode
        state="blocked"
        value="MHCK-7K2P"
        blockedUntil={since + 300_000}
        onValueChange={nothing}
        onRedeem={nothing}
        style={{ minHeight: 172 }}
      />
    </div>
  );
}`,"own-message":`import { useState } from "react";
import { RedeemCode } from "./ui/redeem-code";

const nothing = () => undefined;

export function OwnMessage() {
  const [code, setCode] = useState("WINTER3000");
  return (
    <RedeemCode
      value={code}
      onValueChange={setCode}
      state="unfit"
      message="₩40,000 이상 주문 시 사용할 수 있습니다. ₩2,000 더 담아 주세요."
      onRedeem={nothing}
      style={{ width: 400 }}
    />
  );
}`}};export{e as default};