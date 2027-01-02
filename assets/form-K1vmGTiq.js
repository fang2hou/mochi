var e={texts:{basic:`基本用法`,basicNote:`所有表單欄位皆正確後，會以全部的值呼叫 onFormSubmit。`,name:`姓名`,nameNeeded:`請輸入姓名`,mail:`電子郵件`,mailWrong:`請輸入有效的電子郵件地址`,mailHelp:`我們會回覆至此信箱`,send:`送出`,server:`伺服器回傳錯誤`,serverNote:`依表單欄位名稱回傳 errors，錯誤會顯示在對應表單欄位下方，並將焦點移至第一個錯誤欄位。`,space:`工作區名稱`,spaceValue:`業務部`,spaceHelp:`所有成員皆可看見`,taken:`此名稱已被使用`,create:`建立`,failure:`送出失敗時`,failureNote:`回傳 failure 或讓 Promise 拒絕時，原因會顯示在按鈕下方，已輸入的內容仍會保留。`,comment:`留言`,commentValue:`第 3 頁的時程安排我看沒問題。`,offline:`目前沒有網路連線，你的留言仍保留著。`,post:`發佈`,row:`並排欄位`,rowNote:`FormRow 會將較短的表單欄位並排顯示，空間不足時改為上下堆疊。`,day:`日期`,time:`時間`,people:`參加人數`,peopleUnit:`人`,book:`預約`,reset:`重設`,resetNote:`帶有 type="reset" 的按鈕會將所有表單欄位恢復為初始值並清除錯誤。`,language:`語言`,summary:`每週摘要信件`,keep:`檔案保留天數`,days:`天`,resetIt:`重設`,save:`儲存`,schema:`Schema 驗證`,schemaNote:`將任何驗證套件的錯誤清單傳給 errorsOf 並回傳結果即可。`,from:`開始日期`,to:`結束日期`,order:`請選擇晚於開始日期的日期`,visit:`訪客登記`,visitor:`訪客姓名`,visitorValue:`林冠宇`,host:`接待人員`,hostNeeded:`請選擇接待人員`,hostHint:`選擇同事`,hostA:`張雅婷`,hostB:`許家豪`,hostC:`黃詩涵`,place:`會面地點`,placeA:`櫃檯`,placeB:`會議室`,placeC:`一樓大廳`,optional:`選填`,note:`櫃檯備註`,noteHint:`開車前來`,register:`登記`,advice:`使用建議`,adviceDo1:`保持送出按鈕可點擊，按下後再提示缺少哪些表單欄位。`,adviceDont1:`不要在全部填妥前停用按鈕，否則使用者無法得知缺少什麼。`,adviceDo2:`將錯誤原因顯示在對應的表單欄位下方。`,adviceDont2:`不要在遠離表單欄位的地方將錯誤集中成一行。`,adviceError:`姓名或電子郵件填寫有誤`},code:{basic:`import { Field, FieldLabel, FieldMessage } from "./ui/field";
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
        validate={(name) => (name === "" ? "請輸入姓名" : null)}
      >
        <FieldLabel>姓名</FieldLabel>
        <Input autoComplete="name" />
        <FieldMessage />
      </Field>
      <Field
        name="mail"
        validate={(mail) =>
          /^\\S+@\\S+\\.\\S+$/u.test(String(mail))
            ? null
            : "請輸入有效的電子郵件地址"
        }
      >
        <FieldLabel>電子郵件</FieldLabel>
        <Input inputMode="email" autoComplete="email" />
        <FieldMessage>我們會回覆至此信箱</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>送出</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"server-errors":`import { Field, FieldLabel, FieldMessage } from "./ui/field";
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
        return space === "業務部"
          ? { errors: { space: "此名稱已被使用" } }
          : undefined;
      }}
      style={{ width: 320 }}
    >
      <Field name="space">
        <FieldLabel>工作區名稱</FieldLabel>
        <Input defaultValue="業務部" />
        <FieldMessage>所有成員皆可看見</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>建立</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"sending-fails":`import { useState } from "react";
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
          : { failure: "目前沒有網路連線，你的留言仍保留著。" };
      }}
      style={{ width: 360 }}
    >
      <Field name="comment">
        <FieldLabel>留言</FieldLabel>
        <Textarea minRows={2} defaultValue="第 3 頁的時程安排我看沒問題。" />
      </Field>
      <FormActions>
        <FormSubmit>發佈</FormSubmit>
      </FormActions>
    </Form>
  );
}`,reset:`import { Button } from "./ui/button";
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
        <FieldLabel>語言</FieldLabel>
        <Select
          label="語言"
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
        <FieldLabel>檔案保留天數</FieldLabel>
        <NumberField
          label="檔案保留天數"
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
        每週摘要信件
      </FormControlLabel>
      <FormActions>
        <Button tone="ghost" type="reset">
          重設
        </Button>
        <FormSubmit>儲存</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"side-by-side":`import { DatePicker } from "./ui/date-picker";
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
          <FieldLabel>時間</FieldLabel>
          <TimePicker label="時間" defaultValue="14:00" />
        </Field>
        <Field name="people">
          <FieldLabel>參加人數</FieldLabel>
          <NumberField label="參加人數" defaultValue={6} min={1} unit="人" />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>預約</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"with-schema":`import { DatePicker } from "./ui/date-picker";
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
          absence("請選擇晚於開始日期的日期")["~standard"].validate(values);
        if (found.issues) return { errors: errorsOf(found.issues) };
        await answer(900);
        return undefined;
      }}
      style={{ width: 420 }}
    >
      <FormRow least={160}>
        <Field name="from">
          <FieldLabel>開始日期</FieldLabel>
          <DatePicker label="開始日期" defaultValue="2026-12-21" />
          <FieldMessage />
        </Field>
        <Field name="to">
          <FieldLabel>結束日期</FieldLabel>
          <DatePicker label="結束日期" defaultValue="2026-12-18" />
          <FieldMessage />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>送出</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"visitor-registration":`import { DatePicker } from "./ui/date-picker";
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
          validate={(name) => (name === "" ? "請輸入姓名" : null)}
        >
          <FieldLabel>訪客姓名</FieldLabel>
          <Input defaultValue="林冠宇" />
          <FieldMessage />
        </Field>
        <Field
          name="host"
          validate={(host) => (host ? null : "請選擇接待人員")}
        >
          <FieldLabel>接待人員</FieldLabel>
          <Select
            label="接待人員"
            placeholder="選擇同事"
            options={[
              { value: "a", label: "張雅婷" },
              { value: "b", label: "許家豪" },
              { value: "c", label: "黃詩涵" },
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
          <FieldLabel>時間</FieldLabel>
          <TimePicker label="時間" defaultValue="10:00" />
          <FieldMessage />
        </Field>
      </FormRow>
      <Field name="place">
        <FieldLabel>會面地點</FieldLabel>
        <SegmentedControl
          label="會面地點"
          defaultValue="reception"
          options={[
            { value: "reception", label: "櫃檯" },
            { value: "room", label: "會議室" },
            { value: "entrance", label: "一樓大廳" },
          ]}
        />
      </Field>
      <Field name="note">
        <FieldLabel note="選填">櫃檯備註</FieldLabel>
        <Textarea minRows={2} placeholder="開車前來" />
      </Field>
      <FormActions>
        <FormSubmit>登記</FormSubmit>
      </FormActions>
    </Form>
  );
}`}};export{e as default};