import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { CodeInput } from "../../registry/ui/code-input";
import type { Feedback } from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "認証コード入力", zh: "验证码输入框", en: "Code input" },
  group: "inputs",
  order: 6.5,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    four: "4桁",
    letters: "英数字",
    check: "コードの照合",
    checkNote:
      "482913とそれ以外のコードで試すことができ、エラーのあとは次の1文字目から新しい入力になります。",
    label: "認証コード",
    sent: "yui@example.com に送信しました",
    wrong: "認証コードが正しくありません",
    right: "メールアドレスを確認しました",
    hidden: "入力値のマスク",
    pin: "暗証番号",
    disabled: "無効",
    seat: "予約番号",
    again: "やり直す",
  },
  zh: {
    basic: "基本用法",
    four: "4 位验证码",
    letters: "字母与数字",
    check: "校验验证码",
    checkNote:
      "可先输入 482913 再尝试其他验证码，出错后输入下一位即会重新开始。",
    label: "验证码",
    sent: "已发送至 linwei@example.com",
    wrong: "验证码不正确",
    right: "邮箱已验证",
    hidden: "隐藏输入内容",
    pin: "PIN 码",
    disabled: "禁用",
    seat: "预订编号",
    again: "重新开始",
  },
  en: {
    basic: "Basic",
    four: "Four digits",
    letters: "Letters and digits",
    check: "Checking the code",
    checkNote:
      "Try 482913 or any other code; after an error, the next digit starts a new code.",
    label: "Verification code",
    sent: "We sent it to emma@example.com",
    wrong: "That code isn’t right",
    right: "Your address is confirmed",
    hidden: "Hidden digits",
    pin: "PIN",
    disabled: "Disabled",
    seat: "Booking code",
    again: "Start again",
  },
});

function Basic() {
  return <CodeInput />;
}

function CheckingTheCode() {
  const t = useTexts(texts);
  const [code, setCode] = useState("");
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const [isWrong, setIsWrong] = useState(false);
  const check = (entered: string) => {
    setFeedback("working");
    setTimeout(() => {
      const isRight = entered === "482913";
      setFeedback(isRight ? "done" : "idle");
      setIsWrong(!isRight);
    }, 900);
  };
  return (
    <div style={{ width: 300 }}>
      <Field>
        <FieldLabel>{t.label}</FieldLabel>
        <CodeInput
          value={code}
          onValueChange={(next) => {
            setCode(next);
            setIsWrong(false);
          }}
          onValueComplete={check}
          invalid={isWrong}
          feedback={feedback}
        />
        <FieldMessage error={isWrong ? t.wrong : undefined}>
          {feedback === "done" ? t.right : t.sent}
        </FieldMessage>
      </Field>
      <Button
        tone="secondary"
        size="small"
        disabled={feedback !== "done"}
        style={{ marginTop: "var(--space-6)" }}
        onClick={() => {
          setCode("");
          setFeedback("idle");
        }}
      >
        {t.again}
      </Button>
    </div>
  );
}

function FourDigits() {
  return <CodeInput length={4} />;
}

function LettersAndDigits() {
  const t = useTexts(texts);
  return (
    <CodeInput
      length={8}
      groups={[4, 4]}
      validationType="alphanumeric"
      label={t.seat}
      defaultValue="K7Q2"
    />
  );
}

function HiddenDigits() {
  const t = useTexts(texts);
  return <CodeInput length={4} mask label={t.pin} defaultValue="20" />;
}

function Disabled() {
  return <CodeInput disabled defaultValue="482" />;
}

export default function CodeInputDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.check} note={t.checkNote} of={CheckingTheCode} />
      <Example title={t.four} of={FourDigits} />
      <Example title={t.letters} of={LettersAndDigits} />
      <Example title={t.hidden} of={HiddenDigits} />
      <Example title={t.disabled} of={Disabled} />
    </Examples>
  );
}
