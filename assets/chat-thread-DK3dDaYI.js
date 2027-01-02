var e={texts:{basic:`기본`,live:`실시간 스트리밍 답변`,liveNote:`새 프롬프트는 상단에 고정된 채 아래로 답변이 이어지며, 화면을 위로 스크롤하면 자동 따라가기가 멈춥니다.`,thinking:`생각하는 중`,question:`신규 거래처 등록하려면 뭐가 필요해요?`,answer:`사업자등록증상 상호와 주소, 입금 계좌 정보, 담당자 연락처가 필요해요. 계좌 정보는 통장 사본이나 세금계산서와 일치하는지 확인해 주세요.`,draft:`등록 절차가 어떻게 되는지 순서대로 알려 주세요.`,reply:[`신규 거래처 등록은 재무팀 검토와 부서장 결재를 거치며, 영업일 기준 최소 3일이 걸려요.`,`먼저 거래처 등록 신청서를 작성하고 통장 사본을 첨부해 재무팀으로 보내 주세요. 약칭을 쓰면 반려되는 경우가 많으니 사업자등록증에 적힌 정식 상호를 그대로 적어야 해요.`,`재무팀에서 예금주명을 대조하고 이미 등록된 거래처인지 확인하는 데 하루이틀 정도 걸려요. 세금계산서 발행이 몰리는 월말 마지막 3일에는 하루 정도 더 여유를 두는 게 좋아요.`,`부서장 승인이 끝나면 알림이 가고, 바로 발주서와 정산 처리에 해당 거래처를 쓸 수 있어요.`,`일정이 급하다면 필요한 날짜와 사유를 함께 적어 주세요. 첫 발주 금액이 1,000만 원을 넘으면 계약서도 같이 첨부해야 한 번에 검토가 끝나요.`],long:`이전 대화 불러오기`,longNote:`과거 메시지를 위쪽에 불러와 붙여도 보고 있던 스크롤 위치가 튀지 않습니다.`,first:`처음 불러온 질문`,lastWeek:`지난주 목요일`,ask:`어제 주문 몇 건 들어왔어요?`,report:(e,t)=>t>=0?`어제 주문은 총 ${e}건으로, 직전 영업일보다 ${t}건 늘었어요.`:`어제 주문은 총 ${e}건으로, 직전 영업일보다 ${-t}건 줄었어요.`,remarks:[`출고는 예정대로 진행되고 있어요.`,`품목 하나는 재고가 부족해 물류창고에서 입고 일정을 확인하고 있어요.`,`고객사 두 곳에서 수량 변경을 요청했어요. 오늘 오전에 연락하면 당일 출고분부터 바로 반영할 수 있어요.`,`긴급 주문은 따로 없었어요.`],questions:`질문으로 이동`,questionsNote:`오른쪽 위 버튼을 누르면 질문 목록이 열리고, 고른 질문으로 바로 이동합니다.`,room:`회의실 준비`,yesterday:`어제`,today:`오늘`,seats:`3층 빈방에는 몇 명까지 들어갈 수 있어요?`,buying:`모니터랑 카메라, 화이트보드를 두고 싶어요. 이번 달 예산으로 두 가지만 살 수 있다면 뭘 먼저 사고, 뭘 봄까지 미루는 게 좋을까요?`,approval:`구매 승인은 누구한테 받아야 해요?`,ready:`언제부터 쓸 수 있을까요?`,seatsReply:`테이블에 둘러앉으면 8명, 수납장을 빼면 12명까지 들어가요. 크기는 4.2m × 5.6m이고 문은 바깥쪽으로 열려요.`,buyingReply:`모니터와 카메라를 먼저 사는 게 좋아요. 회의의 절반은 원격으로 참여하는 분이 있거든요. 화이트보드는 창고에 있는 바퀴 달린 제품을 당분간 쓰면 돼요.`,approvalReply:`100만 원이 넘어서 부서장 승인이 필요해요. 신청서에 견적서를 함께 첨부하면 한 번에 검토가 끝나요.`,readyReply:`1월 20일쯤으로 예상돼요. 배송에 10일, 설치에 반나절이 걸려요.`},code:{basic:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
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
            <MessageContent>
              신규 거래처 등록하려면 뭐가 필요해요?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              사업자등록증상 상호와 주소, 입금 계좌 정보, 담당자 연락처가
              필요해요. 계좌 정보는 통장 사본이나 세금계산서와 일치하는지 확인해
              주세요.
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
  const [draft, setDraft] = useState(
    "등록 절차가 어떻게 되는지 순서대로 알려 주세요.",
  );
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const reply = [
    "신규 거래처 등록은 재무팀 검토와 부서장 결재를 거치며, 영업일 기준 최소 3일이 걸려요.",
    "먼저 거래처 등록 신청서를 작성하고 통장 사본을 첨부해 재무팀으로 보내 주세요. 약칭을 쓰면 반려되는 경우가 많으니 사업자등록증에 적힌 정식 상호를 그대로 적어야 해요.",
    "재무팀에서 예금주명을 대조하고 이미 등록된 거래처인지 확인하는 데 하루이틀 정도 걸려요. 세금계산서 발행이 몰리는 월말 마지막 3일에는 하루 정도 더 여유를 두는 게 좋아요.",
    "부서장 승인이 끝나면 알림이 가고, 바로 발주서와 정산 처리에 해당 거래처를 쓸 수 있어요.",
    "일정이 급하다면 필요한 날짜와 사유를 함께 적어 주세요. 첫 발주 금액이 1,000만 원을 넘으면 계약서도 같이 첨부해야 한 번에 검토가 끝나요.",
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
            <MessageContent>
              신규 거래처 등록하려면 뭐가 필요해요?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              사업자등록증상 상호와 주소, 입금 계좌 정보, 담당자 연락처가
              필요해요. 계좌 정보는 통장 사본이나 세금계산서와 일치하는지 확인해
              주세요.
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
                    <ShimmerText active={isLast && writing}>
                      생각하는 중
                    </ShimmerText>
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
          <MessageContent>어제 주문 몇 건 들어왔어요?</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={\`report-\${day}\`}>
        <Message from="agent">
          <MessageContent>
            <p>
              {orders - ordersOf(day + 1) >= 0
                ? \`어제 주문은 총 \${orders}건으로, 직전 영업일보다 \${orders - ordersOf(day + 1)}건 늘었어요.\`
                : \`어제 주문은 총 \${orders}건으로, 직전 영업일보다 \${-(orders - ordersOf(day + 1))}건 줄었어요.\`}
            </p>
            <p>
              {
                [
                  "출고는 예정대로 진행되고 있어요.",
                  "품목 하나는 재고가 부족해 물류창고에서 입고 일정을 확인하고 있어요.",
                  "고객사 두 곳에서 수량 변경을 요청했어요. 오늘 오전에 연락하면 당일 출고분부터 바로 반영할 수 있어요.",
                  "긴급 주문은 따로 없었어요.",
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
          지난주 목요일
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage(\`ask-\${days - 1}\`)}
        >
          처음 불러온 질문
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
}`,"jump-to-question":`import { useRef } from "react";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
  ChatThreadQuestions,
} from "./ui/chat-thread";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function JumpToQuestion() {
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
        <strong>회의실 준비</strong>
        <ChatThreadQuestions
          thread={thread}
          tooltipAlign="end"
          questions={[
            {
              message: "ask-0",
              text: "3층 빈방에는 몇 명까지 들어갈 수 있어요?",
              heading: "어제",
            },
            {
              message: "ask-1",
              text: "모니터랑 카메라, 화이트보드를 두고 싶어요. 이번 달 예산으로 두 가지만 살 수 있다면 뭘 먼저 사고, 뭘 봄까지 미루는 게 좋을까요?",
            },
            {
              message: "ask-2",
              text: "구매 승인은 누구한테 받아야 해요?",
              heading: "오늘",
            },
            { message: "ask-3", text: "언제부터 쓸 수 있을까요?" },
          ]}
        />
      </div>
      <ChatThread actionsRef={thread}>
        <ChatThreadItem message="yesterday">
          <Marker line>어제</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-0" startsTurn>
          <Message from="user">
            <MessageContent>
              3층 빈방에는 몇 명까지 들어갈 수 있어요?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-0">
          <Message from="agent">
            <MessageContent>
              테이블에 둘러앉으면 8명, 수납장을 빼면 12명까지 들어가요. 크기는
              4.2m × 5.6m이고 문은 바깥쪽으로 열려요.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-1" startsTurn>
          <Message from="user">
            <MessageContent>
              모니터랑 카메라, 화이트보드를 두고 싶어요. 이번 달 예산으로 두
              가지만 살 수 있다면 뭘 먼저 사고, 뭘 봄까지 미루는 게 좋을까요?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-1">
          <Message from="agent">
            <MessageContent>
              모니터와 카메라를 먼저 사는 게 좋아요. 회의의 절반은 원격으로
              참여하는 분이 있거든요. 화이트보드는 창고에 있는 바퀴 달린 제품을
              당분간 쓰면 돼요.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="today">
          <Marker line>오늘</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-2" startsTurn>
          <Message from="user">
            <MessageContent>구매 승인은 누구한테 받아야 해요?</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-2">
          <Message from="agent">
            <MessageContent>
              100만 원이 넘어서 부서장 승인이 필요해요. 신청서에 견적서를 함께
              첨부하면 한 번에 검토가 끝나요.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-3" startsTurn>
          <Message from="user">
            <MessageContent>언제부터 쓸 수 있을까요?</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-3">
          <Message from="agent">
            <MessageContent>
              1월 20일쯤으로 예상돼요. 배송에 10일, 설치에 반나절이 걸려요.
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`}};export{e as default};