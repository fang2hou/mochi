import { useState } from "react";
import { Approval, type Decision } from "../../registry/ui/approval";
import { Button } from "../../registry/ui/button";
import { CodeCommand } from "../../registry/ui/code-block";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "実行承認", zh: "执行确认", en: "Approval" },
  group: "agents",
  order: 13,
};

type InlineMeta = readonly (readonly [string, string])[];

interface ApprovalTexts {
  readonly refused: string;
  readonly allowedAlways: string;
  readonly allowed: string;
  readonly scene: string;
  readonly sceneNote: string;
  readonly instead: string;
  readonly again: string;
  readonly mail: string;
  readonly mailFacts: InlineMeta;
  readonly always: string;
  readonly alwaysNote: string;
  readonly command: string;
  readonly consent: string;
  readonly consentNote: string;
  readonly record: string;
  readonly calendar: string;
  readonly calendarFacts: InlineMeta;
  readonly share: string;
  readonly shareFacts: InlineMeta;
  readonly folder: string;
  readonly said: string;
  readonly by: string;
}

const texts = defineTexts<ApprovalTexts>({
  ja: {
    allowed: "許可したあと",
    allowedAlways: "今後も許可したあと",
    refused: "許可しなかったあと",
    scene: "実行前の承認",
    sceneNote:
      "希望を書き添えたうえで、ボタンを1回押すだけで許可や拒否を選べます。",
    instead: "例：今月分だけにしてください",
    again: "もう一度たずねる",
    mail: "未払いの取引先3社に、支払いのお願いをメールで送ります。",
    mailFacts: [
      ["宛先", "経理ご担当者さま 3名"],
      ["件名", "11月分のお支払いについて"],
      ["送信日時", "今日 15:00"],
    ],
    always: "今後も許可する選択肢",
    alwaysNote:
      "allowAlways を指定すると、次回から確認を省く選択肢を出せます。",
    command: "売上の集計を最新にするため、このコマンドを実行します。",
    consent: "入力欄なしの確認",
    consentNote:
      "hideReply を指定すると、録音への同意など補足が不要な確認で入力欄を非表示にします。",
    record: "この会議を録音して、議事録の作成に使います。",
    calendar: "来週の定例会議を、火曜の10時から木曜の14時に移します。",
    calendarFacts: [["参加者", "佐藤さん、中村さんほか4名"]],
    share: "見積書のフォルダを、社外の方にも見えるようにします。",
    shareFacts: [["共有先", "リンクを知っている全員"]],
    folder: "議事録を「2026年度 企画会議」のフォルダに保存します。",
    said: "社外の方には、フォルダではなく見積書の PDF を1つずつ送ってください。",
    by: "佐藤さん",
  },
  zh: {
    allowed: "已允许",
    allowedAlways: "已始终允许",
    refused: "已拒绝",
    scene: "基本用法",
    sceneNote: "点击按钮直接确认或拒绝；若有修改意见，可先在上方输入。",
    instead: "例如：只更新这个月的",
    again: "重新询问",
    mail: "我准备给三家逾期未付款的客户发邮件，提醒他们付款。",
    mailFacts: [
      ["收件人", "三家公司的财务联系人"],
      ["主题", "关于 11 月货款的付款提醒"],
      ["发送时间", "今天 15:00"],
    ],
    always: "提供“始终允许”选项",
    alwaysNote: "传入 allowAlways 后，重复的操作可以选择不再询问。",
    command: "为了更新销售汇总，我需要运行下面这条命令。",
    consent: "仅是或否",
    consentNote:
      "传入 hideReply 隐藏补充输入框，适用于同意录音等只需回答是或否的确认。",
    record: "我准备给这次会议录音，用来整理会议纪要。",
    calendar: "我准备把下周的例会从周二 10 点改到周四 14 点。",
    calendarFacts: [["参会人", "王建国、李思敏等 6 人"]],
    share: "我准备把报价单文件夹开放给公司以外的人查看。",
    shareFacts: [["可以查看的人", "所有拿到链接的人"]],
    folder: "我准备把会议纪要存到“2026 年企划会”文件夹。",
    said: "不要开放整个文件夹，把需要的报价单单独发给对方就好。",
    by: "王建国",
  },
  en: {
    allowed: "Allowed",
    allowedAlways: "Always allowed",
    refused: "Denied",
    scene: "Basic approval",
    sceneNote:
      "Press once to approve or deny, or write instructions first to request changes.",
    instead: "e.g., only this month",
    again: "Ask again",
    mail: "I’d like to email three customers to remind them of an unpaid invoice.",
    mailFacts: [
      ["To", "Accounts teams at all three customers"],
      ["Subject", "Your November invoice"],
      ["Send at", "Today, 3:00 PM"],
    ],
    always: "Always allow option",
    alwaysNote:
      "Lets users always allow frequent actions without being asked again.",
    command: "I need to run this command to update the sales summary.",
    consent: "Yes or no only",
    consentNote:
      "Use hideReply to omit the text field for binary requests like recording consent.",
    record: "I’d like to record this meeting to write the minutes.",
    calendar:
      "I’d like to move next week’s team meeting from Tuesday at 10:00 AM to Thursday at 2:00 PM.",
    calendarFacts: [["Guests", "Emma Clark, James Reed, and four others"]],
    share:
      "I’d like to share the quotes folder with people outside the company.",
    shareFacts: [["Visibility", "Anyone with the link"]],
    folder: "I’d like to save the minutes in the “Planning 2026” folder.",
    said: "Please send each customer their own quote as a PDF instead.",
    by: "Emma Clark",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-6)",
        width: 560,
      }}
    >
      <Approval
        key={round}
        request={t.mail}
        facts={t.mailFacts}
        decision={decision}
        onDecide={setDecision}
      />
      <Button
        tone="quiet"
        size="compact"
        disabled={decision === undefined}
        onClick={() => {
          setDecision(undefined);
          setRound(round + 1);
        }}
      >
        {t.again}
      </Button>
    </div>
  );
}

function WithAlways() {
  const t = useTexts(texts);
  return (
    <Approval
      request={t.command}
      allowAlways
      insteadPlaceholder={t.instead}
      style={{ width: 560 }}
    >
      <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
    </Approval>
  );
}

function YesOrNo() {
  const t = useTexts(texts);
  return <Approval request={t.record} hideReply style={{ width: 560 }} />;
}

function Allowed() {
  const t = useTexts(texts);
  return (
    <Approval
      request={t.calendar}
      facts={t.calendarFacts}
      decision="allowed"
      decidedBy={[t.by, "14:32"]}
      style={{ width: 560 }}
    />
  );
}

function AllowedAlways() {
  const t = useTexts(texts);
  return (
    <Approval request={t.folder} decision="always" style={{ width: 560 }} />
  );
}

function Refused() {
  const t = useTexts(texts);
  return (
    <Approval
      request={t.share}
      facts={t.shareFacts}
      decision="refused"
      reply={t.said}
      decidedBy={[t.by, "14:35"]}
      style={{ width: 560 }}
    />
  );
}

export default function ApprovalDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.scene} note={t.sceneNote} of={Basic} />
      <Example title={t.always} note={t.alwaysNote} of={WithAlways} />
      <Example title={t.consent} note={t.consentNote} of={YesOrNo} />
      <Example title={t.allowed} of={Allowed} />
      <Example title={t.allowedAlways} of={AllowedAlways} />
      <Example title={t.refused} of={Refused} />
    </Examples>
  );
}
