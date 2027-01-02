import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
  ChatThreadQuestions,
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
  group: "conversation",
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
    questions: "質問への移動",
    questionsNote:
      "右上のボタンで質問の一覧が開き、選ぶとその質問まで移動します。",
    room: "会議室の準備",
    yesterday: "昨日",
    today: "今日",
    seats: "3階の空き部屋には何人入れますか？",
    buying:
      "モニターとカメラ、ホワイトボードを置きたいです。今月の予算で買えるのが2つまでだとしたら、どれを先に買って、どれを春まで待てばいいですか？",
    approval: "購入の承認は誰にもらえばいいですか？",
    ready: "いつから使えそうですか？",
    seatsReply:
      "机を囲むなら8人、棚を置かなければ12人まで入れます。広さは4.2m×5.6mで、ドアは外開きです。",
    buyingReply:
      "先にモニターとカメラを買うのがおすすめです。会議の半分には、社外や在宅の参加者がいます。ホワイトボードは、倉庫にあるキャスター付きのものをしばらく使えます。",
    approvalReply:
      "10万円を超えるので、部長の承認が必要です。申請書に見積書を添えておくと、確認が一度で済みます。",
    readyReply:
      "1月20日ごろの見込みです。納品までに10日、設置に半日かかります。",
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
    questions: "跳转到提问",
    questionsNote: "点击右上角的按钮打开提问目录，选中一条即可跳到对应位置。",
    room: "布置会议室",
    yesterday: "昨天",
    today: "今天",
    seats: "三楼那间空房间能坐多少人？",
    buying:
      "想放显示屏、摄像头和白板。如果这个月的预算只够买两样，应该先买哪两样，哪样可以等到开春再说？",
    approval: "采购要找谁审批？",
    ready: "大概什么时候能用上？",
    seatsReply:
      "围着桌子坐能坐 8 人，不放柜子的话能坐 12 人。房间长 5.6 米、宽 4.2 米，门朝外开。",
    buyingReply:
      "建议先买显示屏和摄像头，因为有一半的会议都有人远程参加。白板可以先用仓库里那块带轮子的，目前没人在用。",
    approvalReply:
      "金额超过 5,000 元，需要部门负责人审批。申请时附上报价单，一次就能审完。",
    readyReply: "预计 1 月 20 日前后。送货要 10 天，安装半天就够了。",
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
    questions: "Jump to a question",
    questionsNote:
      "The button at the top right lists every question, and choosing one scrolls to it.",
    room: "Meeting room setup",
    yesterday: "Yesterday",
    today: "Today",
    seats: "How many people fit in the empty room on the third floor?",
    buying:
      "We’d like a screen, a camera, and a whiteboard in there. If this month’s budget only covers two of them, which should we buy first, and what can wait until spring?",
    approval: "Who needs to approve the order?",
    ready: "When could we start using the room?",
    seatsReply:
      "Eight around a table, or twelve without the cabinet. The room is 14 by 18 feet, and the door opens outward.",
    buyingReply:
      "Start with the screen and the camera, since half of your meetings have someone joining remotely. For now, you can use the whiteboard on wheels that’s in storage.",
    approvalReply:
      "Your department head, because it’s over $1,000. Attach the quote to the request so it only needs one review.",
    readyReply:
      "Around January 20. Delivery takes ten days, and installation takes half a day.",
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

function JumpToQuestion() {
  const t = useTexts(texts);
  const thread = useRef<ChatThreadActions>(null);
  return (
    <div style={{ ...frame, height: 420 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "var(--space-4) var(--space-8)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <strong>{t.room}</strong>
        <ChatThreadQuestions
          thread={thread}
          tooltipAlign="end"
          questions={[
            { message: "ask-0", text: t.seats, heading: t.yesterday },
            { message: "ask-1", text: t.buying },
            { message: "ask-2", text: t.approval, heading: t.today },
            { message: "ask-3", text: t.ready },
          ]}
        />
      </div>
      <ChatThread actionsRef={thread}>
        <ChatThreadItem message="yesterday">
          <Marker line>{t.yesterday}</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-0" startsTurn>
          <Message from="user">
            <MessageContent>{t.seats}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-0">
          <Message from="agent">
            <MessageContent>{t.seatsReply}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-1" startsTurn>
          <Message from="user">
            <MessageContent>{t.buying}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-1">
          <Message from="agent">
            <MessageContent>{t.buyingReply}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="today">
          <Marker line>{t.today}</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-2" startsTurn>
          <Message from="user">
            <MessageContent>{t.approval}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-2">
          <Message from="agent">
            <MessageContent>{t.approvalReply}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-3" startsTurn>
          <Message from="user">
            <MessageContent>{t.ready}</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-3">
          <Message from="agent">
            <MessageContent>{t.readyReply}</MessageContent>
          </Message>
        </ChatThreadItem>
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
      <Example
        title={t.questions}
        note={t.questionsNote}
        flush
        of={JumpToQuestion}
      />
    </Examples>
  );
}
