var e={texts:{basic:`기본`,four:`4자리`,letters:`영문과 숫자`,check:`인증번호 확인`,checkNote:`482913이나 다른 번호를 입력해 볼 수 있으며, 오류가 난 뒤 다음 숫자를 입력하면 새 번호로 시작합니다.`,app:`인증 앱`,appNote:`source="authenticator"로 설정하면 비밀번호 관리자가 인증번호를 자동 입력할 수 있으며, 기본값에서는 이 입력란에 나타나지 않습니다.`,paste:`붙여넣기 버튼 포함`,pasteNote:`pasteButton을 설정하면 입력칸 뒤의 버튼으로 복사한 인증번호를 붙여넣을 수 있으며, source="authenticator"로 설정하더라도 비밀번호 관리자가 나타나지 않습니다.`,appHint:`인증 앱에 표시된 6자리 인증번호를 입력해 주세요`,label:`인증번호`,sent:`minji@example.com으로 보냈습니다`,wrong:`인증번호가 올바르지 않습니다`,right:`이메일 주소가 확인되었습니다`,hidden:`입력값 가리기`,pin:`PIN`,disabled:`비활성화`,seat:`예약 번호`,again:`다시 시작`},code:{basic:`import { CodeInput } from "./ui/code-input";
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
        <FieldLabel>인증번호</FieldLabel>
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
        <FieldMessage
          error={isWrong ? "인증번호가 올바르지 않습니다" : undefined}
        >
          {feedback === "done"
            ? "이메일 주소가 확인되었습니다"
            : "minji@example.com으로 보냈습니다"}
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
          다시 시작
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
        <FieldLabel>인증번호</FieldLabel>
        <CodeInput source="authenticator" />
        <FieldMessage>
          인증 앱에 표시된 6자리 인증번호를 입력해 주세요
        </FieldMessage>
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
        <FieldLabel>인증번호</FieldLabel>
        <CodeInput source="authenticator" pasteButton />
        <FieldMessage>
          인증 앱에 표시된 6자리 인증번호를 입력해 주세요
        </FieldMessage>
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
        label="예약 번호"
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
      <CodeInput length={4} mask label="PIN" defaultValue="20" />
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