var e={texts:{basic:`기본`,prompt:`전송 문구 별도 지정`,short:`경비 정산 마감일`,promptNote:`칩에는 짧은 이름을 보여 주고 클릭 시 전체 프롬프트 문장을 전송합니다.`,grid:`대화 시작 프롬프트`,gridNote:`새 대화를 시작할 때 같은 너비의 격자로 추천 프롬프트를 배치합니다.`,minutes:`이번 주 회의 결정 사항 요약해 주세요`,trip:`다음 주 출장 예상 경비 계산해 주세요`,mails:`아직 답장 못 받은 거래처 추려 주세요`,expenses:`경비 정산 마감일이 언제예요?`,sent:`전송됨`,back:`추천 목록으로 돌아가기`,follow:`후속 질문 추천`,followNote:`칩을 클릭하면 추천 목록이 닫히면서 사용자의 다음 메시지로 바로 전송됩니다.`,answer:`경비 정산은 매월 24일이 마감이에요. 이번 달은 목요일이니 오후 5시까지 제출해 주세요.`,late:`마감일을 넘기면 어떻게 돼요?`,who:`승인은 누가 하나요?`,remind:`하루 전에 미리 알려 주세요`,disabled:`작업 중 상태`},code:{basic:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>마감일을 넘기면 어떻게 돼요?</Suggestion>
        <Suggestion>승인은 누가 하나요?</Suggestion>
        <Suggestion>하루 전에 미리 알려 주세요</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,"longer-prompt":`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function LongerPrompt() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion prompt="경비 정산 마감일이 언제예요?">
          경비 정산 마감일
        </Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,disabled:`import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Disabled() {
  return (
    <SuggestionList disabled>
      <Suggestion>마감일을 넘기면 어떻게 돼요?</Suggestion>
      <Suggestion>승인은 누가 하나요?</Suggestion>
    </SuggestionList>
  );
}`,"to-start":`import { Luggage, ListChecks, Reply, Wallet } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function ToStart() {
  const [first, setFirst] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      {first === undefined ? (
        <SuggestionList layout="grid" onSend={setFirst}>
          <Suggestion icon={ListChecks}>
            이번 주 회의 결정 사항 요약해 주세요
          </Suggestion>
          <Suggestion icon={Luggage}>
            다음 주 출장 예상 경비 계산해 주세요
          </Suggestion>
          <Suggestion icon={Reply}>
            아직 답장 못 받은 거래처 추려 주세요
          </Suggestion>
          <Suggestion icon={Wallet}>경비 정산 마감일이 언제예요?</Suggestion>
        </SuggestionList>
      ) : (
        <Conversation>
          <Message from="user">
            <MessageContent>{first}</MessageContent>
          </Message>
          <Marker
            tone="success"
            action={
              <Button
                tone="quiet"
                size="tiny"
                onClick={() => setFirst(undefined)}
              >
                추천 목록으로 돌아가기
              </Button>
            }
          >
            전송됨
          </Marker>
        </Conversation>
      )}
    </div>
  );
}`,"follow-up":`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function FollowUp() {
  const [asked, setAsked] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <Conversation>
        <Message from="user">
          <MessageContent>경비 정산 마감일이 언제예요?</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>
            경비 정산은 매월 24일이 마감이에요. 이번 달은 목요일이니 오후
            5시까지 제출해 주세요.
          </MessageContent>
        </Message>
        {asked !== undefined && (
          <Message from="user">
            <MessageContent>{asked}</MessageContent>
          </Message>
        )}
      </Conversation>
      {asked === undefined && (
        <SuggestionList onSend={setAsked}>
          <Suggestion>마감일을 넘기면 어떻게 돼요?</Suggestion>
          <Suggestion>승인은 누가 하나요?</Suggestion>
          <Suggestion>하루 전에 미리 알려 주세요</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}`}};export{e as default};