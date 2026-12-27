import { useState } from "react";
import { Checkbox, CheckboxGroup } from "../../registry/ui/checkbox";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "チェックボックス", zh: "复选框", en: "Checkbox" },
  group: "inputs",
  order: 10,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    checked: "選択済み",
    mixed: "一部選択",
    withDescription: "説明文付き",
    disabledText: "無効な項目",
    statesNote: "",
    invalid: "エラー",
    disabled: "無効",
    choose: "選択する",
    all: "すべて選択",
    agree: "同意する",
    withText: "ラベル付き",
    withTextNote: "ラベルをクリックしても切り替わります。",
    before: "開始前に通知する",
    beforeNote: "開始の10分前に、メールとアプリの両方へ届きます",
    others: "参加者にも通知する",
    keep: "録音を保存する",
    scene: "すべて選択",
    sceneNote:
      "親のチェックボックスで全選択と全解除を切り替え、一部だけ選ばれているときは中間状態を表示します。",
    contents: "書き出す内容",
    points: "要点",
    page1: "1ページ",
    decisions: "決定事項とタスク",
    page2: "2ページ",
    transcript: "文字起こし",
    page24: "24ページ",
  },
  zh: {
    basic: "基本用法",
    checked: "已选中",
    mixed: "半选",
    withDescription: "带说明",
    disabledText: "禁用选项",
    statesNote: "",
    invalid: "校验未通过",
    disabled: "禁用",
    choose: "选择",
    all: "全选",
    agree: "同意",
    withText: "带文字",
    withTextNote: "点击文字也能勾选或取消。",
    before: "会议开始前提醒我",
    beforeNote: "会前 10 分钟发送邮件和应用内通知",
    others: "同时提醒参会人",
    keep: "保存录音",
    scene: "导出内容",
    sceneNote: "第一项可全选或全部取消；只勾选部分子项时显示为半选。",
    contents: "导出的内容",
    points: "要点",
    page1: "1 页",
    decisions: "定下来的事和待办",
    page2: "2 页",
    transcript: "逐字记录",
    page24: "24 页",
  },
  en: {
    basic: "Basic",
    checked: "Checked",
    mixed: "Indeterminate",
    withDescription: "With description",
    disabledText: "Disabled with label",
    statesNote: "",
    invalid: "Invalid",
    disabled: "Disabled",
    choose: "Select",
    all: "Select all",
    agree: "Agree",
    withText: "With label",
    withTextNote: "Click the label or the box to toggle.",
    before: "Remind me before the meeting",
    beforeNote: "10 minutes before, by email and in the app",
    others: "Remind everyone invited",
    keep: "Keep the recording",
    scene: "Select all",
    sceneNote:
      "The top checkbox toggles every item and shows an indeterminate state when only some are selected.",
    contents: "Select all",
    points: "Key points",
    page1: "1 page",
    decisions: "Decisions and follow-ups",
    page2: "2 pages",
    transcript: "Transcript",
    page24: "24 pages",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Checkbox label={t.choose} />;
}

function Checked() {
  const t = useTexts(texts);
  return <Checkbox label={t.choose} defaultChecked />;
}

function Indeterminate() {
  const t = useTexts(texts);
  return <Checkbox label={t.all} indeterminate />;
}

function Invalid() {
  const t = useTexts(texts);
  return <Checkbox label={t.agree} data-invalid="" />;
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Checkbox label={t.choose} disabled />
      <Checkbox label={t.choose} disabled defaultChecked />
      <Checkbox label={t.all} disabled indeterminate />
    </div>
  );
}

function WithText() {
  const t = useTexts(texts);
  return (
    <FormControlLabel control={<Checkbox defaultChecked />}>
      {t.before}
    </FormControlLabel>
  );
}

function WithDescription() {
  const t = useTexts(texts);
  return (
    <FormControlLabel control={<Checkbox />} description={t.beforeNote}>
      {t.others}
    </FormControlLabel>
  );
}

function DisabledWithText() {
  const t = useTexts(texts);
  return (
    <FormControlLabel control={<Checkbox disabled />}>
      {t.keep}
    </FormControlLabel>
  );
}

function ExportContents() {
  const t = useTexts(texts);
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <CheckboxGroup
      aria-label={t.contents}
      value={chosen}
      onValueChange={setChosen}
      allValues={["summary", "decisions", "transcript"]}
      style={{ width: 320 }}
    >
      <FormControlLabel control={<Checkbox parent />}>
        <strong>{t.all}</strong>
      </FormControlLabel>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)",
          paddingInlineStart: "var(--space-12)",
        }}
      >
        <FormControlLabel
          control={<Checkbox name="summary" value="summary" />}
          description={t.page1}
        >
          {t.points}
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="decisions" value="decisions" />}
          description={t.page2}
        >
          {t.decisions}
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="transcript" value="transcript" />}
          description={t.page24}
        >
          {t.transcript}
        </FormControlLabel>
      </div>
    </CheckboxGroup>
  );
}

export default function CheckboxDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.statesNote} of={Basic} />
      <Example title={t.checked} of={Checked} />
      <Example title={t.mixed} of={Indeterminate} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.withText} note={t.withTextNote} of={WithText} />
      <Example title={t.withDescription} of={WithDescription} />
      <Example title={t.disabledText} of={DisabledWithText} />
      <Example title={t.scene} note={t.sceneNote} of={ExportContents} />
    </Examples>
  );
}
