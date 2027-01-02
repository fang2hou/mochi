var e={texts:{basic:`基本用法`,prompt:`自訂送出提示詞`,short:`報帳截止日`,promptNote:`標籤上顯示簡短文字，點擊後則送出完整的提示詞字串。`,grid:`開場建議提示詞`,gridNote:`在新對話開始時，以等寬網格排列常見的起始提問。`,minutes:`整理本週會議的決議重點`,trip:`估算下週出差的旅費`,mails:`還有哪些客戶的信還沒回？`,expenses:`費用報帳什麼時候截止？`,sent:`已送出`,back:`返回建議清單`,follow:`後續追問建議`,followNote:`點擊任一建議後會收起清單，並直接作為下一則訊息送出。`,answer:`費用報帳在每月 25 日截止；本月 25 日適逢行憲紀念日放假，請提前於 24 日（四）17:00 前送出。`,late:`超過期限怎麼辦？`,who:`由誰簽核？`,remind:`前一天提醒我`,disabled:`執行中狀態`},code:{basic:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>超過期限怎麼辦？</Suggestion>
        <Suggestion>由誰簽核？</Suggestion>
        <Suggestion>前一天提醒我</Suggestion>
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
        <Suggestion prompt="費用報帳什麼時候截止？">報帳截止日</Suggestion>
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
      <Suggestion>超過期限怎麼辦？</Suggestion>
      <Suggestion>由誰簽核？</Suggestion>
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
          <Suggestion icon={ListChecks}>整理本週會議的決議重點</Suggestion>
          <Suggestion icon={Luggage}>估算下週出差的旅費</Suggestion>
          <Suggestion icon={Reply}>還有哪些客戶的信還沒回？</Suggestion>
          <Suggestion icon={Wallet}>費用報帳什麼時候截止？</Suggestion>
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
                返回建議清單
              </Button>
            }
          >
            已送出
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
          <MessageContent>費用報帳什麼時候截止？</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>
            費用報帳在每月 25 日截止；本月 25 日適逢行憲紀念日放假，請提前於 24
            日（四）17:00 前送出。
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
          <Suggestion>超過期限怎麼辦？</Suggestion>
          <Suggestion>由誰簽核？</Suggestion>
          <Suggestion>前一天提醒我</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}`}};export{e as default};