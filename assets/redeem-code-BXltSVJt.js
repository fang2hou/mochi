var e={texts:{basic:`基本用法`,basicNote:`可輸入 mhck 7k2p 9xw4 測試，空格、連字號、小寫與全形字元都能辨識。`,results:`驗證結果`,ownMessage:`自訂提示訊息`,ownMessageNote:`message 會取代預設文字，例如提示訂單還差多少金額才能折抵。`,advice:`提示解決方式`,adviceDo:`說明兌換碼無法使用的原因，並保留欄位裡的輸入內容。`,adviceDont:`只寫無效又清空欄位，使用者不但不知道原因，還得重打一次。`,gain:`折抵 $100`,tooSmall:`滿 $1,500 可用，再買 $220 即可折抵。`,vague:`兌換碼無效。`,code:`WINTER100`},code:{basic:`import { useState } from "react";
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
      gain="折抵 $100"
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
        gain="折抵 $100"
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
  const [code, setCode] = useState("WINTER100");
  return (
    <RedeemCode
      value={code}
      onValueChange={setCode}
      state="unfit"
      message="滿 $1,500 可用，再買 $220 即可折抵。"
      onRedeem={nothing}
      style={{ width: 400 }}
    />
  );
}`}};export{e as default};