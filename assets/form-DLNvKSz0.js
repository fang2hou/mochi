import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Cn as n,E as r,Gn as i,Id as a,Ji as o,Sn as s,T as c,Ui as l,Ul as u,b as d,dt as f,ft as p,kn as m,ko as h,qi as g,v as _,va as v,xn as y,y as b}from"./index-CTq0M_w3.js";import{t as x}from"./date-picker-RvPJ0h7L.js";import{a as S,i as C,n as w,r as T,t as E}from"./form-C3LAYEhf.js";import{t as D}from"./number-field-Cbj3sprZ.js";import{t as O}from"./time-picker-COdQXOVU.js";var k=e(a(),1),A=t(),j={title:{ja:`フォーム`,zh:`表单`,en:`Form`},group:`fields`},M=o({ja:{basic:`基本`,basicNote:`すべての入力欄が正しいとき、すべての値とともにonFormSubmitが呼ばれます。`,name:`お名前`,nameNeeded:`お名前を入力してください`,mail:`メールアドレス`,mailWrong:`有効なメールアドレスを入力してください`,mailHelp:`このアドレスに返信します`,send:`送信`,server:`サーバーからのエラー`,serverNote:`入力欄の名前をキーにerrorsを返すとそれぞれの入力欄の下に表示され、最初の1つにフォーカスが移ります。`,space:`ワークスペース名`,spaceValue:`営業部`,spaceHelp:`すべてのメンバーに表示されます`,taken:`この名前はすでに使われています`,create:`作成`,failure:`送信に失敗したとき`,failureNote:`failureを返すかPromiseが失敗すると、ボタンの下に理由が表示され、入力した内容はそのまま残ります。`,comment:`コメント`,commentValue:`3ページ目のスケジュールはこれで問題なさそうです。`,offline:`通信できません。入力した内容は残っています。`,post:`投稿`,row:`横並び`,rowNote:`FormRowは短い入力欄を横に並べ、幅が足りないときは縦に積みます。`,day:`日付`,time:`時刻`,people:`人数`,peopleUnit:`名`,book:`予約する`,reset:`リセット`,resetNote:`type="reset"のボタンはすべての入力欄を初期値に戻し、エラーを消去します。`,language:`言語`,summary:`週次サマリーを受け取る`,keep:`ファイルの保持期間`,days:`日`,resetIt:`リセット`,save:`保存`,schema:`スキーマ検証`,schemaNote:`任意のスキーマライブラリの検証結果をerrorsOfに渡して、その結果を返します。`,from:`開始日`,to:`終了日`,order:`開始日より後の日付を選んでください`,visit:`来訪者の受付登録`,visitor:`来訪者氏名`,visitorValue:`高橋 健太`,host:`面会相手`,hostNeeded:`面会相手を選んでください`,hostHint:`社員を選択`,hostA:`山本 彩`,hostB:`中村 恒一`,hostC:`小林 真奈`,place:`待ち合わせ場所`,placeA:`受付`,placeB:`会議室`,placeC:`正面玄関`,optional:`任意`,note:`受付へのメモ`,noteHint:`車で来社予定`,register:`登録する`,advice:`使い方のポイント`,adviceDo1:`送信ボタンは押せる状態にしておき、押されたときに不足している入力欄を伝えます。`,adviceDont1:`すべて埋まるまでボタンを無効にすると、何が足りないのか分かりません。`,adviceDo2:`エラーの理由は該当する入力欄のすぐ下に表示します。`,adviceDont2:`入力欄から離れた1か所にエラーをまとめて表示しません。`,adviceError:`お名前またはメールアドレスに誤りがあります`},zh:{basic:`基本用法`,basicNote:`所有表单项通过校验后，会带着全部值调用 onFormSubmit。`,name:`姓名`,nameNeeded:`请输入姓名`,mail:`邮箱`,mailWrong:`请输入有效的邮箱地址`,mailHelp:`我们会回复至此邮箱`,send:`提交`,server:`服务端错误`,serverNote:`按表单项名称返回 errors，错误会显示在对应表单项下方，并将焦点移到第一个出错处。`,space:`工作区名称`,spaceValue:`市场部`,spaceHelp:`对所有成员可见`,taken:`该名称已被占用`,create:`创建`,failure:`提交失败时`,failureNote:`返回 failure 或让 Promise 拒绝时，原因会显示在按钮下方，已输入的内容会保留。`,comment:`评论`,commentValue:`第 3 页的排期我看没问题。`,offline:`网络未连接，你填写的评论仍在。`,post:`发布`,row:`并排布局`,rowNote:`FormRow 会将较短的表单项并排放置，空间不足时自动上下堆叠。`,day:`日期`,time:`时间`,people:`参加人数`,peopleUnit:`人`,book:`预订`,reset:`重置`,resetNote:`带有 type="reset" 的按钮会将所有表单项恢复为初始值并清除错误。`,language:`语言`,summary:`每周摘要邮件`,keep:`文件保留时长`,days:`天`,resetIt:`重置`,save:`保存`,schema:`Schema 校验`,schemaNote:`将任意校验库的问题列表传给 errorsOf 并返回结果即可。`,from:`开始日期`,to:`结束日期`,order:`请选择晚于开始日期的日期`,visit:`访客登记`,visitor:`访客姓名`,visitorValue:`周明远`,host:`接待人`,hostNeeded:`请选择接待人`,hostHint:`选择同事`,hostA:`陈思远`,hostB:`王欣怡`,hostC:`赵宇航`,place:`会面地点`,placeA:`前台`,placeB:`会议室`,placeC:`正门大厅`,optional:`选填`,note:`前台备注`,noteHint:`自驾来访`,register:`登记`,advice:`使用建议`,adviceDo1:`保持提交按钮可用，在点击后提示缺少哪些表单项。`,adviceDont1:`不要在填完所有内容前禁用按钮，否则用户无从得知缺了什么。`,adviceDo2:`将错误原因放在对应的表单项下方。`,adviceDont2:`不要在远离表单项的地方把错误汇总成一行。`,adviceError:`姓名或邮箱填写有误`},en:{basic:`Basic`,basicNote:`onFormSubmit is called with all values once every field is right.`,name:`Name`,nameNeeded:`Enter your name`,mail:`Email`,mailWrong:`Enter a valid email address`,mailHelp:`We’ll reply to this address`,send:`Send`,server:`Errors from the server`,serverNote:`Return errors by field name; they appear under their fields, and the first one gets the focus.`,space:`Workspace name`,spaceValue:`Sales`,spaceHelp:`Visible to all members`,taken:`That name is already taken`,create:`Create`,failure:`When sending fails`,failureNote:`Return a failure, or let the promise reject, and the reason appears below the button; what was typed stays.`,comment:`Comment`,commentValue:`The schedule on page 3 looks good to me.`,offline:`No connection. Your comment is still here.`,post:`Post`,row:`Side by side`,rowNote:`FormRow puts short fields side by side and stacks them where there’s no room.`,day:`Date`,time:`Time`,people:`Attendees`,peopleUnit:`people`,book:`Book`,reset:`Reset`,resetNote:`A button with type="reset" puts every field back to its first value and clears the errors.`,language:`Language`,summary:`Weekly summary`,keep:`Keep files for`,days:`days`,resetIt:`Reset`,save:`Save`,schema:`With a schema`,schemaNote:`Pass the issues of any schema library to errorsOf and return the result.`,from:`Start date`,to:`End date`,order:`Choose a date after the start date`,visit:`Visitor registration`,visitor:`Visitor name`,visitorValue:`Hannah Brooks`,host:`Host`,hostNeeded:`Choose a host`,hostHint:`Select a colleague`,hostA:`Maya Patel`,hostB:`Daniel Kim`,hostC:`Sarah Jenkins`,place:`Meeting point`,placeA:`Reception`,placeB:`Meeting room`,placeC:`Main entrance`,optional:`Optional`,note:`Note for reception`,noteHint:`Arrives by car`,register:`Register`,advice:`Guidelines`,adviceDo1:`Keep the button active and say what’s missing once it’s pressed.`,adviceDont1:`Don’t disable the button until everything is filled in; no one learns what’s missing.`,adviceDo2:`Put the reason under the field it’s about.`,adviceDont2:`Don’t gather the errors in one line far from the fields.`,adviceError:`The name or the email is wrong`}},`form.texts`),N=e=>new Promise(t=>{window.setTimeout(t,e)});function P(){let e=g(M);return(0,A.jsxs)(E,{onFormSubmit:async e=>{await N(900),console.info(e)},style:{width:320},children:[(0,A.jsxs)(y,{name:`name`,validate:t=>t===``?e.nameNeeded:null,children:[(0,A.jsx)(s,{children:e.name}),(0,A.jsx)(v,{autoComplete:`name`}),(0,A.jsx)(n,{})]}),(0,A.jsxs)(y,{name:`mail`,validate:t=>/^\S+@\S+\.\S+$/u.test(String(t))?null:e.mailWrong,children:[(0,A.jsx)(s,{children:e.mail}),(0,A.jsx)(v,{inputMode:`email`,autoComplete:`email`}),(0,A.jsx)(n,{children:e.mailHelp})]}),(0,A.jsx)(w,{children:(0,A.jsx)(C,{children:e.send})})]})}function F(){let e=g(M);return(0,A.jsxs)(E,{onFormSubmit:async({space:t})=>(await N(900),t===e.spaceValue?{errors:{space:e.taken}}:void 0),style:{width:320},children:[(0,A.jsxs)(y,{name:`space`,children:[(0,A.jsx)(s,{children:e.space}),(0,A.jsx)(v,{defaultValue:e.spaceValue}),(0,A.jsx)(n,{children:e.spaceHelp})]}),(0,A.jsx)(w,{children:(0,A.jsx)(C,{children:e.create})})]})}function I(){let e=g(M),[t,n]=(0,k.useState)(!1);return(0,A.jsxs)(E,{onFormSubmit:async()=>(await N(900),n(!0),t?void 0:{failure:e.offline}),style:{width:360},children:[(0,A.jsxs)(y,{name:`comment`,children:[(0,A.jsx)(s,{children:e.comment}),(0,A.jsx)(i,{minRows:2,defaultValue:e.commentValue})]}),(0,A.jsx)(w,{children:(0,A.jsx)(C,{children:e.post})})]})}function L(){let e=g(M);return(0,A.jsxs)(E,{onFormSubmit:()=>N(900),style:{width:540},children:[(0,A.jsxs)(T,{least:160,children:[(0,A.jsxs)(y,{name:`day`,children:[(0,A.jsx)(s,{children:e.day}),(0,A.jsx)(x,{label:e.day,defaultValue:`2026-12-17`})]}),(0,A.jsxs)(y,{name:`time`,children:[(0,A.jsx)(s,{children:e.time}),(0,A.jsx)(O,{label:e.time,defaultValue:`14:00`})]}),(0,A.jsxs)(y,{name:`people`,children:[(0,A.jsx)(s,{children:e.people}),(0,A.jsx)(D,{label:e.people,defaultValue:6,min:1,unit:e.peopleUnit})]})]}),(0,A.jsx)(w,{children:(0,A.jsx)(C,{children:e.book})})]})}function R(){let e=g(M);return(0,A.jsxs)(E,{onFormSubmit:()=>N(900),style:{width:320},children:[(0,A.jsxs)(y,{name:`language`,children:[(0,A.jsx)(s,{children:e.language}),(0,A.jsx)(p,{label:e.language,defaultValue:`en`,options:[{value:`en`,label:`English`},{value:`fr`,label:`Français`},{value:`ja`,label:`日本語`},{value:`ko`,label:`한국어`},{value:`zh`,label:`简体中文`},{value:`zh-Hant`,label:`繁體中文`}]})]}),(0,A.jsxs)(y,{name:`keep`,children:[(0,A.jsx)(s,{children:e.keep}),(0,A.jsx)(D,{label:e.keep,defaultValue:30,min:1,max:365,unit:e.days})]}),(0,A.jsx)(m,{controlAtEnd:!0,control:(0,A.jsx)(f,{name:`summary`,defaultChecked:!0}),children:e.summary}),(0,A.jsxs)(w,{children:[(0,A.jsx)(u,{tone:`ghost`,type:`reset`,children:e.resetIt}),(0,A.jsx)(C,{children:e.save})]})]})}var z=e=>({"~standard":{validate:t=>t.to>t.from?{value:t}:{issues:[{message:e,path:[`to`]}]}}});function B(){let e=g(M);return(0,A.jsxs)(E,{onFormSubmit:async t=>{let n=z(e.order)[`~standard`].validate(t);if(n.issues)return{errors:S(n.issues)};await N(900)},style:{width:420},children:[(0,A.jsxs)(T,{least:160,children:[(0,A.jsxs)(y,{name:`from`,children:[(0,A.jsx)(s,{children:e.from}),(0,A.jsx)(x,{label:e.from,defaultValue:`2026-12-21`}),(0,A.jsx)(n,{})]}),(0,A.jsxs)(y,{name:`to`,children:[(0,A.jsx)(s,{children:e.to}),(0,A.jsx)(x,{label:e.to,defaultValue:`2026-12-18`}),(0,A.jsx)(n,{})]})]}),(0,A.jsx)(w,{children:(0,A.jsx)(C,{children:e.send})})]})}function V(){let e=g(M);return(0,A.jsxs)(E,{onFormSubmit:()=>N(1200),style:{width:480},children:[(0,A.jsxs)(T,{children:[(0,A.jsxs)(y,{name:`visitor`,validate:t=>t===``?e.nameNeeded:null,children:[(0,A.jsx)(s,{children:e.visitor}),(0,A.jsx)(v,{defaultValue:e.visitorValue}),(0,A.jsx)(n,{})]}),(0,A.jsxs)(y,{name:`host`,validate:t=>t?null:e.hostNeeded,children:[(0,A.jsx)(s,{children:e.host}),(0,A.jsx)(p,{label:e.host,placeholder:e.hostHint,options:[{value:`a`,label:e.hostA},{value:`b`,label:e.hostB},{value:`c`,label:e.hostC}]}),(0,A.jsx)(n,{})]}),(0,A.jsxs)(y,{name:`day`,children:[(0,A.jsx)(s,{children:e.day}),(0,A.jsx)(x,{label:e.day,defaultValue:`2026-12-17`}),(0,A.jsx)(n,{})]}),(0,A.jsxs)(y,{name:`time`,children:[(0,A.jsx)(s,{children:e.time}),(0,A.jsx)(O,{label:e.time,defaultValue:`10:00`}),(0,A.jsx)(n,{})]})]}),(0,A.jsxs)(y,{name:`place`,children:[(0,A.jsx)(s,{children:e.place}),(0,A.jsx)(h,{label:e.place,defaultValue:`reception`,options:[{value:`reception`,label:e.placeA},{value:`room`,label:e.placeB},{value:`entrance`,label:e.placeC}]})]}),(0,A.jsxs)(y,{name:`note`,children:[(0,A.jsx)(s,{note:e.optional,children:e.note}),(0,A.jsx)(i,{minRows:2,placeholder:e.noteHint})]}),(0,A.jsx)(w,{children:(0,A.jsx)(C,{children:e.register})})]})}var H={width:220};function U(){let e=g(M);return(0,A.jsxs)(d,{children:[(0,A.jsx)(b,{id:`basic`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function Basic() {
  return (
    <Form
      onFormSubmit={async (values) => {
        await answer(900);
        console.info(values);
      }}
      style={{ width: 320 }}
    >
      <Field
        name="name"
        validate={(name) => (name === "" ? "お名前を入力してください" : null)}
      >
        <FieldLabel>お名前</FieldLabel>
        <Input autoComplete="name" />
        <FieldMessage />
      </Field>
      <Field
        name="mail"
        validate={(mail) =>
          /^\\S+@\\S+\\.\\S+$/u.test(String(mail))
            ? null
            : "有効なメールアドレスを入力してください"
        }
      >
        <FieldLabel>メールアドレス</FieldLabel>
        <Input inputMode="email" autoComplete="email" />
        <FieldMessage>このアドレスに返信します</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>送信</FormSubmit>
      </FormActions>
    </Form>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function Basic() {
  return (
    <Form
      onFormSubmit={async (values) => {
        await answer(900);
        console.info(values);
      }}
      style={{ width: 320 }}
    >
      <Field
        name="name"
        validate={(name) => (name === "" ? "请输入姓名" : null)}
      >
        <FieldLabel>姓名</FieldLabel>
        <Input autoComplete="name" />
        <FieldMessage />
      </Field>
      <Field
        name="mail"
        validate={(mail) =>
          /^\\S+@\\S+\\.\\S+$/u.test(String(mail)) ? null : "请输入有效的邮箱地址"
        }
      >
        <FieldLabel>邮箱</FieldLabel>
        <Input inputMode="email" autoComplete="email" />
        <FieldMessage>我们会回复至此邮箱</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>提交</FormSubmit>
      </FormActions>
    </Form>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function Basic() {
  return (
    <Form
      onFormSubmit={async (values) => {
        await answer(900);
        console.info(values);
      }}
      style={{ width: 320 }}
    >
      <Field
        name="name"
        validate={(name) => (name === "" ? "Enter your name" : null)}
      >
        <FieldLabel>Name</FieldLabel>
        <Input autoComplete="name" />
        <FieldMessage />
      </Field>
      <Field
        name="mail"
        validate={(mail) =>
          /^\\S+@\\S+\\.\\S+$/u.test(String(mail))
            ? null
            : "Enter a valid email address"
        }
      >
        <FieldLabel>Email</FieldLabel>
        <Input inputMode="email" autoComplete="email" />
        <FieldMessage>We’ll reply to this address</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>Send</FormSubmit>
      </FormActions>
    </Form>
  );
}`,key:`form.code.basic`},needs:{parts:[`field`,`input`],packages:[]},title:e.basic,note:e.basicNote,of:P}),(0,A.jsx)(b,{id:`server-errors`,code:{ja:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function ServerErrors() {
  return (
    <Form
      onFormSubmit={async ({ space }) => {
        await answer(900);
        return space === "営業部"
          ? { errors: { space: "この名前はすでに使われています" } }
          : undefined;
      }}
      style={{ width: 320 }}
    >
      <Field name="space">
        <FieldLabel>ワークスペース名</FieldLabel>
        <Input defaultValue="営業部" />
        <FieldMessage>すべてのメンバーに表示されます</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>作成</FormSubmit>
      </FormActions>
    </Form>
  );
}`,zh:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function ServerErrors() {
  return (
    <Form
      onFormSubmit={async ({ space }) => {
        await answer(900);
        return space === "市场部"
          ? { errors: { space: "该名称已被占用" } }
          : undefined;
      }}
      style={{ width: 320 }}
    >
      <Field name="space">
        <FieldLabel>工作区名称</FieldLabel>
        <Input defaultValue="市场部" />
        <FieldMessage>对所有成员可见</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>创建</FormSubmit>
      </FormActions>
    </Form>
  );
}`,en:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function ServerErrors() {
  return (
    <Form
      onFormSubmit={async ({ space }) => {
        await answer(900);
        return space === "Sales"
          ? { errors: { space: "That name is already taken" } }
          : undefined;
      }}
      style={{ width: 320 }}
    >
      <Field name="space">
        <FieldLabel>Workspace name</FieldLabel>
        <Input defaultValue="Sales" />
        <FieldMessage>Visible to all members</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>Create</FormSubmit>
      </FormActions>
    </Form>
  );
}`,key:`form.code.server-errors`},needs:{parts:[`field`,`input`],packages:[]},title:e.server,note:e.serverNote,of:F}),(0,A.jsx)(b,{id:`sending-fails`,code:{ja:`import { useState } from "react";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Textarea } from "./ui/textarea";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function SendingFails() {
  const [isOnline, setOnline] = useState(false);
  return (
    <Form
      onFormSubmit={async () => {
        await answer(900);
        setOnline(true);
        return isOnline
          ? undefined
          : { failure: "通信できません。入力した内容は残っています。" };
      }}
      style={{ width: 360 }}
    >
      <Field name="comment">
        <FieldLabel>コメント</FieldLabel>
        <Textarea
          minRows={2}
          defaultValue="3ページ目のスケジュールはこれで問題なさそうです。"
        />
      </Field>
      <FormActions>
        <FormSubmit>投稿</FormSubmit>
      </FormActions>
    </Form>
  );
}`,zh:`import { useState } from "react";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Textarea } from "./ui/textarea";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function SendingFails() {
  const [isOnline, setOnline] = useState(false);
  return (
    <Form
      onFormSubmit={async () => {
        await answer(900);
        setOnline(true);
        return isOnline
          ? undefined
          : { failure: "网络未连接，你填写的评论仍在。" };
      }}
      style={{ width: 360 }}
    >
      <Field name="comment">
        <FieldLabel>评论</FieldLabel>
        <Textarea minRows={2} defaultValue="第 3 页的排期我看没问题。" />
      </Field>
      <FormActions>
        <FormSubmit>发布</FormSubmit>
      </FormActions>
    </Form>
  );
}`,en:`import { useState } from "react";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { Textarea } from "./ui/textarea";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function SendingFails() {
  const [isOnline, setOnline] = useState(false);
  return (
    <Form
      onFormSubmit={async () => {
        await answer(900);
        setOnline(true);
        return isOnline
          ? undefined
          : { failure: "No connection. Your comment is still here." };
      }}
      style={{ width: 360 }}
    >
      <Field name="comment">
        <FieldLabel>Comment</FieldLabel>
        <Textarea
          minRows={2}
          defaultValue="The schedule on page 3 looks good to me."
        />
      </Field>
      <FormActions>
        <FormSubmit>Post</FormSubmit>
      </FormActions>
    </Form>
  );
}`,key:`form.code.sending-fails`},needs:{parts:[`field`,`textarea`],packages:[]},title:e.failure,note:e.failureNote,of:I}),(0,A.jsx)(b,{id:`reset`,code:{ja:`import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { FormControlLabel } from "./ui/form-control-label";
import { NumberField } from "./ui/number-field";
import { Select } from "./ui/select";
import { Switch } from "./ui/switch";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function Reset() {
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 320 }}>
      <Field name="language">
        <FieldLabel>言語</FieldLabel>
        <Select
          label="言語"
          defaultValue="en"
          options={[
            { value: "en", label: "English" },
            { value: "fr", label: "Français" },
            { value: "ja", label: "日本語" },
            { value: "ko", label: "한국어" },
            { value: "zh", label: "简体中文" },
            { value: "zh-Hant", label: "繁體中文" },
          ]}
        />
      </Field>
      <Field name="keep">
        <FieldLabel>ファイルの保持期間</FieldLabel>
        <NumberField
          label="ファイルの保持期間"
          defaultValue={30}
          min={1}
          max={365}
          unit="日"
        />
      </Field>
      <FormControlLabel
        controlAtEnd
        control={<Switch name="summary" defaultChecked />}
      >
        週次サマリーを受け取る
      </FormControlLabel>
      <FormActions>
        <Button tone="ghost" type="reset">
          リセット
        </Button>
        <FormSubmit>保存</FormSubmit>
      </FormActions>
    </Form>
  );
}`,zh:`import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { FormControlLabel } from "./ui/form-control-label";
import { NumberField } from "./ui/number-field";
import { Select } from "./ui/select";
import { Switch } from "./ui/switch";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function Reset() {
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 320 }}>
      <Field name="language">
        <FieldLabel>语言</FieldLabel>
        <Select
          label="语言"
          defaultValue="en"
          options={[
            { value: "en", label: "English" },
            { value: "fr", label: "Français" },
            { value: "ja", label: "日本語" },
            { value: "ko", label: "한국어" },
            { value: "zh", label: "简体中文" },
            { value: "zh-Hant", label: "繁體中文" },
          ]}
        />
      </Field>
      <Field name="keep">
        <FieldLabel>文件保留时长</FieldLabel>
        <NumberField
          label="文件保留时长"
          defaultValue={30}
          min={1}
          max={365}
          unit="天"
        />
      </Field>
      <FormControlLabel
        controlAtEnd
        control={<Switch name="summary" defaultChecked />}
      >
        每周摘要邮件
      </FormControlLabel>
      <FormActions>
        <Button tone="ghost" type="reset">
          重置
        </Button>
        <FormSubmit>保存</FormSubmit>
      </FormActions>
    </Form>
  );
}`,en:`import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { FormControlLabel } from "./ui/form-control-label";
import { NumberField } from "./ui/number-field";
import { Select } from "./ui/select";
import { Switch } from "./ui/switch";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function Reset() {
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 320 }}>
      <Field name="language">
        <FieldLabel>Language</FieldLabel>
        <Select
          label="Language"
          defaultValue="en"
          options={[
            { value: "en", label: "English" },
            { value: "fr", label: "Français" },
            { value: "ja", label: "日本語" },
            { value: "ko", label: "한국어" },
            { value: "zh", label: "简体中文" },
            { value: "zh-Hant", label: "繁體中文" },
          ]}
        />
      </Field>
      <Field name="keep">
        <FieldLabel>Keep files for</FieldLabel>
        <NumberField
          label="Keep files for"
          defaultValue={30}
          min={1}
          max={365}
          unit="days"
        />
      </Field>
      <FormControlLabel
        controlAtEnd
        control={<Switch name="summary" defaultChecked />}
      >
        Weekly summary
      </FormControlLabel>
      <FormActions>
        <Button tone="ghost" type="reset">
          Reset
        </Button>
        <FormSubmit>Save</FormSubmit>
      </FormActions>
    </Form>
  );
}`,key:`form.code.reset`},needs:{parts:[`field`,`form-control-label`,`number-field`,`select`,`switch`],packages:[]},title:e.reset,note:e.resetNote,of:R}),(0,A.jsx)(b,{id:`side-by-side`,code:{ja:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "./ui/form";
import { NumberField } from "./ui/number-field";
import { TimePicker } from "./ui/time-picker";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function SideBySide() {
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 540 }}>
      <FormRow least={160}>
        <Field name="day">
          <FieldLabel>日付</FieldLabel>
          <DatePicker label="日付" defaultValue="2026-12-17" />
        </Field>
        <Field name="time">
          <FieldLabel>時刻</FieldLabel>
          <TimePicker label="時刻" defaultValue="14:00" />
        </Field>
        <Field name="people">
          <FieldLabel>人数</FieldLabel>
          <NumberField label="人数" defaultValue={6} min={1} unit="名" />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>予約する</FormSubmit>
      </FormActions>
    </Form>
  );
}`,zh:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "./ui/form";
import { NumberField } from "./ui/number-field";
import { TimePicker } from "./ui/time-picker";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function SideBySide() {
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 540 }}>
      <FormRow least={160}>
        <Field name="day">
          <FieldLabel>日期</FieldLabel>
          <DatePicker label="日期" defaultValue="2026-12-17" />
        </Field>
        <Field name="time">
          <FieldLabel>时间</FieldLabel>
          <TimePicker label="时间" defaultValue="14:00" />
        </Field>
        <Field name="people">
          <FieldLabel>参加人数</FieldLabel>
          <NumberField label="参加人数" defaultValue={6} min={1} unit="人" />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>预订</FormSubmit>
      </FormActions>
    </Form>
  );
}`,en:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel } from "./ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "./ui/form";
import { NumberField } from "./ui/number-field";
import { TimePicker } from "./ui/time-picker";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function SideBySide() {
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 540 }}>
      <FormRow least={160}>
        <Field name="day">
          <FieldLabel>Date</FieldLabel>
          <DatePicker label="Date" defaultValue="2026-12-17" />
        </Field>
        <Field name="time">
          <FieldLabel>Time</FieldLabel>
          <TimePicker label="Time" defaultValue="14:00" />
        </Field>
        <Field name="people">
          <FieldLabel>Attendees</FieldLabel>
          <NumberField
            label="Attendees"
            defaultValue={6}
            min={1}
            unit="people"
          />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>Book</FormSubmit>
      </FormActions>
    </Form>
  );
}`,key:`form.code.side-by-side`},needs:{parts:[`date-picker`,`field`,`number-field`,`time-picker`],packages:[]},title:e.row,note:e.rowNote,of:L}),(0,A.jsx)(b,{id:`with-schema`,code:{ja:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import {
  errorsOf,
  Form,
  FormActions,
  FormRow,
  FormSubmit,
  type FormValues,
} from "./ui/form";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const absence = (order: string) => ({
  "~standard": {
    validate: (values: FormValues) =>
      values["to"] > values["from"]
        ? { value: values }
        : { issues: [{ message: order, path: ["to"] }] },
  },
});

export function WithSchema() {
  return (
    <Form
      onFormSubmit={async (values) => {
        const found =
          absence("開始日より後の日付を選んでください")["~standard"].validate(
            values,
          );
        if (found.issues) return { errors: errorsOf(found.issues) };
        await answer(900);
        return undefined;
      }}
      style={{ width: 420 }}
    >
      <FormRow least={160}>
        <Field name="from">
          <FieldLabel>開始日</FieldLabel>
          <DatePicker label="開始日" defaultValue="2026-12-21" />
          <FieldMessage />
        </Field>
        <Field name="to">
          <FieldLabel>終了日</FieldLabel>
          <DatePicker label="終了日" defaultValue="2026-12-18" />
          <FieldMessage />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>送信</FormSubmit>
      </FormActions>
    </Form>
  );
}`,zh:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import {
  errorsOf,
  Form,
  FormActions,
  FormRow,
  FormSubmit,
  type FormValues,
} from "./ui/form";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const absence = (order: string) => ({
  "~standard": {
    validate: (values: FormValues) =>
      values["to"] > values["from"]
        ? { value: values }
        : { issues: [{ message: order, path: ["to"] }] },
  },
});

export function WithSchema() {
  return (
    <Form
      onFormSubmit={async (values) => {
        const found =
          absence("请选择晚于开始日期的日期")["~standard"].validate(values);
        if (found.issues) return { errors: errorsOf(found.issues) };
        await answer(900);
        return undefined;
      }}
      style={{ width: 420 }}
    >
      <FormRow least={160}>
        <Field name="from">
          <FieldLabel>开始日期</FieldLabel>
          <DatePicker label="开始日期" defaultValue="2026-12-21" />
          <FieldMessage />
        </Field>
        <Field name="to">
          <FieldLabel>结束日期</FieldLabel>
          <DatePicker label="结束日期" defaultValue="2026-12-18" />
          <FieldMessage />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>提交</FormSubmit>
      </FormActions>
    </Form>
  );
}`,en:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import {
  errorsOf,
  Form,
  FormActions,
  FormRow,
  FormSubmit,
  type FormValues,
} from "./ui/form";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const absence = (order: string) => ({
  "~standard": {
    validate: (values: FormValues) =>
      values["to"] > values["from"]
        ? { value: values }
        : { issues: [{ message: order, path: ["to"] }] },
  },
});

export function WithSchema() {
  return (
    <Form
      onFormSubmit={async (values) => {
        const found = absence("Choose a date after the start date")[
          "~standard"
        ].validate(values);
        if (found.issues) return { errors: errorsOf(found.issues) };
        await answer(900);
        return undefined;
      }}
      style={{ width: 420 }}
    >
      <FormRow least={160}>
        <Field name="from">
          <FieldLabel>Start date</FieldLabel>
          <DatePicker label="Start date" defaultValue="2026-12-21" />
          <FieldMessage />
        </Field>
        <Field name="to">
          <FieldLabel>End date</FieldLabel>
          <DatePicker label="End date" defaultValue="2026-12-18" />
          <FieldMessage />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>Send</FormSubmit>
      </FormActions>
    </Form>
  );
}`,key:`form.code.with-schema`},needs:{parts:[`date-picker`,`field`],packages:[]},title:e.schema,note:e.schemaNote,of:B}),(0,A.jsx)(b,{id:`visitor-registration`,code:{ja:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { TimePicker } from "./ui/time-picker";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function VisitorRegistration() {
  return (
    <Form onFormSubmit={() => answer(1200)} style={{ width: 480 }}>
      <FormRow>
        <Field
          name="visitor"
          validate={(name) => (name === "" ? "お名前を入力してください" : null)}
        >
          <FieldLabel>来訪者氏名</FieldLabel>
          <Input defaultValue="高橋 健太" />
          <FieldMessage />
        </Field>
        <Field
          name="host"
          validate={(host) => (host ? null : "面会相手を選んでください")}
        >
          <FieldLabel>面会相手</FieldLabel>
          <Select
            label="面会相手"
            placeholder="社員を選択"
            options={[
              { value: "a", label: "山本 彩" },
              { value: "b", label: "中村 恒一" },
              { value: "c", label: "小林 真奈" },
            ]}
          />
          <FieldMessage />
        </Field>
        <Field name="day">
          <FieldLabel>日付</FieldLabel>
          <DatePicker label="日付" defaultValue="2026-12-17" />
          <FieldMessage />
        </Field>
        <Field name="time">
          <FieldLabel>時刻</FieldLabel>
          <TimePicker label="時刻" defaultValue="10:00" />
          <FieldMessage />
        </Field>
      </FormRow>
      <Field name="place">
        <FieldLabel>待ち合わせ場所</FieldLabel>
        <SegmentedControl
          label="待ち合わせ場所"
          defaultValue="reception"
          options={[
            { value: "reception", label: "受付" },
            { value: "room", label: "会議室" },
            { value: "entrance", label: "正面玄関" },
          ]}
        />
      </Field>
      <Field name="note">
        <FieldLabel note="任意">受付へのメモ</FieldLabel>
        <Textarea minRows={2} placeholder="車で来社予定" />
      </Field>
      <FormActions>
        <FormSubmit>登録する</FormSubmit>
      </FormActions>
    </Form>
  );
}`,zh:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { TimePicker } from "./ui/time-picker";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function VisitorRegistration() {
  return (
    <Form onFormSubmit={() => answer(1200)} style={{ width: 480 }}>
      <FormRow>
        <Field
          name="visitor"
          validate={(name) => (name === "" ? "请输入姓名" : null)}
        >
          <FieldLabel>访客姓名</FieldLabel>
          <Input defaultValue="周明远" />
          <FieldMessage />
        </Field>
        <Field name="host" validate={(host) => (host ? null : "请选择接待人")}>
          <FieldLabel>接待人</FieldLabel>
          <Select
            label="接待人"
            placeholder="选择同事"
            options={[
              { value: "a", label: "陈思远" },
              { value: "b", label: "王欣怡" },
              { value: "c", label: "赵宇航" },
            ]}
          />
          <FieldMessage />
        </Field>
        <Field name="day">
          <FieldLabel>日期</FieldLabel>
          <DatePicker label="日期" defaultValue="2026-12-17" />
          <FieldMessage />
        </Field>
        <Field name="time">
          <FieldLabel>时间</FieldLabel>
          <TimePicker label="时间" defaultValue="10:00" />
          <FieldMessage />
        </Field>
      </FormRow>
      <Field name="place">
        <FieldLabel>会面地点</FieldLabel>
        <SegmentedControl
          label="会面地点"
          defaultValue="reception"
          options={[
            { value: "reception", label: "前台" },
            { value: "room", label: "会议室" },
            { value: "entrance", label: "正门大厅" },
          ]}
        />
      </Field>
      <Field name="note">
        <FieldLabel note="选填">前台备注</FieldLabel>
        <Textarea minRows={2} placeholder="自驾来访" />
      </Field>
      <FormActions>
        <FormSubmit>登记</FormSubmit>
      </FormActions>
    </Form>
  );
}`,en:`import { DatePicker } from "./ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Form, FormActions, FormRow, FormSubmit } from "./ui/form";
import { Input } from "./ui/input";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { TimePicker } from "./ui/time-picker";

const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export function VisitorRegistration() {
  return (
    <Form onFormSubmit={() => answer(1200)} style={{ width: 480 }}>
      <FormRow>
        <Field
          name="visitor"
          validate={(name) => (name === "" ? "Enter your name" : null)}
        >
          <FieldLabel>Visitor name</FieldLabel>
          <Input defaultValue="Hannah Brooks" />
          <FieldMessage />
        </Field>
        <Field name="host" validate={(host) => (host ? null : "Choose a host")}>
          <FieldLabel>Host</FieldLabel>
          <Select
            label="Host"
            placeholder="Select a colleague"
            options={[
              { value: "a", label: "Maya Patel" },
              { value: "b", label: "Daniel Kim" },
              { value: "c", label: "Sarah Jenkins" },
            ]}
          />
          <FieldMessage />
        </Field>
        <Field name="day">
          <FieldLabel>Date</FieldLabel>
          <DatePicker label="Date" defaultValue="2026-12-17" />
          <FieldMessage />
        </Field>
        <Field name="time">
          <FieldLabel>Time</FieldLabel>
          <TimePicker label="Time" defaultValue="10:00" />
          <FieldMessage />
        </Field>
      </FormRow>
      <Field name="place">
        <FieldLabel>Meeting point</FieldLabel>
        <SegmentedControl
          label="Meeting point"
          defaultValue="reception"
          options={[
            { value: "reception", label: "Reception" },
            { value: "room", label: "Meeting room" },
            { value: "entrance", label: "Main entrance" },
          ]}
        />
      </Field>
      <Field name="note">
        <FieldLabel note="Optional">Note for reception</FieldLabel>
        <Textarea minRows={2} placeholder="Arrives by car" />
      </Field>
      <FormActions>
        <FormSubmit>Register</FormSubmit>
      </FormActions>
    </Form>
  );
}`,key:`form.code.visitor-registration`},needs:{parts:[`date-picker`,`field`,`input`,`segmented-control`,`select`,`textarea`,`time-picker`],packages:[]},title:e.visit,of:V}),(0,A.jsxs)(_,{title:e.advice,children:[(0,A.jsx)(c,{note:e.adviceDo1,children:(0,A.jsxs)(E,{style:H,children:[(0,A.jsxs)(y,{invalid:!0,children:[(0,A.jsx)(s,{children:e.name}),(0,A.jsx)(v,{}),(0,A.jsx)(n,{error:e.nameNeeded})]}),(0,A.jsx)(w,{children:(0,A.jsx)(u,{tone:`primary`,children:e.send})})]})}),(0,A.jsx)(r,{note:e.adviceDont1,children:(0,A.jsxs)(E,{style:H,children:[(0,A.jsxs)(y,{children:[(0,A.jsx)(s,{children:e.name}),(0,A.jsx)(v,{}),(0,A.jsx)(n,{})]}),(0,A.jsx)(w,{children:(0,A.jsx)(u,{tone:`primary`,disabled:!0,children:e.send})})]})}),(0,A.jsx)(c,{note:e.adviceDo2,children:(0,A.jsxs)(E,{style:H,children:[(0,A.jsxs)(y,{children:[(0,A.jsx)(s,{children:e.name}),(0,A.jsx)(v,{defaultValue:e.visitorValue}),(0,A.jsx)(n,{})]}),(0,A.jsxs)(y,{invalid:!0,children:[(0,A.jsx)(s,{children:e.mail}),(0,A.jsx)(v,{defaultValue:`hello@example`}),(0,A.jsx)(n,{error:e.mailWrong})]})]})}),(0,A.jsx)(r,{note:e.adviceDont2,children:(0,A.jsxs)(E,{style:H,children:[(0,A.jsx)(l,{tone:`danger`,title:e.adviceError}),(0,A.jsxs)(y,{children:[(0,A.jsx)(s,{children:e.name}),(0,A.jsx)(v,{defaultValue:e.visitorValue})]}),(0,A.jsxs)(y,{children:[(0,A.jsx)(s,{children:e.mail}),(0,A.jsx)(v,{defaultValue:`hello@example`})]})]})})]})]})}export{U as default,j as meta,M as texts};