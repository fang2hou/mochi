import { Luggage, Check, ListChecks, Reply, Wallet } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Marker } from "../../registry/ui/marker";
import {
  Conversation,
  Message,
  MessageContent,
} from "../../registry/ui/message";
import { Suggestion, SuggestionList } from "../../registry/ui/suggestion";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "プロンプト候補", zh: "提问建议", en: "Suggestion" },
  group: "agents",
  order: 18,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    prompt: "長いプロンプト",
    short: "経費の締め日",
    promptNote: "prompt を指定すると、ラベルとは別の文を送信します。",
    grid: "会話の開始時",
    gridNote: "同じ幅で並び、押すとそのまま送信されます。",
    minutes: "今週の会議で決まったことをまとめてください",
    trip: "来週の出張の費用を見積もってください",
    mails: "返事がまだのお客さまを教えてください",
    expenses: "経費の締め日はいつですか？",
    sent: "送信しました",
    back: "候補に戻る",
    follow: "回答後の候補",
    followNote: "押すと候補は消え、メッセージとして会話に残ります。",
    answer:
      "経費の締め日は毎月25日です。今月は金曜日にあたるので、当日の17時までに申請してください。",
    late: "締め日を過ぎたらどうなりますか？",
    who: "誰が承認しますか？",
    remind: "前の日に知らせてください",
    disabled: "作業中",
  },
  zh: {
    basic: "基本用法",
    prompt: "自定义发送内容",
    short: "报销截止日",
    promptNote: "按钮显示简短文本，点击发送 prompt 中的完整内容。",
    grid: "对话开始时",
    gridNote: "等宽网格排列，点击直接发送。",
    minutes: "请整理本周会议的决定事项",
    trip: "请估算下周出差的费用",
    mails: "哪些客户的邮件还没有回复？",
    expenses: "报销的截止日是哪天？",
    sent: "已发送",
    back: "返回建议",
    follow: "追问建议",
    followNote: "发送后提问建议隐藏，问题进入对话流。",
    answer:
      "报销的截止日是每月 25 日。这个月正好是星期五，请在当天下午五点之前提交。",
    late: "过了截止日怎么办？",
    who: "由谁审批？",
    remind: "请提前一天提醒我",
    disabled: "处理中",
  },
  en: {
    basic: "Basic",
    prompt: "Custom prompt",
    short: "Expense deadline",
    promptNote: "Shows a short label while sending the full text in prompt.",
    grid: "Conversation starters",
    gridNote: "Arranges equal-width suggestions in a grid that send on press.",
    minutes: "Summarize this week’s meeting decisions",
    trip: "Estimate the cost of next week’s trip",
    mails: "Which customers are still waiting for a reply?",
    expenses: "When is the deadline for expenses?",
    sent: "Sent",
    back: "Back to suggestions",
    follow: "Follow-up suggestions",
    followNote:
      "Selecting a suggestion dismisses the list and sends it as a user message.",
    answer:
      "Expenses are due on the 25th of each month. That falls on a Friday this month, so please submit yours by 5:00 PM.",
    late: "What if I miss the deadline?",
    who: "Who approves them?",
    remind: "Remind me the day before",
    disabled: "Working state",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>{t.late}</Suggestion>
        <Suggestion>{t.who}</Suggestion>
        <Suggestion>{t.remind}</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}

function LongerPrompt() {
  const t = useTexts(texts);
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion prompt={t.expenses}>{t.short}</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <SuggestionList disabled>
      <Suggestion>{t.late}</Suggestion>
      <Suggestion>{t.who}</Suggestion>
    </SuggestionList>
  );
}

function ToStart() {
  const t = useTexts(texts);
  const [first, setFirst] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      {first === undefined ? (
        <SuggestionList layout="grid" onSend={setFirst}>
          <Suggestion icon={ListChecks}>{t.minutes}</Suggestion>
          <Suggestion icon={Luggage}>{t.trip}</Suggestion>
          <Suggestion icon={Reply}>{t.mails}</Suggestion>
          <Suggestion icon={Wallet}>{t.expenses}</Suggestion>
        </SuggestionList>
      ) : (
        <Conversation>
          <Message from="user">
            <MessageContent>{first}</MessageContent>
          </Message>
          <Marker
            icon={Check}
            action={
              <Button
                tone="quiet"
                size="tiny"
                onClick={() => setFirst(undefined)}
              >
                {t.back}
              </Button>
            }
          >
            {t.sent}
          </Marker>
        </Conversation>
      )}
    </div>
  );
}

function FollowUp() {
  const t = useTexts(texts);
  const [asked, setAsked] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <Conversation>
        <Message from="user">
          <MessageContent>{t.expenses}</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>{t.answer}</MessageContent>
        </Message>
        {asked !== undefined && (
          <Message from="user">
            <MessageContent>{asked}</MessageContent>
          </Message>
        )}
      </Conversation>
      {asked === undefined && (
        <SuggestionList onSend={setAsked}>
          <Suggestion>{t.late}</Suggestion>
          <Suggestion>{t.who}</Suggestion>
          <Suggestion>{t.remind}</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}

export default function SuggestionDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.prompt} note={t.promptNote} of={LongerPrompt} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.grid} note={t.gridNote} of={ToStart} />
      <Example title={t.follow} note={t.followNote} of={FollowUp} />
    </Examples>
  );
}
