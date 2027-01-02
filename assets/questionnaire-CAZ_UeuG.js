var e={texts:{basic:`基本用法`,basicNote:`只有單一問題時，選完答案會直接送出，略過確認步驟。`,multiple:`多選題`,text:`自由填答`,several:`多步驟問卷`,severalNote:`多個問題會逐題詢問，全部答完後先顯示總覽畫面再送出。`,filled:`預填答案`,filledNote:`透過 defaultAnswers 預先帶入已知答案，使用者只需檢查即可送出。`,earlier:`先前的回答`,earlierNote:`將已儲存的回答傳入 answers，重新開啟對話時會直接顯示摘要。`,only:`僅限固定選項`,onlyNote:`必須從既有選項擇一時，可隱藏自訂回答列。`,closed:`已在訊息中回覆`,closedNote:`若使用者改從下方的訊息輸入框回覆，問卷會自動結案並收起。`,again:`重來一次`,format:`你需要哪種形式的報告？`,page:`一頁重點摘要`,slides:`開會用的簡報投影片`,full:`附資料來源的完整報告`,transport:`你要怎麼去臺東出差？`,transportNote:`會議於週四 13:00 開始。`,morning:`搭當天早上的火車`,morningNote:`07:00 發車，11:20 抵達。`,evening:`前一晚先搭火車過去`,eveningNote:`需多訂一晚飯店住宿。`,plane:`搭當天早班飛機`,hotel:`飯店需要具備哪些條件？`,hotelMore:`其他需求，例如健身房`,near:`走路就能到開會地點`,breakfast:`附早餐`,quiet:`安靜、方便工作的房間`,wishes:`還有其他需要留意的地方嗎？`,wishesExample:`例如：週五 15:00 前要回到臺北`,terms:`要直接預訂這間飯店嗎？`,termsNote:`此專案房價預訂後無法退費。`,yes:`同意條款並預訂`,no:`先不要訂`,gym:`一大早就開的健身房`,message:`我改成線上參加了，不用幫我訂交通和住宿。`},code:{basic:`import { Questionnaire } from "./ui/questionnaire";

export function Basic() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: "你需要哪種形式的報告？",
          kind: "single",
          options: [
            { value: "page", label: "一頁重點摘要" },
            { value: "slides", label: "開會用的簡報投影片" },
            { value: "full", label: "附資料來源的完整報告" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,multiple:`import { Questionnaire } from "./ui/questionnaire";

export function Multiple() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "hotel",
          question: "飯店需要具備哪些條件？",
          kind: "multiple",
          placeholder: "其他需求，例如健身房",
          options: [
            { value: "near", label: "走路就能到開會地點" },
            { value: "breakfast", label: "附早餐" },
            { value: "quiet", label: "安靜、方便工作的房間" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,"own-words":`import { Questionnaire } from "./ui/questionnaire";

export function OwnWords() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "wishes",
          question: "還有其他需要留意的地方嗎？",
          kind: "text",
          optional: true,
          placeholder: "例如：週五 15:00 前要回到臺北",
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,several:`import { useState } from "react";
import { Button } from "./ui/button";
import { Questionnaire } from "./ui/questionnaire";

export function Several() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Questionnaire
        key={round}
        style={{ justifySelf: "stretch" }}
        questions={[
          {
            id: "transport",
            question: "你要怎麼去臺東出差？",
            note: "會議於週四 13:00 開始。",
            kind: "single",
            options: [
              {
                value: "morning",
                label: "搭當天早上的火車",
                note: "07:00 發車，11:20 抵達。",
              },
              {
                value: "evening",
                label: "前一晚先搭火車過去",
                note: "需多訂一晚飯店住宿。",
              },
              { value: "plane", label: "搭當天早班飛機" },
            ],
          },
          {
            id: "hotel",
            question: "飯店需要具備哪些條件？",
            kind: "multiple",
            placeholder: "其他需求，例如健身房",
            options: [
              { value: "near", label: "走路就能到開會地點" },
              { value: "breakfast", label: "附早餐" },
              { value: "quiet", label: "安靜、方便工作的房間" },
            ],
          },
          {
            id: "wishes",
            question: "還有其他需要留意的地方嗎？",
            kind: "text",
            optional: true,
            placeholder: "例如：週五 15:00 前要回到臺北",
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        重來一次
      </Button>
    </div>
  );
}`,filled:`import { Questionnaire } from "./ui/questionnaire";

export function Filled() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "你要怎麼去臺東出差？",
          note: "會議於週四 13:00 開始。",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "搭當天早上的火車",
              note: "07:00 發車，11:20 抵達。",
            },
            {
              value: "evening",
              label: "前一晚先搭火車過去",
              note: "需多訂一晚飯店住宿。",
            },
            { value: "plane", label: "搭當天早班飛機" },
          ],
        },
        {
          id: "hotel",
          question: "飯店需要具備哪些條件？",
          kind: "multiple",
          placeholder: "其他需求，例如健身房",
          options: [
            { value: "near", label: "走路就能到開會地點" },
            { value: "breakfast", label: "附早餐" },
            { value: "quiet", label: "安靜、方便工作的房間" },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "一大早就開的健身房" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,earlier:`import { Questionnaire } from "./ui/questionnaire";

export function Earlier() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "你要怎麼去臺東出差？",
          note: "會議於週四 13:00 開始。",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "搭當天早上的火車",
              note: "07:00 發車，11:20 抵達。",
            },
            {
              value: "evening",
              label: "前一晚先搭火車過去",
              note: "需多訂一晚飯店住宿。",
            },
            { value: "plane", label: "搭當天早班飛機" },
          ],
        },
        {
          id: "hotel",
          question: "飯店需要具備哪些條件？",
          kind: "multiple",
          placeholder: "其他需求，例如健身房",
          options: [
            { value: "near", label: "走路就能到開會地點" },
            { value: "breakfast", label: "附早餐" },
            { value: "quiet", label: "安靜、方便工作的房間" },
          ],
        },
        {
          id: "wishes",
          question: "還有其他需要留意的地方嗎？",
          kind: "text",
          optional: true,
        },
      ]}
      answers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "一大早就開的健身房" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,"only-options":`import { Questionnaire } from "./ui/questionnaire";

export function OnlyOptions() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "terms",
          question: "要直接預訂這間飯店嗎？",
          note: "此專案房價預訂後無法退費。",
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: "同意條款並預訂" },
            { value: "no", label: "先不要訂" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,"answered-below":`import { useState } from "react";
import { Button } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

export function AnsweredBelow() {
  const [round, setRound] = useState(0);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState(
    "我改成線上參加了，不用幫我訂交通和住宿。",
  );
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 592,
        height: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setRound(round + 1);
          setClosed(false);
          setMessage("我改成線上參加了，不用幫我訂交通和住宿。");
        }}
      >
        重來一次
      </Button>
      <ChatThread
        style={{ alignSelf: "stretch" }}
        footer={
          <Composer
            value={message}
            onValueChange={setMessage}
            onSend={() => {
              setClosed(true);
              setMessage("");
            }}
          />
        }
      >
        <ChatThreadItem message="questions">
          <Questionnaire
            key={round}
            closed={closed}
            questions={[
              {
                id: "transport",
                question: "你要怎麼去臺東出差？",
                note: "會議於週四 13:00 開始。",
                kind: "single",
                options: [
                  {
                    value: "morning",
                    label: "搭當天早上的火車",
                    note: "07:00 發車，11:20 抵達。",
                  },
                  {
                    value: "evening",
                    label: "前一晚先搭火車過去",
                    note: "需多訂一晚飯店住宿。",
                  },
                  { value: "plane", label: "搭當天早班飛機" },
                ],
              },
            ]}
            onSubmit={(answers) => console.log(answers)}
          />
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`}};export{e as default};