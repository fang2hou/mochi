import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { DatePicker } from "../../registry/ui/date-picker";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import {
  errorsOf,
  Form,
  FormActions,
  FormRow,
  FormSubmit,
  type FormValues,
} from "../../registry/ui/form";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { Input } from "../../registry/ui/input";
import { Notice } from "../../registry/ui/notice";
import { NumberField } from "../../registry/ui/number-field";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SimpleSelect } from "../../registry/ui/simple-select";
import { Switch } from "../../registry/ui/switch";
import { Textarea } from "../../registry/ui/textarea";
import { TimePicker } from "../../registry/ui/time-picker";
import {
  Advice,
  DemoDo,
  DemoDont,
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "フォーム", zh: "表单", en: "Form" },
  group: "fields",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote:
      "すべての入力欄が正しいとき、すべての値とともにonFormSubmitが呼ばれます。",
    name: "お名前",
    nameNeeded: "お名前を入力してください",
    mail: "メールアドレス",
    mailWrong: "有効なメールアドレスを入力してください",
    mailHelp: "このアドレスに返信します",
    send: "送信",
    server: "サーバーからのエラー",
    serverNote:
      "入力欄の名前をキーにerrorsを返すとそれぞれの入力欄の下に表示され、最初の1つにフォーカスが移ります。",
    space: "ワークスペース名",
    spaceValue: "営業部",
    spaceHelp: "すべてのメンバーに表示されます",
    taken: "この名前はすでに使われています",
    create: "作成",
    failure: "送信に失敗したとき",
    failureNote:
      "failureを返すかPromiseが失敗すると、ボタンの下に理由が表示され、入力した内容はそのまま残ります。",
    comment: "コメント",
    commentValue: "3ページ目のスケジュールはこれで問題なさそうです。",
    offline: "通信できません。入力した内容は残っています。",
    post: "投稿",
    row: "横並び",
    rowNote: "FormRowは短い入力欄を横に並べ、幅が足りないときは縦に積みます。",
    day: "日付",
    time: "時刻",
    people: "人数",
    peopleUnit: "名",
    book: "予約する",
    reset: "リセット",
    resetNote:
      'type="reset"のボタンはすべての入力欄を初期値に戻し、エラーを消去します。',
    language: "言語",
    summary: "週次サマリーを受け取る",
    keep: "ファイルの保持期間",
    days: "日",
    resetIt: "リセット",
    save: "保存",
    schema: "スキーマ検証",
    schemaNote:
      "任意のスキーマライブラリの検証結果をerrorsOfに渡して、その結果を返します。",
    from: "開始日",
    to: "終了日",
    order: "開始日より後の日付を選んでください",
    visit: "来訪者の受付登録",
    visitor: "来訪者氏名",
    visitorValue: "高橋 健太",
    host: "面会相手",
    hostNeeded: "面会相手を選んでください",
    hostHint: "社員を選択",
    hostA: "山本 彩",
    hostB: "中村 恒一",
    hostC: "小林 真奈",
    place: "待ち合わせ場所",
    placeA: "受付",
    placeB: "会議室",
    placeC: "正面玄関",
    optional: "任意",
    note: "受付へのメモ",
    noteHint: "車で来社予定",
    register: "登録する",
    advice: "使い方のポイント",
    adviceDo1:
      "送信ボタンは押せる状態にしておき、押されたときに不足している入力欄を伝えます。",
    adviceDont1:
      "すべて埋まるまでボタンを無効にすると、何が足りないのか分かりません。",
    adviceDo2: "エラーの理由は該当する入力欄のすぐ下に表示します。",
    adviceDont2: "入力欄から離れた1か所にエラーをまとめて表示しません。",
    adviceError: "お名前またはメールアドレスに誤りがあります",
  },
  zh: {
    basic: "基本用法",
    basicNote: "所有表单项通过校验后，会带着全部值调用 onFormSubmit。",
    name: "姓名",
    nameNeeded: "请输入姓名",
    mail: "邮箱",
    mailWrong: "请输入有效的邮箱地址",
    mailHelp: "我们会回复至此邮箱",
    send: "提交",
    server: "服务端错误",
    serverNote:
      "按表单项名称返回 errors，错误会显示在对应表单项下方，并将焦点移到第一个出错处。",
    space: "工作区名称",
    spaceValue: "市场部",
    spaceHelp: "对所有成员可见",
    taken: "该名称已被占用",
    create: "创建",
    failure: "提交失败时",
    failureNote:
      "返回 failure 或让 Promise 拒绝时，原因会显示在按钮下方，已输入的内容会保留。",
    comment: "评论",
    commentValue: "第 3 页的排期我看没问题。",
    offline: "网络未连接，你填写的评论仍在。",
    post: "发布",
    row: "并排布局",
    rowNote: "FormRow 会将较短的表单项并排放置，空间不足时自动上下堆叠。",
    day: "日期",
    time: "时间",
    people: "参加人数",
    peopleUnit: "人",
    book: "预订",
    reset: "重置",
    resetNote: '带有 type="reset" 的按钮会将所有表单项恢复为初始值并清除错误。',
    language: "语言",
    summary: "每周摘要邮件",
    keep: "文件保留时长",
    days: "天",
    resetIt: "重置",
    save: "保存",
    schema: "Schema 校验",
    schemaNote: "将任意校验库的问题列表传给 errorsOf 并返回结果即可。",
    from: "开始日期",
    to: "结束日期",
    order: "请选择晚于开始日期的日期",
    visit: "访客登记",
    visitor: "访客姓名",
    visitorValue: "周明远",
    host: "接待人",
    hostNeeded: "请选择接待人",
    hostHint: "选择同事",
    hostA: "陈思远",
    hostB: "王欣怡",
    hostC: "赵宇航",
    place: "会面地点",
    placeA: "前台",
    placeB: "会议室",
    placeC: "正门大厅",
    optional: "选填",
    note: "前台备注",
    noteHint: "自驾来访",
    register: "登记",
    advice: "使用建议",
    adviceDo1: "保持提交按钮可用，在点击后提示缺少哪些表单项。",
    adviceDont1: "不要在填完所有内容前禁用按钮，否则用户无从得知缺了什么。",
    adviceDo2: "将错误原因放在对应的表单项下方。",
    adviceDont2: "不要在远离表单项的地方把错误汇总成一行。",
    adviceError: "姓名或邮箱填写有误",
  },
  en: {
    basic: "Basic",
    basicNote:
      "onFormSubmit is called with all values once every field is right.",
    name: "Name",
    nameNeeded: "Enter your name",
    mail: "Email",
    mailWrong: "Enter a valid email address",
    mailHelp: "We’ll reply to this address",
    send: "Send",
    server: "Errors from the server",
    serverNote:
      "Return errors by field name; they appear under their fields, and the first one gets the focus.",
    space: "Workspace name",
    spaceValue: "Sales",
    spaceHelp: "Visible to all members",
    taken: "That name is already taken",
    create: "Create",
    failure: "When sending fails",
    failureNote:
      "Return a failure, or let the promise reject, and the reason appears below the button; what was typed stays.",
    comment: "Comment",
    commentValue: "The schedule on page 3 looks good to me.",
    offline: "No connection. Your comment is still here.",
    post: "Post",
    row: "Side by side",
    rowNote:
      "FormRow puts short fields side by side and stacks them where there’s no room.",
    day: "Date",
    time: "Time",
    people: "Attendees",
    peopleUnit: "people",
    book: "Book",
    reset: "Reset",
    resetNote:
      'A button with type="reset" puts every field back to its first value and clears the errors.',
    language: "Language",
    summary: "Weekly summary",
    keep: "Keep files for",
    days: "days",
    resetIt: "Reset",
    save: "Save",
    schema: "With a schema",
    schemaNote:
      "Pass the issues of any schema library to errorsOf and return the result.",
    from: "Start date",
    to: "End date",
    order: "Choose a date after the start date",
    visit: "Visitor registration",
    visitor: "Visitor name",
    visitorValue: "Hannah Brooks",
    host: "Host",
    hostNeeded: "Choose a host",
    hostHint: "Select a colleague",
    hostA: "Maya Patel",
    hostB: "Daniel Kim",
    hostC: "Sarah Jenkins",
    place: "Meeting point",
    placeA: "Reception",
    placeB: "Meeting room",
    placeC: "Main entrance",
    optional: "Optional",
    note: "Note for reception",
    noteHint: "Arrives by car",
    register: "Register",
    advice: "Guidelines",
    adviceDo1:
      "Keep the button active and say what’s missing once it’s pressed.",
    adviceDont1:
      "Don’t disable the button until everything is filled in; no one learns what’s missing.",
    adviceDo2: "Put the reason under the field it’s about.",
    adviceDont2: "Don’t gather the errors in one line far from the fields.",
    adviceError: "The name or the email is wrong",
  },
});

// Stands in for your server.
const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

function Basic() {
  const t = useTexts(texts);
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
        validate={(name) => (name === "" ? t.nameNeeded : null)}
      >
        <FieldLabel>{t.name}</FieldLabel>
        <Input autoComplete="name" />
        <FieldMessage />
      </Field>
      <Field
        name="mail"
        validate={(mail) =>
          /^\S+@\S+\.\S+$/u.test(String(mail)) ? null : t.mailWrong
        }
      >
        <FieldLabel>{t.mail}</FieldLabel>
        <Input inputMode="email" autoComplete="email" />
        <FieldMessage>{t.mailHelp}</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>{t.send}</FormSubmit>
      </FormActions>
    </Form>
  );
}

function ServerErrors() {
  const t = useTexts(texts);
  return (
    <Form
      onFormSubmit={async ({ space }) => {
        await answer(900);
        return space === t.spaceValue
          ? { errors: { space: t.taken } }
          : undefined;
      }}
      style={{ width: 320 }}
    >
      <Field name="space">
        <FieldLabel>{t.space}</FieldLabel>
        <Input defaultValue={t.spaceValue} />
        <FieldMessage>{t.spaceHelp}</FieldMessage>
      </Field>
      <FormActions>
        <FormSubmit>{t.create}</FormSubmit>
      </FormActions>
    </Form>
  );
}

function SendingFails() {
  const t = useTexts(texts);
  const [isOnline, setOnline] = useState(false);
  return (
    <Form
      onFormSubmit={async () => {
        await answer(900);
        setOnline(true);
        return isOnline ? undefined : { failure: t.offline };
      }}
      style={{ width: 360 }}
    >
      <Field name="comment">
        <FieldLabel>{t.comment}</FieldLabel>
        <Textarea minRows={2} defaultValue={t.commentValue} />
      </Field>
      <FormActions>
        <FormSubmit>{t.post}</FormSubmit>
      </FormActions>
    </Form>
  );
}

function SideBySide() {
  const t = useTexts(texts);
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 540 }}>
      <FormRow least={160}>
        <Field name="day">
          <FieldLabel>{t.day}</FieldLabel>
          <DatePicker label={t.day} defaultValue="2026-12-17" />
        </Field>
        <Field name="time">
          <FieldLabel>{t.time}</FieldLabel>
          <TimePicker label={t.time} defaultValue="14:00" />
        </Field>
        <Field name="people">
          <FieldLabel>{t.people}</FieldLabel>
          <NumberField
            label={t.people}
            defaultValue={6}
            min={1}
            unit={t.peopleUnit}
          />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>{t.book}</FormSubmit>
      </FormActions>
    </Form>
  );
}

function Reset() {
  const t = useTexts(texts);
  return (
    <Form onFormSubmit={() => answer(900)} style={{ width: 320 }}>
      <Field name="language">
        <FieldLabel>{t.language}</FieldLabel>
        <SimpleSelect
          label={t.language}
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
        <FieldLabel>{t.keep}</FieldLabel>
        <NumberField
          label={t.keep}
          defaultValue={30}
          min={1}
          max={365}
          unit={t.days}
        />
      </Field>
      <FormControlLabel
        controlAtEnd
        control={<Switch name="summary" defaultChecked />}
      >
        {t.summary}
      </FormControlLabel>
      <FormActions>
        <Button tone="ghost" type="reset">
          {t.resetIt}
        </Button>
        <FormSubmit>{t.save}</FormSubmit>
      </FormActions>
    </Form>
  );
}

// Stands in for a schema of Zod, Valibot or ArkType, which are asked in the same way.
const absence = (order: string) => ({
  "~standard": {
    validate: (values: FormValues) =>
      values["to"] > values["from"]
        ? { value: values }
        : { issues: [{ message: order, path: ["to"] }] },
  },
});

function WithSchema() {
  const t = useTexts(texts);
  return (
    <Form
      onFormSubmit={async (values) => {
        const found = absence(t.order)["~standard"].validate(values);
        if (found.issues) return { errors: errorsOf(found.issues) };
        await answer(900);
        return undefined;
      }}
      style={{ width: 420 }}
    >
      <FormRow least={160}>
        <Field name="from">
          <FieldLabel>{t.from}</FieldLabel>
          <DatePicker label={t.from} defaultValue="2026-12-21" />
          <FieldMessage />
        </Field>
        <Field name="to">
          <FieldLabel>{t.to}</FieldLabel>
          <DatePicker label={t.to} defaultValue="2026-12-18" />
          <FieldMessage />
        </Field>
      </FormRow>
      <FormActions>
        <FormSubmit>{t.send}</FormSubmit>
      </FormActions>
    </Form>
  );
}

function VisitorRegistration() {
  const t = useTexts(texts);
  return (
    <Form onFormSubmit={() => answer(1200)} style={{ width: 480 }}>
      <FormRow>
        <Field
          name="visitor"
          validate={(name) => (name === "" ? t.nameNeeded : null)}
        >
          <FieldLabel>{t.visitor}</FieldLabel>
          <Input defaultValue={t.visitorValue} />
          <FieldMessage />
        </Field>
        <Field name="host" validate={(host) => (host ? null : t.hostNeeded)}>
          <FieldLabel>{t.host}</FieldLabel>
          <SimpleSelect
            label={t.host}
            placeholder={t.hostHint}
            options={[
              { value: "a", label: t.hostA },
              { value: "b", label: t.hostB },
              { value: "c", label: t.hostC },
            ]}
          />
          <FieldMessage />
        </Field>
        <Field name="day">
          <FieldLabel>{t.day}</FieldLabel>
          <DatePicker label={t.day} defaultValue="2026-12-17" />
          <FieldMessage />
        </Field>
        <Field name="time">
          <FieldLabel>{t.time}</FieldLabel>
          <TimePicker label={t.time} defaultValue="10:00" />
          <FieldMessage />
        </Field>
      </FormRow>
      <Field name="place">
        <FieldLabel>{t.place}</FieldLabel>
        <SegmentedControl
          label={t.place}
          defaultValue="reception"
          options={[
            { value: "reception", label: t.placeA },
            { value: "room", label: t.placeB },
            { value: "entrance", label: t.placeC },
          ]}
        />
      </Field>
      <Field name="note">
        <FieldLabel note={t.optional}>{t.note}</FieldLabel>
        <Textarea minRows={2} placeholder={t.noteHint} />
      </Field>
      <FormActions>
        <FormSubmit>{t.register}</FormSubmit>
      </FormActions>
    </Form>
  );
}

const short = { width: 220 } as const;

export default function FormDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.server} note={t.serverNote} of={ServerErrors} />
      <Example title={t.failure} note={t.failureNote} of={SendingFails} />
      <Example title={t.reset} note={t.resetNote} of={Reset} />
      <Example title={t.row} note={t.rowNote} of={SideBySide} />
      <Example title={t.schema} note={t.schemaNote} of={WithSchema} />
      <Example title={t.visit} of={VisitorRegistration} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo1}>
          <Form style={short}>
            <Field invalid>
              <FieldLabel>{t.name}</FieldLabel>
              <Input />
              <FieldMessage error={t.nameNeeded} />
            </Field>
            <FormActions>
              <Button tone="primary">{t.send}</Button>
            </FormActions>
          </Form>
        </DemoDo>
        <DemoDont note={t.adviceDont1}>
          <Form style={short}>
            <Field>
              <FieldLabel>{t.name}</FieldLabel>
              <Input />
              <FieldMessage />
            </Field>
            <FormActions>
              <Button tone="primary" disabled>
                {t.send}
              </Button>
            </FormActions>
          </Form>
        </DemoDont>
        <DemoDo note={t.adviceDo2}>
          <Form style={short}>
            <Field>
              <FieldLabel>{t.name}</FieldLabel>
              <Input defaultValue={t.visitorValue} />
              <FieldMessage />
            </Field>
            <Field invalid>
              <FieldLabel>{t.mail}</FieldLabel>
              <Input defaultValue="hello@example" />
              <FieldMessage error={t.mailWrong} />
            </Field>
          </Form>
        </DemoDo>
        <DemoDont note={t.adviceDont2}>
          <Form style={short}>
            <Notice tone="danger" title={t.adviceError} />
            <Field>
              <FieldLabel>{t.name}</FieldLabel>
              <Input defaultValue={t.visitorValue} />
            </Field>
            <Field>
              <FieldLabel>{t.mail}</FieldLabel>
              <Input defaultValue="hello@example" />
            </Field>
          </Form>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
