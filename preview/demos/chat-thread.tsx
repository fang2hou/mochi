import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "../../registry/ui/chat-thread";
import { Composer } from "../../registry/ui/composer";
import { DateLabel } from "../../registry/ui/date-label";
import { Icon } from "../../registry/ui/icon";
import { Marker } from "../../registry/ui/marker";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "../../registry/ui/message";
import { ShimmerText } from "../../registry/ui/shimmer-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "チャットスレッド", zh: "对话流", en: "Chat thread" },
  group: "agents",
  order: 0,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    live: "質問から回答まで",
    liveNote:
      "送信した質問を上端に固定し、回答に合わせて自動スクロールします。上にスクロールすると追従を止めます。",
    thinking: "考えています",
    question: "新しい取引先を登録したいのですが、何が必要ですか？",
    answer:
      "取引先の正式名称、住所、振込先口座、担当者の連絡先が必要です。口座番号は通帳の控えか請求書で確認してください。",
    draft: "登録完了までの流れも教えてもらえますか？",
    reply: [
      "申請、経理の確認、承認の順に進み、早ければ3営業日で完了します。",
      "まず、申請書に取引先の情報を入力し、口座確認用の書類を添えて経理部へ提出します。会社名は登記どおりに記入してください。略称だと差し戻しになることがあります。",
      "次に、経理部で口座名義と重複登録がないかを確認します。通常は1〜2営業日かかりますが、月末の3日間は請求処理が重なるため、もう1日ほど余裕を見ておくと安心です。",
      "最後に部長が承認すると登録が完了し、申請者に通知が届きます。その日から発注書や請求書で取引先を選べるようになります。",
      "お急ぎの場合は、申請書の備考欄に希望日と理由を記入してください。また、初回の取引額が100万円を超える場合は、契約書の控えもあわせて提出すると確認が一度で済みます。",
    ],
    long: "長い会話",
    longNote:
      "上端までスクロールすると過去のやり取りを読み込み、表示位置もずれません。",
    first: "読み込んだ最初の質問へ",
    lastWeek: "先週の木曜日へ",
    ask: "昨日の受注は何件でしたか？",
    report: (orders: number, more: number) =>
      more >= 0
        ? `昨日の受注は${orders}件で、前の営業日より${more}件増えました。`
        : `昨日の受注は${orders}件で、前の営業日より${-more}件減りました。`,
    remarks: [
      "出荷は予定どおり進んでいます。",
      "在庫が足りない商品が1点あり、倉庫に入荷日を確認しています。",
      "数量の変更を希望されたお客さまが2名いらっしゃいます。午前中に担当者から連絡すれば、本日の出荷に間に合います。",
      "急ぎの注文はありませんでした。",
    ],
  },
  zh: {
    basic: "基本用法",
    live: "从提问到回答",
    liveNote:
      "新提问会置顶，回答在下方逐字输出；滑到底部时自动跟读，往回翻看时暂停滚动。",
    thinking: "正在思考",
    question: "在系统里录入新客户要准备哪些材料？",
    answer:
      "需要客户的公司全称、地址、银行账户，以及对接人的联系方式。账户信息建议对照开户证明或发票核实一下。",
    draft: "展开说说具体的录入流程。",
    reply: [
      "录入要走申请、财务核对和主管审批三步，最快三个工作日办完。",
      "先填好申请表，附上银行账户证明材料交到财务部。公司名称必须和营业执照完全一致，填简称一般会被退回。",
      "接着财务部会核对户名，并排查系统里有没有重复建档，大约要一到两天。月底最后三天财务集中开票，建议多预留一天。",
      "最后由部门经理审批。通过后你会收到通知，当天就能在订单和开票时选到这家客户了。",
      "如果比较急，可以在备注里写明期望完成日期和原因。首笔交易超过十万元的话，把合同副本一并交上去，一次核对就能通过。",
    ],
    long: "长对话",
    longNote: "滑到接近顶部时自动加载历史消息，当前看到的画面不会跳动。",
    first: "跳到已加载的第一条",
    lastWeek: "跳到上周四",
    ask: "昨天有多少订单？",
    report: (orders: number, more: number) =>
      more >= 0
        ? `昨天共有 ${orders} 笔订单，比前一个工作日多 ${more} 笔。`
        : `昨天共有 ${orders} 笔订单，比前一个工作日少 ${-more} 笔。`,
    remarks: [
      "发货按计划进行。",
      "有一件商品库存不足，正在向仓库确认到货日期。",
      "有两位客户希望修改数量，上午联系的话还赶得上今天发货。",
      "没有加急订单。",
    ],
  },
  en: {
    basic: "Basic",
    live: "Streaming response",
    liveNote:
      "New prompts pin to the top while the reply streams in, and auto-scroll pauses when you scroll up.",
    thinking: "Thinking",
    question: "What do I need to register a new supplier?",
    answer:
      "You need the supplier’s registered name, address, bank details, and a contact person. Check the bank details against a statement or an invoice.",
    draft: "How does the registration work, step by step?",
    reply: [
      "Setting up a new supplier goes through accounting review and department approval, which takes at least three business days.",
      "Start by filling out the request form, attaching proof of their bank details, and sending both to accounting. Use their exact legal name, since shortened names usually get sent back.",
      "Accounting will verify the account name and make sure the supplier isn’t already in our system. Plan on one to two days for that, plus an extra day during the last three days of the month when invoices go out.",
      "Once your department head signs off, you’ll get a notification and can start using the supplier on orders and invoices right away.",
      "If you’re on a deadline, note the date you need it by and why. And if the first order is over $10,000, attach the contract too so one review covers both.",
    ],
    long: "Loading earlier messages",
    longNote:
      "Older messages load in at the top without jumping your scroll position.",
    first: "First loaded question",
    lastWeek: "Last Thursday",
    ask: "How many orders came in yesterday?",
    report: (orders: number, more: number) =>
      more >= 0
        ? `${orders} orders came in yesterday, ${more} more than the previous business day.`
        : `${orders} orders came in yesterday, ${-more} fewer than the previous business day.`,
    remarks: [
      "Shipping is on schedule.",
      "One product is low on stock; the warehouse is checking when more will arrive.",
      "Two customers would like to change their quantities. If someone calls them this morning, today’s shipment can still be adjusted.",
      "No rush orders came in.",
    ],
  },
});

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

function Basic() {
  const t = useTexts(texts);
  return (
    <div style={{ ...frame, height: 280 }}>
      <ChatThread>
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>{t.question}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>{t.answer}</MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}

function FromQuestionToAnswer() {
  const t = useTexts(texts);
  const [draft, setDraft] = useState(t.draft);
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const reply = t.reply;
  const whole = reply.join("\n");
  useEffect(() => {
    if (!writing) return undefined;
    // It thinks for a while before the first letters.
    const timer = window.setTimeout(
      () => {
        setShown(shown + 3);
        if (shown + 3 >= whole.length) setWriting(false);
      },
      shown === 0 ? 1200 : 40,
    );
    return () => window.clearTimeout(timer);
  }, [writing, shown, whole]);
  const send = (question: string) => {
    setTurns([...turns, question]);
    setDraft("");
    setShown(0);
    setWriting(true);
  };
  return (
    <div style={frame}>
      <ChatThread
        streaming={writing}
        footer={
          <Composer
            value={draft}
            onValueChange={setDraft}
            onSend={send}
            working={writing}
            onStop={() => setWriting(false)}
            maxRows={3}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>{t.question}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>{t.answer}</MessageContent>
          </Message>
        </ChatThreadItem>
        {turns.flatMap((question, index) => {
          const isLast = index === turns.length - 1;
          const text = isLast ? whole.slice(0, shown) : whole;
          return [
            <ChatThreadItem key={`q${index}`} message={`q${index}`} startsTurn>
              <Message from="user">
                <MessageContent>{question}</MessageContent>
              </Message>
            </ChatThreadItem>,
            <ChatThreadItem key={`a${index}`} message={`a${index}`}>
              <Message from="agent" streaming={isLast && writing}>
                <MessageContent>
                  {text === "" ? (
                    <ShimmerText active={isLast && writing}>
                      {t.thinking}
                    </ShimmerText>
                  ) : (
                    text
                      .split("\n")
                      .map((paragraph, at) => <p key={at}>{paragraph}</p>)
                  )}
                </MessageContent>
                <MessageActions>
                  <MessageCopyButton />
                </MessageActions>
              </Message>
            </ChatThreadItem>,
          ];
        })}
      </ChatThread>
    </div>
  );
}

// The working days before 24 December 2026, newest first.
const workdays = Array.from(
  { length: 280 },
  (_, back) => new Date(2026, 11, 24 - back),
)
  .filter((day) => day.getDay() % 6 !== 0)
  .map((day) => day.getTime());

const ordersOf = (day: number) => 18 + ((day * 37) % 23);

const Day = memo(function Day({ day }: { readonly day: number }) {
  const t = useTexts(texts);
  const orders = ordersOf(day);
  return (
    <>
      <ChatThreadItem message={`date-${day}`}>
        <Marker line>
          <DateLabel at={workdays[day] ?? 0} size="small" />
        </Marker>
      </ChatThreadItem>
      <ChatThreadItem message={`ask-${day}`} startsTurn>
        <Message from="user">
          <MessageContent>{t.ask}</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={`report-${day}`}>
        <Message from="agent">
          <MessageContent>
            <p>{t.report(orders, orders - ordersOf(day + 1))}</p>
            <p>{t.remarks[day % t.remarks.length]}</p>
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </>
  );
});

function LongConversation() {
  const t = useTexts(texts);
  const [days, setDays] = useState(14);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number>(undefined);
  const thread = useRef<ChatThreadActions>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const load = () => {
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setDays((now) => Math.min(workdays.length, now + 14));
      setLoading(false);
    }, 700);
  };
  return (
    <div style={{ ...frame, height: 560 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--group-gap)",
          padding: "var(--space-4)",
        }}
      >
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage("ask-5")}
        >
          {t.lastWeek}
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage(`ask-${days - 1}`)}
        >
          {t.first}
        </Button>
      </div>
      <ChatThread
        actionsRef={thread}
        loadingEarlier={loading}
        onLoadEarlier={days < workdays.length ? load : undefined}
      >
        {Array.from({ length: days }, (_, index) => days - 1 - index).map(
          (day) => (
            <Day key={day} day={day} />
          ),
        )}
      </ChatThread>
    </div>
  );
}

export default function ChatThreadDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} flush of={Basic} />
      <Example
        title={t.live}
        note={t.liveNote}
        flush
        of={FromQuestionToAnswer}
      />
      <Example title={t.long} note={t.longNote} flush of={LongConversation} />
    </Examples>
  );
}
