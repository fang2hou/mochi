var e={texts:{basic:`기본`,basicNote:`질문이 하나뿐이면 선택하는 즉시 검토 단계를 건너뛰고 바로 제출됩니다.`,multiple:`복수 선택`,text:`주관식 질문`,several:`다단계 질문`,severalNote:`질문이 여러 개면 하나씩 차례대로 묻고 전송 전에 검토 화면을 보여 줍니다.`,filled:`미리 채워진 답변`,filledNote:`이미 아는 내용은 defaultAnswers로 미리 채워 두어 검토 후 바로 제출하게 합니다.`,earlier:`이전 답변`,earlierNote:`저장된 답변을 answers로 전달하면 대화를 다시 열었을 때 답변 내용이 표시됩니다.`,only:`선택지만 표시`,onlyNote:`주어진 보기 중에서만 골라야 할 때는 직접 입력 행을 숨깁니다.`,closed:`채팅창에서 바로 답변`,closedNote:`사용자가 아래 메시지 입력창에 직접 답변을 보내면 질문 카드는 자동으로 닫힙니다.`,again:`다시 재생`,format:`어떤 형식의 보고서가 필요한가요?`,page:`한 페이지 요약본`,slides:`회의용 발표 자료`,full:`근거 자료를 포함한 상세 보고서`,transport:`부산에는 어떻게 이동하실 건가요?`,transportNote:`회의는 목요일 오후 1시에 시작해요.`,morning:`당일 오전 KTX`,morningNote:`오전 8시에 출발해 10시 40분에 도착해요.`,evening:`전날 저녁 KTX`,eveningNote:`호텔 1박이 추가돼요.`,plane:`당일 오전 항공편`,hotel:`숙소에 꼭 필요한 조건을 골라 주세요.`,hotelMore:`피트니스 센터 등 기타 요청 사항`,near:`회의 장소까지 도보 이동 가능`,breakfast:`조식 포함`,quiet:`업무 보기 좋은 조용한 객실`,wishes:`더 알려 주실 내용이 있나요?`,wishesExample:`예: 금요일 오후 3시 전에는 서울 도착`,terms:`이 호텔로 예약할까요?`,termsNote:`예약 후에는 환불이 불가능한 요금제예요.`,yes:`약관 동의 및 예약`,no:`예약하지 않음`,gym:`아침 일찍 여는 피트니스 센터`,message:`화상 참석으로 바뀌어서 출장 예약은 안 하셔도 돼요.`},code:{basic:`import { Questionnaire } from "./ui/questionnaire";

export function Basic() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: "어떤 형식의 보고서가 필요한가요?",
          kind: "single",
          options: [
            { value: "page", label: "한 페이지 요약본" },
            { value: "slides", label: "회의용 발표 자료" },
            { value: "full", label: "근거 자료를 포함한 상세 보고서" },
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
          question: "숙소에 꼭 필요한 조건을 골라 주세요.",
          kind: "multiple",
          placeholder: "피트니스 센터 등 기타 요청 사항",
          options: [
            { value: "near", label: "회의 장소까지 도보 이동 가능" },
            { value: "breakfast", label: "조식 포함" },
            { value: "quiet", label: "업무 보기 좋은 조용한 객실" },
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
          question: "더 알려 주실 내용이 있나요?",
          kind: "text",
          optional: true,
          placeholder: "예: 금요일 오후 3시 전에는 서울 도착",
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
            question: "부산에는 어떻게 이동하실 건가요?",
            note: "회의는 목요일 오후 1시에 시작해요.",
            kind: "single",
            options: [
              {
                value: "morning",
                label: "당일 오전 KTX",
                note: "오전 8시에 출발해 10시 40분에 도착해요.",
              },
              {
                value: "evening",
                label: "전날 저녁 KTX",
                note: "호텔 1박이 추가돼요.",
              },
              { value: "plane", label: "당일 오전 항공편" },
            ],
          },
          {
            id: "hotel",
            question: "숙소에 꼭 필요한 조건을 골라 주세요.",
            kind: "multiple",
            placeholder: "피트니스 센터 등 기타 요청 사항",
            options: [
              { value: "near", label: "회의 장소까지 도보 이동 가능" },
              { value: "breakfast", label: "조식 포함" },
              { value: "quiet", label: "업무 보기 좋은 조용한 객실" },
            ],
          },
          {
            id: "wishes",
            question: "더 알려 주실 내용이 있나요?",
            kind: "text",
            optional: true,
            placeholder: "예: 금요일 오후 3시 전에는 서울 도착",
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        다시 재생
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
          question: "부산에는 어떻게 이동하실 건가요?",
          note: "회의는 목요일 오후 1시에 시작해요.",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "당일 오전 KTX",
              note: "오전 8시에 출발해 10시 40분에 도착해요.",
            },
            {
              value: "evening",
              label: "전날 저녁 KTX",
              note: "호텔 1박이 추가돼요.",
            },
            { value: "plane", label: "당일 오전 항공편" },
          ],
        },
        {
          id: "hotel",
          question: "숙소에 꼭 필요한 조건을 골라 주세요.",
          kind: "multiple",
          placeholder: "피트니스 센터 등 기타 요청 사항",
          options: [
            { value: "near", label: "회의 장소까지 도보 이동 가능" },
            { value: "breakfast", label: "조식 포함" },
            { value: "quiet", label: "업무 보기 좋은 조용한 객실" },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: {
          chosen: ["near", "quiet"],
          text: "아침 일찍 여는 피트니스 센터",
        },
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
          question: "부산에는 어떻게 이동하실 건가요?",
          note: "회의는 목요일 오후 1시에 시작해요.",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "당일 오전 KTX",
              note: "오전 8시에 출발해 10시 40분에 도착해요.",
            },
            {
              value: "evening",
              label: "전날 저녁 KTX",
              note: "호텔 1박이 추가돼요.",
            },
            { value: "plane", label: "당일 오전 항공편" },
          ],
        },
        {
          id: "hotel",
          question: "숙소에 꼭 필요한 조건을 골라 주세요.",
          kind: "multiple",
          placeholder: "피트니스 센터 등 기타 요청 사항",
          options: [
            { value: "near", label: "회의 장소까지 도보 이동 가능" },
            { value: "breakfast", label: "조식 포함" },
            { value: "quiet", label: "업무 보기 좋은 조용한 객실" },
          ],
        },
        {
          id: "wishes",
          question: "더 알려 주실 내용이 있나요?",
          kind: "text",
          optional: true,
        },
      ]}
      answers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: {
          chosen: ["near", "quiet"],
          text: "아침 일찍 여는 피트니스 센터",
        },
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
          question: "이 호텔로 예약할까요?",
          note: "예약 후에는 환불이 불가능한 요금제예요.",
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: "약관 동의 및 예약" },
            { value: "no", label: "예약하지 않음" },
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
    "화상 참석으로 바뀌어서 출장 예약은 안 하셔도 돼요.",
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
          setMessage("화상 참석으로 바뀌어서 출장 예약은 안 하셔도 돼요.");
        }}
      >
        다시 재생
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
                question: "부산에는 어떻게 이동하실 건가요?",
                note: "회의는 목요일 오후 1시에 시작해요.",
                kind: "single",
                options: [
                  {
                    value: "morning",
                    label: "당일 오전 KTX",
                    note: "오전 8시에 출발해 10시 40분에 도착해요.",
                  },
                  {
                    value: "evening",
                    label: "전날 저녁 KTX",
                    note: "호텔 1박이 추가돼요.",
                  },
                  { value: "plane", label: "당일 오전 항공편" },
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