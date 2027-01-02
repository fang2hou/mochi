var e={texts:{basic:`基本用法`,live:`串流回覆`,liveNote:`新送出的提問會固定在頂端，方便閱讀下方串流產生的回覆；往上捲動時則會暫停自動跟隨。`,thinking:`思考中`,question:`新增供應商需要準備哪些資料？`,answer:`需要供應商的公司登記名稱、地址、匯款帳戶資料與聯絡窗口，並請附上存摺封面或發票影本以供核對帳戶。`,draft:`申請流程具體怎麼跑？`,reply:[`建立新供應商需經過財務審核與部門主管簽核，全程約需至少 3 個工作天。`,`請先填寫供應商建檔申請單，附上匯款帳戶證明（如存摺封面影本）與統一編號資訊，一併送交財務部。公司名稱請務必填寫完整的登記全銜，填寫簡稱通常會被退件。`,`財務部會核對戶名並確認系統內沒有重複建檔，這部分約需 1 至 2 個工作天；若遇月底最後 3 天開立發票與結帳高峰，建議多抓 1 天。`,`部門主管完成簽核後系統會發送通知，接著就能直接在採購單與報帳單中選用該供應商。`,`若有急件需求，請在申請單備註希望完成的日期與原因；首筆採購金額若超過 300,000 元，請一併附上合約書，方便一次完成審核。`],long:`載入更早的訊息`,longNote:`在頂端載入歷史訊息時，畫面會維持原本的捲動位置不跳動。`,first:`跳至最早載入的提問`,lastWeek:`上週四`,ask:`昨天總共進來幾筆訂單？`,report:(e,t)=>t>=0?`昨天共收到 ${e} 筆訂單，比前一個營業日多 ${t} 筆。`:`昨天共收到 ${e} 筆訂單，比前一個營業日少 ${-t} 筆。`,remarks:[`出貨進度皆正常。`,`有一款商品庫存偏低，倉庫正在確認補貨到倉時間。`,`有兩家客戶希望調整訂購數量，今天早上先電話確認的話，還來得及改今天這批出貨。`,`昨天沒有急單。`]},code:{basic:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function Basic() {
  return (
    <div style={{ ...frame, height: 280 }}>
      <ChatThread>
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>新增供應商需要準備哪些資料？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              需要供應商的公司登記名稱、地址、匯款帳戶資料與聯絡窗口，並請附上存摺封面或發票影本以供核對帳戶。
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,"from-question-to-answer":`import { useEffect, useState } from "react";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ShimmerText } from "./ui/shimmer-text";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function FromQuestionToAnswer() {
  const [draft, setDraft] = useState("申請流程具體怎麼跑？");
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const reply = [
    "建立新供應商需經過財務審核與部門主管簽核，全程約需至少 3 個工作天。",
    "請先填寫供應商建檔申請單，附上匯款帳戶證明（如存摺封面影本）與統一編號資訊，一併送交財務部。公司名稱請務必填寫完整的登記全銜，填寫簡稱通常會被退件。",
    "財務部會核對戶名並確認系統內沒有重複建檔，這部分約需 1 至 2 個工作天；若遇月底最後 3 天開立發票與結帳高峰，建議多抓 1 天。",
    "部門主管完成簽核後系統會發送通知，接著就能直接在採購單與報帳單中選用該供應商。",
    "若有急件需求，請在申請單備註希望完成的日期與原因；首筆採購金額若超過 300,000 元，請一併附上合約書，方便一次完成審核。",
  ];
  const whole = reply.join("\\n");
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
            <MessageContent>新增供應商需要準備哪些資料？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              需要供應商的公司登記名稱、地址、匯款帳戶資料與聯絡窗口，並請附上存摺封面或發票影本以供核對帳戶。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        {turns.flatMap((question, index) => {
          const isLast = index === turns.length - 1;
          const text = isLast ? whole.slice(0, shown) : whole;
          return [
            <ChatThreadItem key={\`q\${index}\`} message={\`q\${index}\`} startsTurn>
              <Message from="user">
                <MessageContent>{question}</MessageContent>
              </Message>
            </ChatThreadItem>,
            <ChatThreadItem key={\`a\${index}\`} message={\`a\${index}\`}>
              <Message from="agent" streaming={isLast && writing}>
                <MessageContent>
                  {text === "" ? (
                    <ShimmerText active={isLast && writing}>思考中</ShimmerText>
                  ) : (
                    text
                      .split("\\n")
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
}`,"long-conversation":`import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { DateLabel } from "./ui/date-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

const workdays = Array.from(
  { length: 280 },
  (_, back) => new Date(2026, 11, 24 - back),
)
  .filter((day) => day.getDay() % 6 !== 0)
  .map((day) => day.getTime());

const ordersOf = (day: number) => 18 + ((day * 37) % 23);

const Day = memo(function Day({ day }: { readonly day: number }) {
  const orders = ordersOf(day);
  return (
    <>
      <ChatThreadItem message={\`date-\${day}\`}>
        <Marker line>
          <DateLabel at={workdays[day] ?? 0} size="small" />
        </Marker>
      </ChatThreadItem>
      <ChatThreadItem message={\`ask-\${day}\`} startsTurn>
        <Message from="user">
          <MessageContent>昨天總共進來幾筆訂單？</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={\`report-\${day}\`}>
        <Message from="agent">
          <MessageContent>
            <p>
              {orders - ordersOf(day + 1) >= 0
                ? \`昨天共收到 \${orders} 筆訂單，比前一個營業日多 \${orders - ordersOf(day + 1)} 筆。\`
                : \`昨天共收到 \${orders} 筆訂單，比前一個營業日少 \${-(orders - ordersOf(day + 1))} 筆。\`}
            </p>
            <p>
              {
                [
                  "出貨進度皆正常。",
                  "有一款商品庫存偏低，倉庫正在確認補貨到倉時間。",
                  "有兩家客戶希望調整訂購數量，今天早上先電話確認的話，還來得及改今天這批出貨。",
                  "昨天沒有急單。",
                ][day % 4]
              }
            </p>
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </>
  );
});

export function LongConversation() {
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
          上週四
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage(\`ask-\${days - 1}\`)}
        >
          跳至最早載入的提問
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
}`}};export{e as default};