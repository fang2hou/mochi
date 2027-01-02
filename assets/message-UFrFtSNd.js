var e={texts:{withActions:`답변 액션`,writing:`스트리밍`,withFile:`첨부 파일 포함`,withSources:`작업 단계와 출처 표기`,turns:`사용자와 에이전트`,turnsNote:``,file:`12월 22일 기획 회의록.docx`,ask:`이 회의록 검토하고 다음 주까지 마감인 할 일만 추려 주세요.`,answer:`회의에서 나온 안건 다섯 가지 중 다음 주까지 마쳐야 할 일은 두 가지예요.`,point1:`수정 견적서 발송.`,rest1:` 김서연 님 담당이에요. 유지보수 항목을 별도로 분리해 12월 29일까지 고객사에 보내야 해요.`,point2:`행사장 가예약.`,rest2:` 박지훈 님 담당이에요. 이틀 모두 80명 규모 홀로 가예약을 걸어 두어야 해요.`,close:`행사장이 연말 휴무에 일찍 들어가니 먼저 전화해 보세요. 나머지 세 건은 1월 회의 때 논의해도 돼요.`,step1:`회의록 전문 확인`,step2:`캘린더에서 담당자 일정 확인`,step3:`행사장 12월 연말 운영 시간 확인`,minutesTitle:`12월 22일 기획 회의록`,minutesPlace:`첨부 파일`,minutesExcerpt:`김서연: 유지보수 비용을 별도 항목으로 분리하여 12월 29일까지 견적서 재발송.`,venueTitle:`행사장 예약 안내`,venuePlace:`팀 공유 드라이브`,venueExcerpt:`가예약은 전화로 접수합니다. 연말 휴무 전 마지막 영업일은 12월 28일입니다.`,scene:`실시간 스트리밍 대화`,sceneNote:`답변이 생성되는 동안 streaming을 전달하면 완료 후 하단 액션 줄이 나타날 때 레이아웃 밀림이 생기지 않습니다.`,question:`출장비 정산은 언제까지 신청해야 해요?`,reply:`복귀 후 10일 이내에 제출하시면 돼요. 영수증은 날짜와 금액만 잘 보이면 사진으로 올려도 괜찮아요. 월말에 다녀온 출장은 월간 마감일 전에 올리셔야 다음 달 급여일에 함께 입금돼요.`,nextQuestion:`영수증을 잃어버렸으면 어떻게 해요?`,nextReply:`먼저 결제한 곳에 재발행을 요청해 보세요. 재발행이 어렵다면 날짜, 금액, 상호, 사유를 간단히 적은 사유서에 팀장님 서명을 받아 재무팀에 내면 돼요. 법인카드나 개인카드로 결제했다면 이용 내역서를 함께 첨부하면 승인이 더 빨라요.`,citing:`출처가 있는 답변`,citingNote:`본문의 [1]은 번호가 모두 도착하면 출처 표시로 바뀝니다. ‘다시 답변받기’를 누르면 생성 과정을 볼 수 있습니다.`,cited:`수정 견적서는 12월 29일까지 보내야 하고, 유지보수 비용은 별도 항목으로 적어야 해요.[1] 행사장 가예약은 전화로만 받아요.[2]

행사장은 28일까지만 영업하니 먼저 전화해 두면 두 가지 모두 연휴 전에 끝낼 수 있어요.[1][2]`},code:{basic:`import { Conversation, Message, MessageContent } from "./ui/message";

export function Basic() {
  return (
    <Conversation style={{ width: "100%", maxWidth: 640 }}>
      <Message from="user">
        <MessageContent>출장비 정산은 언제까지 신청해야 해요?</MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>
          복귀 후 10일 이내에 제출하시면 돼요. 영수증은 날짜와 금액만 잘 보이면
          사진으로 올려도 괜찮아요. 월말에 다녀온 출장은 월간 마감일 전에
          올리셔야 다음 달 급여일에 함께 입금돼요.
        </MessageContent>
      </Message>
    </Conversation>
  );
}`,"with-actions":`import { useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
  MessageRating,
  MessageRetryButton,
  type Rating,
} from "./ui/message";

export function WithActions() {
  const [rating, setRating] = useState<Rating>();
  return (
    <Message from="agent" style={{ width: "100%", maxWidth: 640 }}>
      <MessageContent>
        복귀 후 10일 이내에 제출하시면 돼요. 영수증은 날짜와 금액만 잘 보이면
        사진으로 올려도 괜찮아요. 월말에 다녀온 출장은 월간 마감일 전에 올리셔야
        다음 달 급여일에 함께 입금돼요.
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <MessageRetryButton onClick={() => setRating(undefined)} />
        <MessageRating value={rating} onValueChange={setRating} />
      </MessageActions>
    </Message>
  );
}`,writing:`import { Message, MessageContent } from "./ui/message";

export function Writing() {
  return (
    <Message from="agent" streaming style={{ width: "100%", maxWidth: 640 }}>
      <MessageContent />
    </Message>
  );
}`,"with-file":`import { Attachment, AttachmentList } from "./ui/attachment";
import { Message, MessageContent } from "./ui/message";

export function WithFile() {
  return (
    <Message from="user" style={{ width: "100%", maxWidth: 640 }}>
      <AttachmentList>
        <Attachment name="12월 22일 기획 회의록.docx" bytes={96_000} />
      </AttachmentList>
      <MessageContent>
        이 회의록 검토하고 다음 주까지 마감인 할 일만 추려 주세요.
      </MessageContent>
    </Message>
  );
}`,"with-sources":`import { Message, MessageContent } from "./ui/message";
import { ProseCitations } from "./ui/prose";
import { AgentSteps } from "./ui/agent-steps";
import { SourceList } from "./ui/citation";

export function WithSources() {
  const minutes = {
    title: "12월 22일 기획 회의록",
    place: "첨부 파일",
    excerpt:
      "김서연: 유지보수 비용을 별도 항목으로 분리하여 12월 29일까지 견적서 재발송.",
  };
  const venue = {
    title: "행사장 예약 안내",
    place: "팀 공유 드라이브",
    excerpt:
      "가예약은 전화로 접수합니다. 연말 휴무 전 마지막 영업일은 12월 28일입니다.",
    href: "#message",
  };
  return (
    <Message from="agent" style={{ width: "100%", maxWidth: 640 }}>
      <AgentSteps
        steps={[
          { id: "read", text: "회의록 전문 확인", state: "done" },
          {
            id: "calendar",
            text: "캘린더에서 담당자 일정 확인",
            state: "done",
          },
          {
            id: "venue",
            text: "행사장 12월 연말 운영 시간 확인",
            state: "done",
          },
        ]}
        durationMs={12_400}
      />
      <MessageContent>
        <ProseCitations sources={[minutes, venue]}>
          <p>
            회의에서 나온 안건 다섯 가지 중 다음 주까지 마쳐야 할 일은 두
            가지예요.[1]
          </p>
          <ul>
            <li>
              <strong>수정 견적서 발송.</strong>
              {
                " 김서연 님 담당이에요. 유지보수 항목을 별도로 분리해 12월 29일까지 고객사에 보내야 해요."
              }
            </li>
            <li>
              <strong>행사장 가예약.</strong>
              {
                " 박지훈 님 담당이에요. 이틀 모두 80명 규모 홀로 가예약을 걸어 두어야 해요."
              }
            </li>
          </ul>
          <p>
            행사장이 연말 휴무에 일찍 들어가니 먼저 전화해 보세요. 나머지 세
            건은 1월 회의 때 논의해도 돼요.[2]
          </p>
        </ProseCitations>
      </MessageContent>
      <SourceList sources={[minutes, venue]} />
    </Message>
  );
}`,"sources-in-reply":`import { useEffect, useRef, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
  MessageRetryButton,
} from "./ui/message";
import { ProseCitations } from "./ui/prose";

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

export function SourcesInReply() {
  const reply = useReply();
  const text = reply.writing
    ? "수정 견적서는 12월 29일까지 보내야 하고, 유지보수 비용은 별도 항목으로 적어야 해요.[1] 행사장 가예약은 전화로만 받아요.[2]\\n\\n행사장은 28일까지만 영업하니 먼저 전화해 두면 두 가지 모두 연휴 전에 끝낼 수 있어요.[1][2]".slice(
        0,
        reply.shown,
      )
    : "수정 견적서는 12월 29일까지 보내야 하고, 유지보수 비용은 별도 항목으로 적어야 해요.[1] 행사장 가예약은 전화로만 받아요.[2]\\n\\n행사장은 28일까지만 영업하니 먼저 전화해 두면 두 가지 모두 연휴 전에 끝낼 수 있어요.[1][2]";
  const sources = [
    {
      title: "12월 22일 기획 회의록",
      place: "첨부 파일",
      excerpt:
        "김서연: 유지보수 비용을 별도 항목으로 분리하여 12월 29일까지 견적서 재발송.",
    },
    {
      title: "행사장 예약 안내",
      place: "팀 공유 드라이브",
      excerpt:
        "가예약은 전화로 접수합니다. 연말 휴무 전 마지막 영업일은 12월 28일입니다.",
    },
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
            {text.split("\\n\\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </ProseCitations>
        )}
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <MessageRetryButton onClick={() => reply.start(133)} />
      </MessageActions>
    </Message>
  );
}`,"carrying-on":`import { useEffect, useRef, useState } from "react";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
  MessageRetryButton,
} from "./ui/message";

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

export function CarryingOn() {
  const [asked, setAsked] = useState<string>();
  const [text, setText] = useState("영수증을 잃어버렸으면 어떻게 해요?");
  const reply = useReply();
  const answer =
    "먼저 결제한 곳에 재발행을 요청해 보세요. 재발행이 어렵다면 날짜, 금액, 상호, 사유를 간단히 적은 사유서에 팀장님 서명을 받아 재무팀에 내면 돼요. 법인카드나 개인카드로 결제했다면 이용 내역서를 함께 첨부하면 승인이 더 빨라요.";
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
            <MessageContent>
              출장비 정산은 언제까지 신청해야 해요?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply">
          <Message from="agent">
            <MessageContent>
              복귀 후 10일 이내에 제출하시면 돼요. 영수증은 날짜와 금액만 잘
              보이면 사진으로 올려도 괜찮아요. 월말에 다녀온 출장은 월간 마감일
              전에 올리셔야 다음 달 급여일에 함께 입금돼요.
            </MessageContent>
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
}`}};export{e as default};