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
  title: { ja: "プロンプト候補", zh: "推荐提问", en: "Suggestion" },
  group: "agents",
  order: 18,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    prompt: "長いプロンプト",
    short: "経費の締め日",
    promptNote: "prompt を指定すると、ラベルとは別の文を送信します。",
    grid: "会話の開始時",
    gridNote: "クリックするとそのまま送信されます。",
    minutes: "今週決まったことをまとめてもらえますか？",
    trip: "来週の出張費用を見積もってもらえますか？",
    mails: "未返信のお客さまを教えてもらえますか？",
    expenses: "経費の締め日はいつですか？",
    sent: "送信しました",
    back: "候補に戻る",
    follow: "回答後の候補",
    followNote:
      "クリックすると候補は消え、送信メッセージとして会話に追加されます。",
    answer:
      "経費の締め日は毎月25日です。今月は金曜日にあたるので、当日の17時までに申請してください。",
    late: "締め日を過ぎたらどうなりますか？",
    who: "誰が承認しますか？",
    remind: "前日にリマインドお願いします",
    disabled: "作業中",
  },
  zh: {
    basic: "基本用法",
    prompt: "自定义发送内容",
    short: "报销截止日",
    promptNote: "按钮上显示简短标题，点击后发送 prompt 里的完整指令。",
    grid: "对话开始时",
    gridNote: "多条提问按等宽卡片排成网格，点击直接发送。",
    minutes: "整理一下本周会上定下的事",
    trip: "帮我算算下周出差的费用",
    mails: "哪些客户的邮件还没有回复？",
    expenses: "报销的截止日是哪天？",
    sent: "已发送",
    back: "返回推荐",
    follow: "推荐追问",
    followNote: "点选后收起推荐追问，直接作为新消息发出。",
    answer:
      "每月 25 日截止报销。这个月 25 日正好是周五，记得在当天下午五点前提交。",
    late: "过了截止日怎么办？",
    who: "谁来审批？",
    remind: "提前一天提醒我",
    disabled: "处理中",
  },
  en: {
    basic: "Basic",
    prompt: "Custom prompt",
    short: "Expense deadline",
    promptNote:
      "Show a short label on the chip while sending the full prompt string when clicked.",
    grid: "Conversation starters",
    gridNote:
      "Arrange starter prompts in an equal-width grid at the start of a new chat.",
    minutes: "Summarize this week’s meeting decisions",
    trip: "Estimate the cost of next week’s trip",
    mails: "Which customers are still waiting for a reply?",
    expenses: "When are expense reports due?",
    sent: "Sent",
    back: "Back to suggestions",
    follow: "Follow-up suggestions",
    followNote:
      "Clicking a chip dismisses the list and sends it as the user’s next message.",
    answer:
      "Expense reports are due on the 25th of each month. Since that’s a Friday this month, get yours in by 5:00 PM.",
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
