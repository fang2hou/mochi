import { useState } from "react";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { Switch } from "../../registry/ui/switch";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "スイッチ", zh: "开关", en: "Switch" },
  group: "inputs",
  order: 12,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    sizeTitle: "サイズ",
    readOnly: "読み取り専用",
    withText: "ラベルと説明文",
    sizes: "サイズと状態",
    sizesNote: "",
    notices: "通知",
    disabled: "無効",
    scene: "会議の設定",
    transcript: "文字起こし",
    transcriptNote: "発言をリアルタイムでテキストにします",
    mail: "要約メール",
    mailNote: "会議の終了後に要点をメールで送ります",
    share: "外部との共有",
    shareNote: "管理者の許可が必要です",
  },
  zh: {
    basic: "基本用法",
    sizeTitle: "尺寸",
    readOnly: "只读",
    withText: "带说明",
    sizes: "尺寸与状态",
    sizesNote: "",
    notices: "通知",
    disabled: "禁用",
    scene: "会议设置",
    transcript: "实时转写",
    transcriptNote: "发言内容实时转为文字",
    mail: "摘要邮件",
    mailNote: "会议结束后自动把要点发到邮箱",
    share: "对外分享",
    shareNote: "需管理员开启后才能使用",
  },
  en: {
    basic: "Basic",
    sizeTitle: "Sizes",
    readOnly: "Read-only",
    withText: "With label",
    sizes: "Sizes and states",
    sizesNote: "",
    notices: "Notifications",
    disabled: "Disabled",
    scene: "Meeting settings",
    transcript: "Live transcript",
    transcriptNote: "Transcribes the conversation in real time",
    mail: "Email summary",
    mailNote: "Emails key takeaways once the meeting ends",
    share: "External sharing",
    shareNote: "Available once an admin allows it",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [on, setOn] = useState(true);
  return <Switch label={t.notices} checked={on} onCheckedChange={setOn} />;
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Switch label={t.notices} size="regular" defaultChecked />
      <Switch label={t.notices} size="small" defaultChecked />
    </Variants>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label={t.notices} disabled />
      <Switch label={t.notices} disabled defaultChecked />
    </div>
  );
}

function ReadOnly() {
  const t = useTexts(texts);
  return <Switch label={t.notices} readOnly defaultChecked />;
}

function WithText() {
  const t = useTexts(texts);
  return (
    <FormControlLabel control={<Switch />} description={t.mailNote}>
      {t.mail}
    </FormControlLabel>
  );
}

function MeetingSettings() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <FormControlLabel
        controlAtEnd
        control={<Switch defaultChecked />}
        description={t.transcriptNote}
      >
        {t.transcript}
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch />}
        description={t.mailNote}
      >
        {t.mail}
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch disabled />}
        description={t.shareNote}
      >
        {t.share}
      </FormControlLabel>
    </div>
  );
}

export default function SwitchDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.sizeTitle} note={t.sizesNote} of={Sizes} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.readOnly} of={ReadOnly} />
      <Example title={t.withText} of={WithText} />
      <Example title={t.scene} of={MeetingSettings} />
    </Examples>
  );
}
