import { useState } from "react";
import { RedeemCode, type RedeemState } from "../../registry/ui/redeem-code";
import {
  Advice,
  DemoDo,
  DemoDont,
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コードの適用", zh: "兑换码", en: "Redeem code" },
  group: "inputs",
  order: 21,
};

export const texts = defineTexts({
  ja: {
    basic: "基本的な使い方",
    basicNote:
      "mhck 7k2p 9xw4で試せます。空白やハイフン、小文字、全角文字が含まれていてもそのまま認識します。",
    results: "判定結果の表示",
    ownMessage: "独自のメッセージ",
    ownMessageNote:
      "messageを渡すと標準の文言を差し替えられ、適用条件の不足額などを案内できます。",
    advice: "対処法がわかるように伝える",
    adviceDo: "使えない理由を伝え、入力したコードは欄に残します。",
    adviceDont:
      "「無効なコードです」だけでは理由がわからず、欄が空になると入力し直す手間も増えます。",
    gain: "¥500引き",
    tooSmall: "¥5,000以上のご注文で使えます。あと¥200で適用できます。",
    vague: "無効なコードです。",
    code: "WINTER500",
  },
  zh: {
    basic: "基础用法",
    basicNote:
      "可试填 mhck 7k2p 9xw4。空格、连字符、小写字母和全角字符均可识别。",
    results: "校验结果",
    ownMessage: "自定义提示",
    ownMessageNote:
      "传入 message 可替换默认提示，例如说明订单还差多少金额可用。",
    advice: "提示如何解决",
    adviceDo: "写明兑换码不可用的原因，并保留输入框中的内容。",
    adviceDont: "只写“无效”帮不上忙，清空输入框还得重输一遍。",
    gain: "立减 ¥15",
    tooSmall: "满 ¥150 可用，还差 ¥22。",
    vague: "兑换码无效。",
    code: "MJ15K7P2",
  },
  en: {
    basic: "Basic usage",
    basicNote:
      "Try mhck 7k2p 9xw4. Spaces, hyphens, lowercase, and full-width characters all work.",
    results: "Validation states",
    ownMessage: "Custom message",
    ownMessageNote:
      "message replaces the default feedback, such as explaining an order minimum.",
    advice: "Explain how to fix it",
    adviceDo: "Say why the code failed and leave it in the field.",
    adviceDont:
      "“Invalid” doesn’t help, and clearing the field forces retyping.",
    gain: "$8 off",
    tooSmall: "Valid on orders of $75 or more. Add $11 to use it.",
    vague: "Invalid code.",
    code: "WINTER8",
  },
});

const nothing = () => undefined;

function Basic() {
  const t = useTexts(texts);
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
      gain={t.gain}
      placeholder="XXXX-XXXX-XXXX"
      style={{ width: 400 }}
    />
  );
}

function Results() {
  const t = useTexts(texts);
  const [since] = useState(Date.now);
  return (
    <Variants by="state" wide>
      <RedeemCode
        state="done"
        value="MHCK-7K2P"
        gain={t.gain}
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
    </Variants>
  );
}

function OwnMessage() {
  const t = useTexts(texts);
  const [code, setCode] = useState(t.code);
  return (
    <RedeemCode
      value={code}
      onValueChange={setCode}
      state="unfit"
      message={t.tooSmall}
      onRedeem={nothing}
      style={{ width: 400 }}
    />
  );
}

function SaysWhy() {
  const t = useTexts(texts);
  const [code, setCode] = useState(t.code);
  const [state, setState] = useState<RedeemState>("unfit");
  return (
    <RedeemCode
      state={state}
      value={code}
      message={t.tooSmall}
      onValueChange={(next) => {
        setCode(next);
        setState("idle");
      }}
      onRedeem={() => setState("unfit")}
    />
  );
}

function OnlyInvalid() {
  const t = useTexts(texts);
  const [code, setCode] = useState("");
  const [state, setState] = useState<RedeemState>("missing");
  return (
    <RedeemCode
      state={state}
      value={code}
      message={t.vague}
      onValueChange={(next) => {
        setCode(next);
        setState("idle");
      }}
      onRedeem={() => {
        setCode("");
        setState("missing");
      }}
    />
  );
}

export default function RedeemCodeDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.results} of={Results} />
      <Example title={t.ownMessage} note={t.ownMessageNote} of={OwnMessage} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <SaysWhy />
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <OnlyInvalid />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
