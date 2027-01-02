var e={texts:{basic:`基本用法`,four:`4 位數`,letters:`英數混合`,check:`檢查驗證碼`,checkNote:`可先輸入 482913 再嘗試其他驗證碼，發生錯誤後輸入下一碼即會重新開始。`,app:`驗證器應用程式`,appNote:`設定 source="authenticator" 後，密碼管理工具即可自動填入驗證碼，否則預設不會在此欄位顯示。`,paste:`附貼上按鈕`,pasteNote:`設定 pasteButton 後，輸入格後的按鈕可貼上已複製的驗證碼，即使同時設定 source="authenticator"，密碼管理工具也不會顯示。`,appHint:`請輸入驗證器應用程式顯示的 6 位數驗證碼`,label:`驗證碼`,sent:`已寄送至 yating@example.com`,wrong:`驗證碼不正確`,right:`電子郵件已驗證`,hidden:`隱藏輸入字元`,pin:`PIN 碼`,disabled:`停用`,seat:`訂位代號`,again:`重新開始`},code:{basic:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function Basic() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput />
    </Form>
  );
}`,"checking-the-code":`import { useState } from "react";
import { Button } from "./ui/button";
import { CodeInput } from "./ui/code-input";
import { type Feedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions } from "./ui/form";

const nothing = () => undefined;

export function CheckingTheCode() {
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
    <Form onFormSubmit={nothing} style={{ width: 300 }}>
      <Field align="center">
        <FieldLabel>驗證碼</FieldLabel>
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
        <FieldMessage error={isWrong ? "驗證碼不正確" : undefined}>
          {feedback === "done"
            ? "電子郵件已驗證"
            : "已寄送至 yating@example.com"}
        </FieldMessage>
      </Field>
      <FormActions align="center">
        <Button
          tone="secondary"
          size="small"
          disabled={feedback !== "done"}
          onClick={() => {
            setCode("");
            setFeedback("idle");
          }}
        >
          重新開始
        </Button>
      </FormActions>
    </Form>
  );
}`,"from-an-authenticator-app":`import { CodeInput } from "./ui/code-input";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function FromAnAuthenticatorApp() {
  return (
    <Form onFormSubmit={nothing} style={{ width: 360 }}>
      <Field>
        <FieldLabel>驗證碼</FieldLabel>
        <CodeInput source="authenticator" />
        <FieldMessage>請輸入驗證器應用程式顯示的 6 位數驗證碼</FieldMessage>
      </Field>
    </Form>
  );
}`,"with-a-paste-button":`import { CodeInput } from "./ui/code-input";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function WithAPasteButton() {
  return (
    <Form onFormSubmit={nothing} style={{ width: 360 }}>
      <Field>
        <FieldLabel>驗證碼</FieldLabel>
        <CodeInput source="authenticator" pasteButton />
        <FieldMessage>請輸入驗證器應用程式顯示的 6 位數驗證碼</FieldMessage>
      </Field>
    </Form>
  );
}`,"four-digits":`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function FourDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput length={4} />
    </Form>
  );
}`,"letters-and-digits":`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function LettersAndDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput
        length={8}
        groups={[4, 4]}
        validationType="alphanumeric"
        label="訂位代號"
        defaultValue="K7Q2"
      />
    </Form>
  );
}`,"hidden-digits":`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function HiddenDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput length={4} mask label="PIN 碼" defaultValue="20" />
    </Form>
  );
}`,disabled:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

export function Disabled() {
  return (
    <Form>
      <CodeInput disabled defaultValue="482" />
    </Form>
  );
}`}};export{e as default};