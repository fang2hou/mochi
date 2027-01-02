import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Tn as t,Xi as n,Zi as r,b as i,du as a,qd as o,tu as s,x as c}from"./index-GCj3aPmc.js";import{n as l,t as u}from"./chat-thread-CuboYsjp.js";import{t as d}from"./questionnaire-CiaTBE52.js";var f=e(o(),1),p=a(),m={title:{ja:`質問フォーム`,zh:`追问表单`,en:`Questionnaire`},group:`agents`},h=r({ja:{basic:`基本`,basicNote:`質問が1問だけなら、確認画面を挟まずそのまま送信します。`,multiple:`複数選択`,text:`自由記述`,several:`複数の質問`,severalNote:`1問ずつ回答し、最後に一覧で確認してから送信します。`,filled:`初期値あり`,filledNote:`defaultAnswers を指定しておくと、確認するだけで送信できます。`,earlier:`過去の回答`,earlierNote:`保存した回答を answers に渡すと、会話を開き直したときに回答内容が表示されます。`,only:`選択肢のみ`,onlyNote:`定型の回答が必要な質問では、自由記述の入力欄を省けます。`,closed:`入力欄からの回答`,closedNote:`下のメッセージ入力欄から直接返信しても回答完了になり、フォームが閉じます。`,again:`もう一度再生`,format:`報告書はどの形式で作成しますか？`,page:`1ページの要約`,slides:`会議で映すスライド`,full:`根拠まで載せた詳しい報告書`,transport:`大阪までの移動はどうしますか？`,transportNote:`会議は木曜の13時に始まります。`,morning:`当日の朝の新幹線`,morningNote:`8時30分発、11時には大阪に着きます。`,evening:`前日の夜の新幹線`,eveningNote:`ホテルにもう1泊します。`,plane:`当日の朝の飛行機`,hotel:`ホテルの希望条件はありますか？`,hotelMore:`ほかの希望（例：大浴場がある）`,near:`会議の場所から歩いて行ける`,breakfast:`朝食が付いている`,quiet:`部屋で落ち着いて仕事ができる`,wishes:`ほかに伝えておきたいことはありますか？`,wishesExample:`例：金曜の15時までに東京へ戻りたい`,terms:`このホテルを予約してもよろしいですか？`,termsNote:`予約後のキャンセルには宿泊費の全額がかかります。`,yes:`条件に同意して予約する`,no:`予約しない`,gym:`大浴場がある`,message:`オンライン参加になったので、出張の手配はキャンセルでお願いします。`},zh:{basic:`基本用法`,basicNote:`只有一道问题时，选完直接提交，不进入汇总确认页。`,multiple:`多选`,text:`自由填写`,several:`多个问题`,severalNote:`按步骤依次选择，提交前可以统一检查和修改。`,filled:`预设答案`,filledNote:`Agent 已知的信息可预先填入，用户核对后直接提交。`,earlier:`以往的回答`,earlierNote:`把保存的回答传给 answers，重新打开对话时会直接显示回答汇总。`,only:`固定选项`,onlyNote:`需要明确二选一时，可关闭底部的自定义填写项。`,closed:`直接输入回复`,closedNote:`用户也可以直接在下方输入框回复，追问表单会自动收起。`,again:`重新播放`,format:`报告做成哪种形式？`,page:`一页纸的摘要`,slides:`开会时投影用的幻灯片`,full:`附上依据的详细报告`,transport:`这次去上海选哪种出行方式？`,transportNote:`会议周四 13 点开始。`,morning:`当天早上坐高铁`,morningNote:`7 点发车，11 点半到上海。`,evening:`前一天晚上坐高铁`,eveningNote:`需要多住一晚酒店。`,plane:`当天早上坐飞机`,hotel:`对酒店有什么要求？`,hotelMore:`其他要求，例如有健身房`,near:`步行能到会场`,breakfast:`含早餐`,quiet:`房间安静，方便办公`,wishes:`还有其他需要留意的要求吗？`,wishesExample:`例如：周五 15 点前要回到北京`,terms:`要预订这家酒店吗？`,termsNote:`预订后若取消，需扣全额房费。`,yes:`同意条款并预订`,no:`不预订`,gym:`有健身房`,message:`我改为线上参会，出差不用安排了`},en:{basic:`Basic`,basicNote:`A single-question prompt submits right away when answered, skipping the review step.`,multiple:`Multiple selection`,text:`Free-text question`,several:`Multi-step`,severalNote:`Multi-question prompts ask one question at a time and show a review screen before sending.`,filled:`Pre-filled answers`,filledNote:`Pre-fill known answers with defaultAnswers so the user only needs to review and submit.`,earlier:`Earlier answers`,earlierNote:`Pass saved answers to show their summary when a conversation is opened again.`,only:`Options only`,onlyNote:`Hide the custom-answer row when users have to pick from the listed choices.`,closed:`Answered in chat`,closedNote:`If the user replies in the composer below instead, the questionnaire resolves and closes.`,again:`Play again`,format:`What kind of report do you need?`,page:`One-page summary`,slides:`Slide deck for the meeting`,full:`Full report with sources`,transport:`How would you like to get to Boston?`,transportNote:`The meeting starts at 1:00 PM on Thursday.`,morning:`Morning train`,morningNote:`Leaves at 7:00 AM and arrives at 11:20 AM.`,evening:`Train the night before`,eveningNote:`Adds one extra night at the hotel.`,plane:`Morning flight`,hotel:`What should the hotel have?`,hotelMore:`Other requests, such as a gym`,near:`Walking distance to the meeting`,breakfast:`Breakfast included`,quiet:`A quiet room to work in`,wishes:`Is there anything else I should know?`,wishesExample:`For example, back in New York by 3:00 PM on Friday`,terms:`Should I book this hotel?`,termsNote:`This rate is non-refundable once booked.`,yes:`Agree to terms and book`,no:`Don’t book`,gym:`A gym that opens early`,message:`I’m joining remotely now, so no need to book travel.`}},`questionnaire.texts`);function g(){let e=n(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`format`,question:e.format,kind:`single`,options:[{value:`page`,label:e.page},{value:`slides`,label:e.slides},{value:`full`,label:e.full}]}],onSubmit:e=>console.log(e)})}function _(){let e=n(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`hotel`,question:e.hotel,kind:`multiple`,placeholder:e.hotelMore,options:[{value:`near`,label:e.near},{value:`breakfast`,label:e.breakfast},{value:`quiet`,label:e.quiet}]}],onSubmit:e=>console.log(e)})}function v(){let e=n(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`wishes`,question:e.wishes,kind:`text`,optional:!0,placeholder:e.wishesExample}],onSubmit:e=>console.log(e)})}function y(){let e=n(h),[t,r]=(0,f.useState)(0);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,p.jsx)(d,{style:{justifySelf:`stretch`},questions:[{id:`transport`,question:e.transport,note:e.transportNote,kind:`single`,options:[{value:`morning`,label:e.morning,note:e.morningNote},{value:`evening`,label:e.evening,note:e.eveningNote},{value:`plane`,label:e.plane}]},{id:`hotel`,question:e.hotel,kind:`multiple`,placeholder:e.hotelMore,options:[{value:`near`,label:e.near},{value:`breakfast`,label:e.breakfast},{value:`quiet`,label:e.quiet}]},{id:`wishes`,question:e.wishes,kind:`text`,optional:!0,placeholder:e.wishesExample}],onSubmit:e=>console.log(e)},t),(0,p.jsx)(s,{tone:`quiet`,size:`compact`,onClick:()=>r(t+1),children:e.again})]})}function b(){let e=n(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`transport`,question:e.transport,note:e.transportNote,kind:`single`,options:[{value:`morning`,label:e.morning,note:e.morningNote},{value:`evening`,label:e.evening,note:e.eveningNote},{value:`plane`,label:e.plane}]},{id:`hotel`,question:e.hotel,kind:`multiple`,placeholder:e.hotelMore,options:[{value:`near`,label:e.near},{value:`breakfast`,label:e.breakfast},{value:`quiet`,label:e.quiet}]}],defaultAnswers:{transport:{chosen:[`evening`],text:``},hotel:{chosen:[`near`,`quiet`],text:e.gym}},onSubmit:e=>console.log(e)})}function x(){let e=n(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`transport`,question:e.transport,note:e.transportNote,kind:`single`,options:[{value:`morning`,label:e.morning,note:e.morningNote},{value:`evening`,label:e.evening,note:e.eveningNote},{value:`plane`,label:e.plane}]},{id:`hotel`,question:e.hotel,kind:`multiple`,placeholder:e.hotelMore,options:[{value:`near`,label:e.near},{value:`breakfast`,label:e.breakfast},{value:`quiet`,label:e.quiet}]},{id:`wishes`,question:e.wishes,kind:`text`,optional:!0}],answers:{transport:{chosen:[`evening`],text:``},hotel:{chosen:[`near`,`quiet`],text:e.gym}},onSubmit:e=>console.log(e)})}function S(){let e=n(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`terms`,question:e.terms,note:e.termsNote,kind:`single`,onlyOptions:!0,options:[{value:`yes`,label:e.yes},{value:`no`,label:e.no}]}],onSubmit:e=>console.log(e)})}function C(){let e=n(h),[r,i]=(0,f.useState)(0),[a,o]=(0,f.useState)(!1),[c,m]=(0,f.useState)(e.message);return(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,width:592,height:560},children:[(0,p.jsx)(s,{tone:`quiet`,size:`compact`,onClick:()=>{i(r+1),o(!1),m(e.message)},children:e.again}),(0,p.jsx)(u,{style:{alignSelf:`stretch`},footer:(0,p.jsx)(t,{value:c,onValueChange:m,onSend:()=>{o(!0),m(``)}}),children:(0,p.jsx)(l,{message:`questions`,children:(0,p.jsx)(d,{closed:a,questions:[{id:`transport`,question:e.transport,note:e.transportNote,kind:`single`,options:[{value:`morning`,label:e.morning,note:e.morningNote},{value:`evening`,label:e.evening,note:e.eveningNote},{value:`plane`,label:e.plane}]}],onSubmit:e=>console.log(e)},r)})})]})}function w(){let e=n(h);return(0,p.jsxs)(c,{children:[(0,p.jsx)(i,{id:`basic`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function Basic() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: "報告書はどの形式で作成しますか？",
          kind: "single",
          options: [
            { value: "page", label: "1ページの要約" },
            { value: "slides", label: "会議で映すスライド" },
            { value: "full", label: "根拠まで載せた詳しい報告書" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function Basic() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: "报告做成哪种形式？",
          kind: "single",
          options: [
            { value: "page", label: "一页纸的摘要" },
            { value: "slides", label: "开会时投影用的幻灯片" },
            { value: "full", label: "附上依据的详细报告" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function Basic() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: "What kind of report do you need?",
          kind: "single",
          options: [
            { value: "page", label: "One-page summary" },
            { value: "slides", label: "Slide deck for the meeting" },
            { value: "full", label: "Full report with sources" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,key:`questionnaire.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:g}),(0,p.jsx)(i,{id:`multiple`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function Multiple() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "hotel",
          question: "ホテルの希望条件はありますか？",
          kind: "multiple",
          placeholder: "ほかの希望（例：大浴場がある）",
          options: [
            { value: "near", label: "会議の場所から歩いて行ける" },
            { value: "breakfast", label: "朝食が付いている" },
            { value: "quiet", label: "部屋で落ち着いて仕事ができる" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function Multiple() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "hotel",
          question: "对酒店有什么要求？",
          kind: "multiple",
          placeholder: "其他要求，例如有健身房",
          options: [
            { value: "near", label: "步行能到会场" },
            { value: "breakfast", label: "含早餐" },
            { value: "quiet", label: "房间安静，方便办公" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function Multiple() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "hotel",
          question: "What should the hotel have?",
          kind: "multiple",
          placeholder: "Other requests, such as a gym",
          options: [
            { value: "near", label: "Walking distance to the meeting" },
            { value: "breakfast", label: "Breakfast included" },
            { value: "quiet", label: "A quiet room to work in" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,key:`questionnaire.code.multiple`},needs:{parts:[],packages:[]},title:e.multiple,of:_}),(0,p.jsx)(i,{id:`own-words`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function OwnWords() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "wishes",
          question: "ほかに伝えておきたいことはありますか？",
          kind: "text",
          optional: true,
          placeholder: "例：金曜の15時までに東京へ戻りたい",
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function OwnWords() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "wishes",
          question: "还有其他需要留意的要求吗？",
          kind: "text",
          optional: true,
          placeholder: "例如：周五 15 点前要回到北京",
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function OwnWords() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "wishes",
          question: "Is there anything else I should know?",
          kind: "text",
          optional: true,
          placeholder: "For example, back in New York by 3:00 PM on Friday",
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,key:`questionnaire.code.own-words`},needs:{parts:[],packages:[]},title:e.text,of:v}),(0,p.jsx)(i,{id:`several`,code:{ja:`import { useState } from "react";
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
            question: "大阪までの移動はどうしますか？",
            note: "会議は木曜の13時に始まります。",
            kind: "single",
            options: [
              {
                value: "morning",
                label: "当日の朝の新幹線",
                note: "8時30分発、11時には大阪に着きます。",
              },
              {
                value: "evening",
                label: "前日の夜の新幹線",
                note: "ホテルにもう1泊します。",
              },
              { value: "plane", label: "当日の朝の飛行機" },
            ],
          },
          {
            id: "hotel",
            question: "ホテルの希望条件はありますか？",
            kind: "multiple",
            placeholder: "ほかの希望（例：大浴場がある）",
            options: [
              { value: "near", label: "会議の場所から歩いて行ける" },
              { value: "breakfast", label: "朝食が付いている" },
              { value: "quiet", label: "部屋で落ち着いて仕事ができる" },
            ],
          },
          {
            id: "wishes",
            question: "ほかに伝えておきたいことはありますか？",
            kind: "text",
            optional: true,
            placeholder: "例：金曜の15時までに東京へ戻りたい",
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        もう一度再生
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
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
            question: "这次去上海选哪种出行方式？",
            note: "会议周四 13 点开始。",
            kind: "single",
            options: [
              {
                value: "morning",
                label: "当天早上坐高铁",
                note: "7 点发车，11 点半到上海。",
              },
              {
                value: "evening",
                label: "前一天晚上坐高铁",
                note: "需要多住一晚酒店。",
              },
              { value: "plane", label: "当天早上坐飞机" },
            ],
          },
          {
            id: "hotel",
            question: "对酒店有什么要求？",
            kind: "multiple",
            placeholder: "其他要求，例如有健身房",
            options: [
              { value: "near", label: "步行能到会场" },
              { value: "breakfast", label: "含早餐" },
              { value: "quiet", label: "房间安静，方便办公" },
            ],
          },
          {
            id: "wishes",
            question: "还有其他需要留意的要求吗？",
            kind: "text",
            optional: true,
            placeholder: "例如：周五 15 点前要回到北京",
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        重新播放
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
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
            question: "How would you like to get to Boston?",
            note: "The meeting starts at 1:00 PM on Thursday.",
            kind: "single",
            options: [
              {
                value: "morning",
                label: "Morning train",
                note: "Leaves at 7:00 AM and arrives at 11:20 AM.",
              },
              {
                value: "evening",
                label: "Train the night before",
                note: "Adds one extra night at the hotel.",
              },
              { value: "plane", label: "Morning flight" },
            ],
          },
          {
            id: "hotel",
            question: "What should the hotel have?",
            kind: "multiple",
            placeholder: "Other requests, such as a gym",
            options: [
              { value: "near", label: "Walking distance to the meeting" },
              { value: "breakfast", label: "Breakfast included" },
              { value: "quiet", label: "A quiet room to work in" },
            ],
          },
          {
            id: "wishes",
            question: "Is there anything else I should know?",
            kind: "text",
            optional: true,
            placeholder: "For example, back in New York by 3:00 PM on Friday",
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        Play again
      </Button>
    </div>
  );
}`,key:`questionnaire.code.several`},needs:{parts:[],packages:[]},title:e.several,note:e.severalNote,of:y}),(0,p.jsx)(i,{id:`filled`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function Filled() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "大阪までの移動はどうしますか？",
          note: "会議は木曜の13時に始まります。",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "当日の朝の新幹線",
              note: "8時30分発、11時には大阪に着きます。",
            },
            {
              value: "evening",
              label: "前日の夜の新幹線",
              note: "ホテルにもう1泊します。",
            },
            { value: "plane", label: "当日の朝の飛行機" },
          ],
        },
        {
          id: "hotel",
          question: "ホテルの希望条件はありますか？",
          kind: "multiple",
          placeholder: "ほかの希望（例：大浴場がある）",
          options: [
            { value: "near", label: "会議の場所から歩いて行ける" },
            { value: "breakfast", label: "朝食が付いている" },
            { value: "quiet", label: "部屋で落ち着いて仕事ができる" },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "大浴場がある" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function Filled() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "这次去上海选哪种出行方式？",
          note: "会议周四 13 点开始。",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "当天早上坐高铁",
              note: "7 点发车，11 点半到上海。",
            },
            {
              value: "evening",
              label: "前一天晚上坐高铁",
              note: "需要多住一晚酒店。",
            },
            { value: "plane", label: "当天早上坐飞机" },
          ],
        },
        {
          id: "hotel",
          question: "对酒店有什么要求？",
          kind: "multiple",
          placeholder: "其他要求，例如有健身房",
          options: [
            { value: "near", label: "步行能到会场" },
            { value: "breakfast", label: "含早餐" },
            { value: "quiet", label: "房间安静，方便办公" },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "有健身房" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function Filled() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "How would you like to get to Boston?",
          note: "The meeting starts at 1:00 PM on Thursday.",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "Morning train",
              note: "Leaves at 7:00 AM and arrives at 11:20 AM.",
            },
            {
              value: "evening",
              label: "Train the night before",
              note: "Adds one extra night at the hotel.",
            },
            { value: "plane", label: "Morning flight" },
          ],
        },
        {
          id: "hotel",
          question: "What should the hotel have?",
          kind: "multiple",
          placeholder: "Other requests, such as a gym",
          options: [
            { value: "near", label: "Walking distance to the meeting" },
            { value: "breakfast", label: "Breakfast included" },
            { value: "quiet", label: "A quiet room to work in" },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "A gym that opens early" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,key:`questionnaire.code.filled`},needs:{parts:[],packages:[]},title:e.filled,note:e.filledNote,of:b}),(0,p.jsx)(i,{id:`earlier`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function Earlier() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "大阪までの移動はどうしますか？",
          note: "会議は木曜の13時に始まります。",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "当日の朝の新幹線",
              note: "8時30分発、11時には大阪に着きます。",
            },
            {
              value: "evening",
              label: "前日の夜の新幹線",
              note: "ホテルにもう1泊します。",
            },
            { value: "plane", label: "当日の朝の飛行機" },
          ],
        },
        {
          id: "hotel",
          question: "ホテルの希望条件はありますか？",
          kind: "multiple",
          placeholder: "ほかの希望（例：大浴場がある）",
          options: [
            { value: "near", label: "会議の場所から歩いて行ける" },
            { value: "breakfast", label: "朝食が付いている" },
            { value: "quiet", label: "部屋で落ち着いて仕事ができる" },
          ],
        },
        {
          id: "wishes",
          question: "ほかに伝えておきたいことはありますか？",
          kind: "text",
          optional: true,
        },
      ]}
      answers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "大浴場がある" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function Earlier() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "这次去上海选哪种出行方式？",
          note: "会议周四 13 点开始。",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "当天早上坐高铁",
              note: "7 点发车，11 点半到上海。",
            },
            {
              value: "evening",
              label: "前一天晚上坐高铁",
              note: "需要多住一晚酒店。",
            },
            { value: "plane", label: "当天早上坐飞机" },
          ],
        },
        {
          id: "hotel",
          question: "对酒店有什么要求？",
          kind: "multiple",
          placeholder: "其他要求，例如有健身房",
          options: [
            { value: "near", label: "步行能到会场" },
            { value: "breakfast", label: "含早餐" },
            { value: "quiet", label: "房间安静，方便办公" },
          ],
        },
        {
          id: "wishes",
          question: "还有其他需要留意的要求吗？",
          kind: "text",
          optional: true,
        },
      ]}
      answers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "有健身房" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function Earlier() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "How would you like to get to Boston?",
          note: "The meeting starts at 1:00 PM on Thursday.",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "Morning train",
              note: "Leaves at 7:00 AM and arrives at 11:20 AM.",
            },
            {
              value: "evening",
              label: "Train the night before",
              note: "Adds one extra night at the hotel.",
            },
            { value: "plane", label: "Morning flight" },
          ],
        },
        {
          id: "hotel",
          question: "What should the hotel have?",
          kind: "multiple",
          placeholder: "Other requests, such as a gym",
          options: [
            { value: "near", label: "Walking distance to the meeting" },
            { value: "breakfast", label: "Breakfast included" },
            { value: "quiet", label: "A quiet room to work in" },
          ],
        },
        {
          id: "wishes",
          question: "Is there anything else I should know?",
          kind: "text",
          optional: true,
        },
      ]}
      answers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "A gym that opens early" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,key:`questionnaire.code.earlier`},needs:{parts:[],packages:[]},title:e.earlier,note:e.earlierNote,of:x}),(0,p.jsx)(i,{id:`only-options`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function OnlyOptions() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "terms",
          question: "このホテルを予約してもよろしいですか？",
          note: "予約後のキャンセルには宿泊費の全額がかかります。",
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: "条件に同意して予約する" },
            { value: "no", label: "予約しない" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function OnlyOptions() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "terms",
          question: "要预订这家酒店吗？",
          note: "预订后若取消，需扣全额房费。",
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: "同意条款并预订" },
            { value: "no", label: "不预订" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function OnlyOptions() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "terms",
          question: "Should I book this hotel?",
          note: "This rate is non-refundable once booked.",
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: "Agree to terms and book" },
            { value: "no", label: "Don’t book" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,key:`questionnaire.code.only-options`},needs:{parts:[],packages:[]},title:e.only,note:e.onlyNote,of:S}),(0,p.jsx)(i,{id:`answered-below`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

export function AnsweredBelow() {
  const [round, setRound] = useState(0);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState(
    "オンライン参加になったので、出張の手配はキャンセルでお願いします。",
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
          setMessage(
            "オンライン参加になったので、出張の手配はキャンセルでお願いします。",
          );
        }}
      >
        もう一度再生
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
                question: "大阪までの移動はどうしますか？",
                note: "会議は木曜の13時に始まります。",
                kind: "single",
                options: [
                  {
                    value: "morning",
                    label: "当日の朝の新幹線",
                    note: "8時30分発、11時には大阪に着きます。",
                  },
                  {
                    value: "evening",
                    label: "前日の夜の新幹線",
                    note: "ホテルにもう1泊します。",
                  },
                  { value: "plane", label: "当日の朝の飛行機" },
                ],
              },
            ]}
            onSubmit={(answers) => console.log(answers)}
          />
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

export function AnsweredBelow() {
  const [round, setRound] = useState(0);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState("我改为线上参会，出差不用安排了");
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
          setMessage("我改为线上参会，出差不用安排了");
        }}
      >
        重新播放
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
                question: "这次去上海选哪种出行方式？",
                note: "会议周四 13 点开始。",
                kind: "single",
                options: [
                  {
                    value: "morning",
                    label: "当天早上坐高铁",
                    note: "7 点发车，11 点半到上海。",
                  },
                  {
                    value: "evening",
                    label: "前一天晚上坐高铁",
                    note: "需要多住一晚酒店。",
                  },
                  { value: "plane", label: "当天早上坐飞机" },
                ],
              },
            ]}
            onSubmit={(answers) => console.log(answers)}
          />
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

export function AnsweredBelow() {
  const [round, setRound] = useState(0);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState(
    "I’m joining remotely now, so no need to book travel.",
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
          setMessage("I’m joining remotely now, so no need to book travel.");
        }}
      >
        Play again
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
                question: "How would you like to get to Boston?",
                note: "The meeting starts at 1:00 PM on Thursday.",
                kind: "single",
                options: [
                  {
                    value: "morning",
                    label: "Morning train",
                    note: "Leaves at 7:00 AM and arrives at 11:20 AM.",
                  },
                  {
                    value: "evening",
                    label: "Train the night before",
                    note: "Adds one extra night at the hotel.",
                  },
                  { value: "plane", label: "Morning flight" },
                ],
              },
            ]}
            onSubmit={(answers) => console.log(answers)}
          />
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,key:`questionnaire.code.answered-below`},needs:{parts:[`chat-thread`,`composer`],packages:[]},title:e.closed,note:e.closedNote,of:C})]})}export{w as default,m as meta,h as texts};