import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Cn as t,Ji as n,Ld as r,Sn as i,Wl as a,Yi as o,b as s,ju as c,wn as l,y as u}from"./index-glnm_Mig.js";import{t as d}from"./code-input-BISi56t5.js";import{n as f,t as p}from"./form-FEYRNgUe.js";var m=e(r(),1),h=c(),g={title:{ja:`認証コード入力`,zh:`验证码输入框`,en:`Code input`},group:`fields`},_=o({ja:{basic:`基本`,four:`4桁`,letters:`英数字`,check:`コードの照合`,checkNote:`482913とそれ以外のコードで試すことができ、エラーのあとは次の1文字目から新しい入力になります。`,app:`認証アプリのコード`,appNote:`source="authenticator"を指定するとパスワードマネージャーで自動入力できるようになり、指定しない場合はこの欄に候補が出ません。`,paste:`貼り付けボタン付き`,pasteNote:`pasteButtonを指定すると、枠の後ろにあるボタンでコピーした認証コードを貼り付けられ、source="authenticator"を指定していてもパスワードマネージャーの候補は出ません。`,appHint:`認証アプリに表示されている6桁のコードを入力してください`,label:`認証コード`,sent:`yui@example.com に送信しました`,wrong:`認証コードが正しくありません`,right:`メールアドレスを確認しました`,hidden:`入力値のマスク`,pin:`暗証番号`,disabled:`無効`,seat:`予約番号`,again:`やり直す`},zh:{basic:`基本用法`,four:`4 位验证码`,letters:`字母与数字`,check:`校验验证码`,checkNote:`可先输入 482913 再尝试其他验证码，出错后输入下一位即会重新开始。`,app:`身份验证器`,appNote:`设置 source="authenticator" 后，密码管理器可以自动填充验证码，默认情况下不会在此输入框弹出。`,paste:`带粘贴按钮`,pasteNote:`设置 pasteButton 后，方框后的按钮可粘贴已复制的验证码，即使设置了 source="authenticator"，密码管理器也不会弹出。`,appHint:`请输入身份验证器应用中显示的 6 位验证码`,label:`验证码`,sent:`已发送至 linwei@example.com`,wrong:`验证码不正确`,right:`邮箱已验证`,hidden:`隐藏输入内容`,pin:`PIN 码`,disabled:`禁用`,seat:`预订编号`,again:`重新开始`},en:{basic:`Basic`,four:`Four digits`,letters:`Letters and digits`,check:`Checking the code`,checkNote:`Try 482913 or any other code; after an error, the next digit starts a new code.`,app:`Authenticator app`,appNote:`With source="authenticator", password managers can fill in the code; otherwise they leave the field alone.`,paste:`With a paste button`,pasteNote:`With pasteButton, a button after the boxes pastes the copied code, and password managers do not offer to fill it, even with source="authenticator".`,appHint:`Enter your authenticator app’s 6-digit code`,label:`Verification code`,sent:`We sent it to emma@example.com`,wrong:`That code isn’t right`,right:`Your address is confirmed`,hidden:`Hidden digits`,pin:`PIN`,disabled:`Disabled`,seat:`Booking code`,again:`Start again`}},`code-input.texts`),v=()=>void 0;function y(){return(0,h.jsx)(p,{onFormSubmit:v,children:(0,h.jsx)(d,{})})}function b(){let e=n(_),[r,o]=(0,m.useState)(``),[s,c]=(0,m.useState)(`idle`),[u,g]=(0,m.useState)(!1);return(0,h.jsxs)(p,{onFormSubmit:v,style:{width:300},children:[(0,h.jsxs)(i,{children:[(0,h.jsx)(t,{children:e.label}),(0,h.jsx)(d,{value:r,onValueChange:e=>{o(e),g(!1)},onValueComplete:e=>{c(`working`),setTimeout(()=>{let t=e===`482913`;c(t?`done`:`idle`),g(!t)},900)},invalid:u,feedback:s}),(0,h.jsx)(l,{error:u?e.wrong:void 0,children:s===`done`?e.right:e.sent})]}),(0,h.jsx)(f,{align:`start`,children:(0,h.jsx)(a,{tone:`secondary`,size:`small`,disabled:s!==`done`,onClick:()=>{o(``),c(`idle`)},children:e.again})})]})}function x(){let e=n(_);return(0,h.jsx)(p,{onFormSubmit:v,style:{width:360},children:(0,h.jsxs)(i,{children:[(0,h.jsx)(t,{children:e.label}),(0,h.jsx)(d,{source:`authenticator`}),(0,h.jsx)(l,{children:e.appHint})]})})}function S(){let e=n(_);return(0,h.jsx)(p,{onFormSubmit:v,style:{width:360},children:(0,h.jsxs)(i,{children:[(0,h.jsx)(t,{children:e.label}),(0,h.jsx)(d,{source:`authenticator`,pasteButton:!0}),(0,h.jsx)(l,{children:e.appHint})]})})}function C(){return(0,h.jsx)(p,{onFormSubmit:v,children:(0,h.jsx)(d,{length:4})})}function w(){let e=n(_);return(0,h.jsx)(p,{onFormSubmit:v,children:(0,h.jsx)(d,{length:8,groups:[4,4],validationType:`alphanumeric`,label:e.seat,defaultValue:`K7Q2`})})}function T(){let e=n(_);return(0,h.jsx)(p,{onFormSubmit:v,children:(0,h.jsx)(d,{length:4,mask:!0,label:e.pin,defaultValue:`20`})})}function E(){return(0,h.jsx)(p,{children:(0,h.jsx)(d,{disabled:!0,defaultValue:`482`})})}function D(){let e=n(_);return(0,h.jsxs)(s,{children:[(0,h.jsx)(u,{id:`basic`,code:{ja:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function Basic() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput />
    </Form>
  );
}`,zh:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function Basic() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput />
    </Form>
  );
}`,en:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function Basic() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput />
    </Form>
  );
}`,key:`code-input.code.basic`},needs:{parts:[`form`],packages:[]},title:e.basic,of:y}),(0,h.jsx)(u,{id:`checking-the-code`,code:{ja:`import { useState } from "react";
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
      <Field>
        <FieldLabel>認証コード</FieldLabel>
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
          error={isWrong ? "認証コードが正しくありません" : undefined}
        >
          {feedback === "done"
            ? "メールアドレスを確認しました"
            : "yui@example.com に送信しました"}
        </FieldMessage>
      </Field>
      <FormActions align="start">
        <Button
          tone="secondary"
          size="small"
          disabled={feedback !== "done"}
          onClick={() => {
            setCode("");
            setFeedback("idle");
          }}
        >
          やり直す
        </Button>
      </FormActions>
    </Form>
  );
}`,zh:`import { useState } from "react";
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
      <Field>
        <FieldLabel>验证码</FieldLabel>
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
        <FieldMessage error={isWrong ? "验证码不正确" : undefined}>
          {feedback === "done" ? "邮箱已验证" : "已发送至 linwei@example.com"}
        </FieldMessage>
      </Field>
      <FormActions align="start">
        <Button
          tone="secondary"
          size="small"
          disabled={feedback !== "done"}
          onClick={() => {
            setCode("");
            setFeedback("idle");
          }}
        >
          重新开始
        </Button>
      </FormActions>
    </Form>
  );
}`,en:`import { useState } from "react";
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
      <Field>
        <FieldLabel>Verification code</FieldLabel>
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
        <FieldMessage error={isWrong ? "That code isn’t right" : undefined}>
          {feedback === "done"
            ? "Your address is confirmed"
            : "We sent it to emma@example.com"}
        </FieldMessage>
      </Field>
      <FormActions align="start">
        <Button
          tone="secondary"
          size="small"
          disabled={feedback !== "done"}
          onClick={() => {
            setCode("");
            setFeedback("idle");
          }}
        >
          Start again
        </Button>
      </FormActions>
    </Form>
  );
}`,key:`code-input.code.checking-the-code`},needs:{parts:[`field`,`form`],packages:[]},title:e.check,note:e.checkNote,of:b}),(0,h.jsx)(u,{id:`from-an-authenticator-app`,code:{ja:`import { CodeInput } from "./ui/code-input";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function FromAnAuthenticatorApp() {
  return (
    <Form onFormSubmit={nothing} style={{ width: 360 }}>
      <Field>
        <FieldLabel>認証コード</FieldLabel>
        <CodeInput source="authenticator" />
        <FieldMessage>
          認証アプリに表示されている6桁のコードを入力してください
        </FieldMessage>
      </Field>
    </Form>
  );
}`,zh:`import { CodeInput } from "./ui/code-input";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function FromAnAuthenticatorApp() {
  return (
    <Form onFormSubmit={nothing} style={{ width: 360 }}>
      <Field>
        <FieldLabel>验证码</FieldLabel>
        <CodeInput source="authenticator" />
        <FieldMessage>请输入身份验证器应用中显示的 6 位验证码</FieldMessage>
      </Field>
    </Form>
  );
}`,en:`import { CodeInput } from "./ui/code-input";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function FromAnAuthenticatorApp() {
  return (
    <Form onFormSubmit={nothing} style={{ width: 360 }}>
      <Field>
        <FieldLabel>Verification code</FieldLabel>
        <CodeInput source="authenticator" />
        <FieldMessage>Enter your authenticator app’s 6-digit code</FieldMessage>
      </Field>
    </Form>
  );
}`,key:`code-input.code.from-an-authenticator-app`},needs:{parts:[`field`,`form`],packages:[]},title:e.app,note:e.appNote,of:x}),(0,h.jsx)(u,{id:`with-a-paste-button`,code:{ja:`import { CodeInput } from "./ui/code-input";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function WithAPasteButton() {
  return (
    <Form onFormSubmit={nothing} style={{ width: 360 }}>
      <Field>
        <FieldLabel>認証コード</FieldLabel>
        <CodeInput source="authenticator" pasteButton />
        <FieldMessage>
          認証アプリに表示されている6桁のコードを入力してください
        </FieldMessage>
      </Field>
    </Form>
  );
}`,zh:`import { CodeInput } from "./ui/code-input";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function WithAPasteButton() {
  return (
    <Form onFormSubmit={nothing} style={{ width: 360 }}>
      <Field>
        <FieldLabel>验证码</FieldLabel>
        <CodeInput source="authenticator" pasteButton />
        <FieldMessage>请输入身份验证器应用中显示的 6 位验证码</FieldMessage>
      </Field>
    </Form>
  );
}`,en:`import { CodeInput } from "./ui/code-input";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function WithAPasteButton() {
  return (
    <Form onFormSubmit={nothing} style={{ width: 360 }}>
      <Field>
        <FieldLabel>Verification code</FieldLabel>
        <CodeInput source="authenticator" pasteButton />
        <FieldMessage>Enter your authenticator app’s 6-digit code</FieldMessage>
      </Field>
    </Form>
  );
}`,key:`code-input.code.with-a-paste-button`},needs:{parts:[`field`,`form`],packages:[]},title:e.paste,note:e.pasteNote,of:S}),(0,h.jsx)(u,{id:`four-digits`,code:{ja:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function FourDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput length={4} />
    </Form>
  );
}`,zh:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function FourDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput length={4} />
    </Form>
  );
}`,en:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function FourDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput length={4} />
    </Form>
  );
}`,key:`code-input.code.four-digits`},needs:{parts:[`form`],packages:[]},title:e.four,of:C}),(0,h.jsx)(u,{id:`letters-and-digits`,code:{ja:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function LettersAndDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput
        length={8}
        groups={[4, 4]}
        validationType="alphanumeric"
        label="予約番号"
        defaultValue="K7Q2"
      />
    </Form>
  );
}`,zh:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function LettersAndDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput
        length={8}
        groups={[4, 4]}
        validationType="alphanumeric"
        label="预订编号"
        defaultValue="K7Q2"
      />
    </Form>
  );
}`,en:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function LettersAndDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput
        length={8}
        groups={[4, 4]}
        validationType="alphanumeric"
        label="Booking code"
        defaultValue="K7Q2"
      />
    </Form>
  );
}`,key:`code-input.code.letters-and-digits`},needs:{parts:[`form`],packages:[]},title:e.letters,of:w}),(0,h.jsx)(u,{id:`hidden-digits`,code:{ja:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function HiddenDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput length={4} mask label="暗証番号" defaultValue="20" />
    </Form>
  );
}`,zh:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function HiddenDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput length={4} mask label="PIN 码" defaultValue="20" />
    </Form>
  );
}`,en:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

const nothing = () => undefined;

export function HiddenDigits() {
  return (
    <Form onFormSubmit={nothing}>
      <CodeInput length={4} mask label="PIN" defaultValue="20" />
    </Form>
  );
}`,key:`code-input.code.hidden-digits`},needs:{parts:[`form`],packages:[]},title:e.hidden,of:T}),(0,h.jsx)(u,{id:`disabled`,code:{ja:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

export function Disabled() {
  return (
    <Form>
      <CodeInput disabled defaultValue="482" />
    </Form>
  );
}`,zh:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

export function Disabled() {
  return (
    <Form>
      <CodeInput disabled defaultValue="482" />
    </Form>
  );
}`,en:`import { CodeInput } from "./ui/code-input";
import { Form } from "./ui/form";

export function Disabled() {
  return (
    <Form>
      <CodeInput disabled defaultValue="482" />
    </Form>
  );
}`,key:`code-input.code.disabled`},needs:{parts:[`form`],packages:[]},title:e.disabled,of:E})]})}export{D as default,g as meta,_ as texts};