import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { ChatThread, ChatThreadItem } from "../../registry/ui/chat-thread";
import { Composer } from "../../registry/ui/composer";
import { Questionnaire } from "../../registry/ui/questionnaire";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "質問フォーム", zh: "追问表单", en: "Questionnaire" },
  group: "agents",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "質問が1問だけなら、確認画面を挟まずそのまま送信します。",
    multiple: "複数選択",
    text: "自由記述",
    several: "複数の質問",
    severalNote: "1問ずつ回答し、最後に一覧で確認してから送信します。",
    filled: "初期値あり",
    filledNote: "defaultAnswers を指定しておくと、確認するだけで送信できます。",
    earlier: "過去の回答",
    earlierNote:
      "保存した回答を answers に渡すと、会話を開き直したときに回答内容が表示されます。",
    only: "選択肢のみ",
    onlyNote: "定型の回答が必要な質問では、自由記述の入力欄を省けます。",
    closed: "入力欄からの回答",
    closedNote:
      "下のメッセージ入力欄から直接返信しても回答完了になり、フォームが閉じます。",
    again: "もう一度再生",
    format: "報告書はどの形式で作成しますか？",
    page: "1ページの要約",
    slides: "会議で映すスライド",
    full: "根拠まで載せた詳しい報告書",
    transport: "大阪までの移動はどうしますか？",
    transportNote: "会議は木曜の13時に始まります。",
    morning: "当日の朝の新幹線",
    morningNote: "8時30分発、11時には大阪に着きます。",
    evening: "前日の夜の新幹線",
    eveningNote: "ホテルにもう1泊します。",
    plane: "当日の朝の飛行機",
    hotel: "ホテルの希望条件はありますか？",
    hotelMore: "ほかの希望（例：大浴場がある）",
    near: "会議の場所から歩いて行ける",
    breakfast: "朝食が付いている",
    quiet: "部屋で落ち着いて仕事ができる",
    wishes: "ほかに伝えておきたいことはありますか？",
    wishesExample: "例：金曜の15時までに東京へ戻りたい",
    terms: "このホテルを予約してもよろしいですか？",
    termsNote: "予約後のキャンセルには宿泊費の全額がかかります。",
    yes: "条件に同意して予約する",
    no: "予約しない",
    gym: "大浴場がある",
    message:
      "オンライン参加になったので、出張の手配はキャンセルでお願いします。",
  },
  zh: {
    basic: "基本用法",
    basicNote: "只有一道问题时，选完直接提交，不进入汇总确认页。",
    multiple: "多选",
    text: "自由填写",
    several: "多个问题",
    severalNote: "按步骤依次选择，提交前可以统一检查和修改。",
    filled: "预设答案",
    filledNote: "Agent 已知的信息可预先填入，用户核对后直接提交。",
    earlier: "以往的回答",
    earlierNote: "把保存的回答传给 answers，重新打开对话时会直接显示回答汇总。",
    only: "固定选项",
    onlyNote: "需要明确二选一时，可关闭底部的自定义填写项。",
    closed: "直接输入回复",
    closedNote: "用户也可以直接在下方输入框回复，追问表单会自动收起。",
    again: "重新播放",
    format: "报告做成哪种形式？",
    page: "一页纸的摘要",
    slides: "开会时投影用的幻灯片",
    full: "附上依据的详细报告",
    transport: "这次去上海选哪种出行方式？",
    transportNote: "会议周四 13 点开始。",
    morning: "当天早上坐高铁",
    morningNote: "7 点发车，11 点半到上海。",
    evening: "前一天晚上坐高铁",
    eveningNote: "需要多住一晚酒店。",
    plane: "当天早上坐飞机",
    hotel: "对酒店有什么要求？",
    hotelMore: "其他要求，例如有健身房",
    near: "步行能到会场",
    breakfast: "含早餐",
    quiet: "房间安静，方便办公",
    wishes: "还有其他需要留意的要求吗？",
    wishesExample: "例如：周五 15 点前要回到北京",
    terms: "要预订这家酒店吗？",
    termsNote: "预订后若取消，需扣全额房费。",
    yes: "同意条款并预订",
    no: "不预订",
    gym: "有健身房",
    message: "我改为线上参会，出差不用安排了",
  },
  en: {
    basic: "Basic",
    basicNote:
      "A single-question prompt submits right away when answered, skipping the review step.",
    multiple: "Multiple selection",
    text: "Free-text question",
    several: "Multi-step",
    severalNote:
      "Multi-question prompts ask one question at a time and show a review screen before sending.",
    filled: "Pre-filled answers",
    filledNote:
      "Pre-fill known answers with defaultAnswers so the user only needs to review and submit.",
    earlier: "Earlier answers",
    earlierNote:
      "Pass saved answers to show their summary when a conversation is opened again.",
    only: "Options only",
    onlyNote:
      "Hide the custom-answer row when users have to pick from the listed choices.",
    closed: "Answered in chat",
    closedNote:
      "If the user replies in the composer below instead, the questionnaire resolves and closes.",
    again: "Play again",
    format: "What kind of report do you need?",
    page: "One-page summary",
    slides: "Slide deck for the meeting",
    full: "Full report with sources",
    transport: "How would you like to get to Boston?",
    transportNote: "The meeting starts at 1:00 PM on Thursday.",
    morning: "Morning train",
    morningNote: "Leaves at 7:00 AM and arrives at 11:20 AM.",
    evening: "Train the night before",
    eveningNote: "Adds one extra night at the hotel.",
    plane: "Morning flight",
    hotel: "What should the hotel have?",
    hotelMore: "Other requests, such as a gym",
    near: "Walking distance to the meeting",
    breakfast: "Breakfast included",
    quiet: "A quiet room to work in",
    wishes: "Is there anything else I should know?",
    wishesExample: "For example, back in New York by 3:00 PM on Friday",
    terms: "Should I book this hotel?",
    termsNote: "This rate is non-refundable once booked.",
    yes: "Agree to terms and book",
    no: "Don’t book",
    gym: "A gym that opens early",
    message: "I’m joining remotely now, so no need to book travel.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: t.format,
          kind: "single",
          options: [
            { value: "page", label: t.page },
            { value: "slides", label: t.slides },
            { value: "full", label: t.full },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function Multiple() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "hotel",
          question: t.hotel,
          kind: "multiple",
          placeholder: t.hotelMore,
          options: [
            { value: "near", label: t.near },
            { value: "breakfast", label: t.breakfast },
            { value: "quiet", label: t.quiet },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function OwnWords() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "wishes",
          question: t.wishes,
          kind: "text",
          optional: true,
          placeholder: t.wishesExample,
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function Several() {
  const t = useTexts(texts);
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
            question: t.transport,
            note: t.transportNote,
            kind: "single",
            options: [
              { value: "morning", label: t.morning, note: t.morningNote },
              { value: "evening", label: t.evening, note: t.eveningNote },
              { value: "plane", label: t.plane },
            ],
          },
          {
            id: "hotel",
            question: t.hotel,
            kind: "multiple",
            placeholder: t.hotelMore,
            options: [
              { value: "near", label: t.near },
              { value: "breakfast", label: t.breakfast },
              { value: "quiet", label: t.quiet },
            ],
          },
          {
            id: "wishes",
            question: t.wishes,
            kind: "text",
            optional: true,
            placeholder: t.wishesExample,
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        {t.again}
      </Button>
    </div>
  );
}

function Filled() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: t.transport,
          note: t.transportNote,
          kind: "single",
          options: [
            { value: "morning", label: t.morning, note: t.morningNote },
            { value: "evening", label: t.evening, note: t.eveningNote },
            { value: "plane", label: t.plane },
          ],
        },
        {
          id: "hotel",
          question: t.hotel,
          kind: "multiple",
          placeholder: t.hotelMore,
          options: [
            { value: "near", label: t.near },
            { value: "breakfast", label: t.breakfast },
            { value: "quiet", label: t.quiet },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: t.gym },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function Earlier() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: t.transport,
          note: t.transportNote,
          kind: "single",
          options: [
            { value: "morning", label: t.morning, note: t.morningNote },
            { value: "evening", label: t.evening, note: t.eveningNote },
            { value: "plane", label: t.plane },
          ],
        },
        {
          id: "hotel",
          question: t.hotel,
          kind: "multiple",
          placeholder: t.hotelMore,
          options: [
            { value: "near", label: t.near },
            { value: "breakfast", label: t.breakfast },
            { value: "quiet", label: t.quiet },
          ],
        },
        {
          id: "wishes",
          question: t.wishes,
          kind: "text",
          optional: true,
        },
      ]}
      answers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: t.gym },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function OnlyOptions() {
  const t = useTexts(texts);
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "terms",
          question: t.terms,
          note: t.termsNote,
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: t.yes },
            { value: "no", label: t.no },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}

function AnsweredBelow() {
  const t = useTexts(texts);
  const [round, setRound] = useState(0);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState(t.message);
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
          setMessage(t.message);
        }}
      >
        {t.again}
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
                question: t.transport,
                note: t.transportNote,
                kind: "single",
                options: [
                  { value: "morning", label: t.morning, note: t.morningNote },
                  { value: "evening", label: t.evening, note: t.eveningNote },
                  { value: "plane", label: t.plane },
                ],
              },
            ]}
            onSubmit={(answers) => console.log(answers)}
          />
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}

export default function QuestionnaireDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.multiple} of={Multiple} />
      <Example title={t.text} of={OwnWords} />
      <Example title={t.several} note={t.severalNote} of={Several} />
      <Example title={t.filled} note={t.filledNote} of={Filled} />
      <Example title={t.earlier} note={t.earlierNote} of={Earlier} />
      <Example title={t.only} note={t.onlyNote} of={OnlyOptions} />
      <Example title={t.closed} note={t.closedNote} of={AnsweredBelow} />
    </Examples>
  );
}
