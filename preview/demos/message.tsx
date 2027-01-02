import { useEffect, useRef, useState } from "react";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { ChatThread, ChatThreadItem } from "../../registry/ui/chat-thread";
import { Composer } from "../../registry/ui/composer";
import {
  Conversation,
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
  MessageRating,
  MessageRetryButton,
  type Rating,
} from "../../registry/ui/message";
import { ProseCitations } from "../../registry/ui/prose";
import { AgentSteps } from "../../registry/ui/agent-steps";
import { SourceList } from "../../registry/ui/citation";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メッセージ", zh: "消息", en: "Message" },
  group: "conversation",
};

export const texts = defineTexts({
  ja: {
    withActions: "アクション付き",
    writing: "作成中",
    withFile: "添付ファイル付き",
    withSources: "ステップと出典",
    turns: "基本",
    turnsNote: "",
    file: "12月22日_企画会議_議事録.docx",
    ask: "この議事録から、来週までにやることを抜き出してもらえますか？",
    answer: "決まったことは5件あり、来週までに対応が必要なのは次の2件です。",
    point1: "見積もりの再提出",
    rest1:
      "は佐藤さんの担当です。保守の費用を分けて、12月29日までに先方へ送ります。",
    point2: "会場の仮予約",
    rest2: "は中村さんの担当です。定員80名の部屋を2日分押さえます。",
    close:
      "会場は年末の休業前に電話で確認しておくと安心です。残りの3件は1月の会議までで間に合います。",
    step1: "議事録を最後まで読みました",
    step2: "参加者の予定表で担当者を確認しました",
    step3: "会場の年末の営業日を調べました",
    minutesTitle: "12月22日 企画会議 議事録",
    minutesPlace: "添付されたファイル",
    minutesExcerpt:
      "見積もりは保守を別立てにして、29日までに佐藤が再提出する。",
    venueTitle: "会場利用の手引き",
    venuePlace: "総務部の共有フォルダ",
    venueExcerpt: "仮予約は電話で受け付けます。年末は28日が最終営業日です。",
    scene: "続けて質問する",
    sceneNote:
      "streaming 中もアクションボタンの高さが確保されるため、完了時に下の要素がずれません。",
    question: "出張の経費精算は、いつまでに申請すればいいですか？",
    reply:
      "帰着日を含めて10日以内に申請してください。領収書は写真でも構いませんが、日付と金額がはっきり読めるか確認してください。月末に近い出張は締め日が先に来るため、早めに提出すると翌月の給与振込に間に合います。",
    nextQuestion: "領収書をなくしてしまった場合は、どうすればよいですか？",
    nextReply:
      "まずは店舗に再発行を依頼してください。難しい場合は、支払日、金額、利用先、紛失の理由を記入した申請書に上長の承認をもらい、経理部へ提出すれば精算できます。カード払いの場合は利用明細も添えると確認がスムーズです。",
    citing: "出典付きの回答",
    citingNote:
      "本文の [1] は、番号が最後まで届いてから出典に変わります。「回答をやり直す」で生成中の様子を見られます。",
    cited:
      "見積もりの再提出は12月29日までで、保守の費用は別立てにします。[1] 会場の仮予約は電話でのみ受け付けています。[2]\n\n会場の年内の営業は28日までなので、先に電話しておくと、どちらも休み前に片づきます。[1][2]",
  },
  zh: {
    withActions: "消息操作",
    writing: "生成中",
    withFile: "带附件",
    withSources: "步骤与引用来源",
    turns: "提问与回答",
    turnsNote: "用户提问显示在右侧气泡中，Agent 回答占满整行。",
    file: "12月22日_策划会_会议纪要.docx",
    ask: "帮我看看这份纪要，整理一下下周前要办完的事。",
    answer: "会上一共定了五件事，下周之前要完成的是这两件：",
    point1: "重新提交报价",
    rest1: "，由王建国负责。维护费用要单独列出，12 月 29 日前发给客户。",
    point2: "预订会场",
    rest2: "，由李思敏负责。需要能容纳 80 人的房间，一共两天。",
    close:
      "会场年底会提前暂停营业，最好先打电话确认。另外三件事在 1 月开会前完成就行。",
    step1: "读完了整份会议纪要",
    step2: "对照日程确认了负责人",
    step3: "查了会场年底的营业时间",
    minutesTitle: "12 月 22 日策划会会议纪要",
    minutesPlace: "你添加的文件",
    minutesExcerpt: "报价中维护费用单列，由王建国在 29 日前重新提交。",
    venueTitle: "会场使用说明",
    venuePlace: "行政部共享文件夹",
    venueExcerpt: "预订请致电前台，年底营业至 28 日。",
    scene: "继续对话",
    sceneNote: "生成期间提前留出底部操作栏的高度，回复完成后下方内容不会跳动。",
    question: "出差的费用最晚什么时候报销？",
    reply:
      "出差回来后 10 天内提交就行。发票可以拍照上传，注意日期和金额要拍清楚。如果赶上月底出差，财务月结截账比较早，早点提就能随下月工资一起打款。",
    nextQuestion: "发票丢了怎么办？",
    nextReply:
      "先联系商家，看能不能补开。补不了的话，写一份说明，注明付款日期、金额、商家名称和原因，请上级签字后交给财务部，也可以报销。如果是刷卡付的，附上消费记录会处理得更快。",
    citing: "带来源的回答",
    citingNote:
      "正文中的 [1] 会在编号完整后变成来源标记。点击“重新生成”可查看生成过程。",
    cited:
      "报价要在 12 月 29 日前重新提交，维护费用单独列出。[1] 会场只接受电话预订。[2]\n\n会场年底营业到 28 日，最好先打电话，这样两件事都能在放假前办完。[1][2]",
  },
  en: {
    withActions: "Response actions",
    writing: "Streaming",
    withFile: "With attachment",
    withSources: "Steps and citations",
    turns: "User and agent",
    turnsNote: "",
    file: "Planning meeting Dec 22 minutes.docx",
    ask: "Review these meeting notes and pull out what’s due by next week.",
    answer: "Five items came up in the meeting, and two are due by next week:",
    point1: "Send the revised quote.",
    rest1:
      " Emma owns this. Break maintenance out as a separate line item and send it to the client by Dec 29.",
    point2: "Hold the venue.",
    rest2:
      " James owns this. Put a hold on a room for 80 people for both days.",
    close:
      "Call the venue first since they close early for the holidays. The other three items can wait until January’s meeting.",
    step1: "Read the full meeting notes",
    step2: "Checked the calendar for task owners",
    step3: "Checked the venue’s December holiday hours",
    minutesTitle: "Planning meeting, Dec 22",
    minutesPlace: "Attached file",
    minutesExcerpt:
      "Emma to resubmit the quote by Dec 29, with maintenance broken out as a separate line item.",
    venueTitle: "Venue booking guide",
    venuePlace: "Shared team drive",
    venueExcerpt:
      "Call to place a hold on a room. Our last business day before the holidays is Dec 28.",
    scene: "Streaming thread",
    sceneNote:
      "Pass streaming while the reply is generating so the action row below doesn’t shift content when it finishes.",
    question: "When are travel expense reports due?",
    reply:
      "Submit them within ten days of returning. Photos of receipts are fine as long as the date and amount are legible. If you travel near month-end, submit before the monthly cutoff to get reimbursed on your next paycheck.",
    nextQuestion: "What if I lost a receipt?",
    nextReply:
      "Ask the vendor for a duplicate first. If they can’t provide one, write a brief note with the date, amount, vendor name, and reason, get your manager’s signature, and submit it to accounting. Include your card statement if you paid by card to speed up approval.",
    citing: "Sources in a reply",
    citingNote:
      "Each [1] in the text becomes a citation once the whole number has arrived. Select “Try again” to watch it stream.",
    cited:
      "The revised quote is due December 29, with maintenance as a separate line item.[1] The venue only takes holds by phone.[2]\n\nThe venue closes for the holidays after December 28, so call there first and both will be done before the break.[1][2]",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Conversation style={{ width: "100%", maxWidth: 640 }}>
      <Message from="user">
        <MessageContent>{t.question}</MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>{t.reply}</MessageContent>
      </Message>
    </Conversation>
  );
}

function WithActions() {
  const t = useTexts(texts);
  const [rating, setRating] = useState<Rating>();
  return (
    <Message from="agent" style={{ width: "100%", maxWidth: 640 }}>
      <MessageContent>{t.reply}</MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <MessageRetryButton onClick={() => setRating(undefined)} />
        <MessageRating value={rating} onValueChange={setRating} />
      </MessageActions>
    </Message>
  );
}

function Writing() {
  return (
    <Message from="agent" streaming style={{ width: "100%", maxWidth: 640 }}>
      <MessageContent />
    </Message>
  );
}

function WithFile() {
  const t = useTexts(texts);
  return (
    <Message from="user" style={{ width: "100%", maxWidth: 640 }}>
      <AttachmentList>
        <Attachment name={t.file} bytes={96_000} />
      </AttachmentList>
      <MessageContent>{t.ask}</MessageContent>
    </Message>
  );
}

function WithSources() {
  const t = useTexts(texts);
  const minutes = {
    title: t.minutesTitle,
    place: t.minutesPlace,
    excerpt: t.minutesExcerpt,
  };
  const venue = {
    title: t.venueTitle,
    place: t.venuePlace,
    excerpt: t.venueExcerpt,
    href: "#message",
  };
  return (
    <Message from="agent" style={{ width: "100%", maxWidth: 640 }}>
      <AgentSteps
        steps={[
          { id: "read", text: t.step1, state: "done" },
          { id: "calendar", text: t.step2, state: "done" },
          { id: "venue", text: t.step3, state: "done" },
        ]}
        durationMs={12_400}
      />
      <MessageContent>
        <ProseCitations sources={[minutes, venue]}>
          <p>{t.answer}[1]</p>
          <ul>
            <li>
              <strong>{t.point1}</strong>
              {t.rest1}
            </li>
            <li>
              <strong>{t.point2}</strong>
              {t.rest2}
            </li>
          </ul>
          <p>{t.close}[2]</p>
        </ProseCitations>
      </MessageContent>
      <SourceList sources={[minutes, venue]} />
    </Message>
  );
}

// Stands in for the answer of a server, a few letters at a time.
function useReply() {
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const timer = useRef<number>(undefined);
  const stop = () => {
    window.clearInterval(timer.current);
    setWriting(false);
  };
  useEffect(() => () => window.clearInterval(timer.current), []);
  const start = (whole: number) => {
    window.clearInterval(timer.current);
    setShown(0);
    setWriting(true);
    const from = Date.now() + 1200;
    timer.current = window.setInterval(() => {
      const next = Math.max(0, Math.floor((Date.now() - from) / 90) * 3);
      setShown(next);
      if (next >= whole) stop();
    }, 90);
  };
  return { shown, writing, start, stop };
}

function SourcesInReply() {
  const t = useTexts(texts);
  const reply = useReply();
  const text = reply.writing ? t.cited.slice(0, reply.shown) : t.cited;
  const sources = [
    { title: t.minutesTitle, place: t.minutesPlace, excerpt: t.minutesExcerpt },
    { title: t.venueTitle, place: t.venuePlace, excerpt: t.venueExcerpt },
  ];
  return (
    <Message
      from="agent"
      streaming={reply.writing}
      style={{ width: "100%", maxWidth: 640 }}
    >
      <MessageContent>
        {text !== "" && (
          <ProseCitations sources={sources}>
            {text.split("\n\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </ProseCitations>
        )}
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <MessageRetryButton onClick={() => reply.start(t.cited.length)} />
      </MessageActions>
    </Message>
  );
}

function CarryingOn() {
  const t = useTexts(texts);
  const [asked, setAsked] = useState<string>();
  const [text, setText] = useState(t.nextQuestion);
  const reply = useReply();
  const answer = t.nextReply;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: 640,
        height: 440,
      }}
    >
      <ChatThread
        streaming={reply.writing}
        footer={
          <Composer
            value={text}
            onValueChange={setText}
            working={reply.writing}
            onStop={reply.stop}
            onSend={(value) => {
              setAsked(value);
              setText("");
              reply.start(answer.length);
            }}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>{t.question}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply">
          <Message from="agent">
            <MessageContent>{t.reply}</MessageContent>
          </Message>
        </ChatThreadItem>
        {asked !== undefined && (
          <>
            <ChatThreadItem message="next-question" startsTurn>
              <Message from="user">
                <MessageContent>{asked}</MessageContent>
              </Message>
            </ChatThreadItem>
            <ChatThreadItem message="next-reply">
              <Message from="agent" streaming={reply.writing}>
                <MessageContent>{answer.slice(0, reply.shown)}</MessageContent>
                <MessageActions>
                  <MessageCopyButton />
                  <MessageRetryButton
                    onClick={() => reply.start(answer.length)}
                  />
                </MessageActions>
              </Message>
            </ChatThreadItem>
          </>
        )}
      </ChatThread>
    </div>
  );
}

export default function MessageDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.turns} note={t.turnsNote} of={Basic} />
      <Example title={t.withActions} of={WithActions} />
      <Example title={t.writing} of={Writing} />
      <Example title={t.withFile} of={WithFile} />
      <Example title={t.withSources} of={WithSources} />
      <Example title={t.citing} note={t.citingNote} of={SourcesInReply} />
      <Example title={t.scene} note={t.sceneNote} of={CarryingOn} />
    </Examples>
  );
}
