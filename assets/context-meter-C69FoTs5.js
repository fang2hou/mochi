import{t as e}from"./context-meter-Ad2YIpzC.js";import{Ji as t,Yi as n,b as r,lu as i,x as a}from"./index-CdAl2mnB.js";var o=i(),s={title:{ja:`コンテキスト使用量`,zh:`上下文用量`,en:`Context meter`},group:`conversation`},c=n({ja:{statesNote:`ホバーまたはクリックで内訳が開き、80%でオレンジ、95%で赤に変わります。`,enough:`通常状態`,low:`残りわずか`,full:`上限間近`,conversation:`これまでの会話`,files:`添付ファイル`,instructions:`システムプロンプト`,lowNote:`使い終わったファイルを外すと、会話を長く続けられます。`,fullNote:`この例では、次の返信からアプリが以前のメッセージを要約します。原文を残したい場合は、必要な箇所を新しいチャットにコピーしてください。`},zh:{statesNote:`悬停或点击查看明细，满 80% 变橙色，满 95% 变红色。`,enough:`用量充足`,low:`接近上限`,full:`即将用满`,conversation:`历史对话`,files:`附件`,instructions:`预设指令`,lowNote:`移除不需要的附件，可腾出更多对话空间。`,fullNote:`此示例假定应用从下一次回复起总结早期消息。需要保留原文时，请把相关内容复制到新对话。`},en:{statesNote:`Hover or press the ring for a token breakdown. It turns amber at 80% and red at 95%.`,enough:`Context usage`,low:`Approaching limit`,full:`Almost full`,conversation:`Conversation history`,files:`Attachments`,instructions:`System instructions`,lowNote:`Remove unused files to keep the conversation going longer.`,fullNote:`In this example, the app summarizes older messages starting with the next reply. If you need the exact wording, copy the original text into a new chat.`}},`context-meter.texts`);function l(){let n=t(c);return(0,o.jsx)(e,{align:`start`,used:84e3,limit:2e5,parts:[[n.conversation,46e3],[n.files,32e3],[n.instructions,6e3]]})}function u(){let n=t(c);return(0,o.jsx)(e,{align:`start`,used:168e3,limit:2e5,parts:[[n.conversation,71e3],[n.files,91e3],[n.instructions,6e3]],note:n.lowNote})}function d(){let n=t(c);return(0,o.jsx)(e,{align:`start`,used:194e3,limit:2e5,parts:[[n.conversation,97e3],[n.files,91e3],[n.instructions,6e3]],note:n.fullNote})}function f(){let e=t(c);return(0,o.jsxs)(a,{children:[(0,o.jsx)(r,{id:`basic`,code:{ja:`import { ContextMeter } from "./ui/context-meter";

export function Basic() {
  return (
    <ContextMeter
      align="start"
      used={84_000}
      limit={200_000}
      parts={[
        ["これまでの会話", 46_000],
        ["添付ファイル", 32_000],
        ["システムプロンプト", 6000],
      ]}
    />
  );
}`,zh:`import { ContextMeter } from "./ui/context-meter";

export function Basic() {
  return (
    <ContextMeter
      align="start"
      used={84_000}
      limit={200_000}
      parts={[
        ["历史对话", 46_000],
        ["附件", 32_000],
        ["预设指令", 6000],
      ]}
    />
  );
}`,en:`import { ContextMeter } from "./ui/context-meter";

export function Basic() {
  return (
    <ContextMeter
      align="start"
      used={84_000}
      limit={200_000}
      parts={[
        ["Conversation history", 46_000],
        ["Attachments", 32_000],
        ["System instructions", 6000],
      ]}
    />
  );
}`,key:`context-meter.code.basic`},needs:{parts:[],packages:[]},title:e.enough,note:e.statesNote,of:l}),(0,o.jsx)(r,{id:`almost-used`,code:{ja:`import { ContextMeter } from "./ui/context-meter";

export function AlmostUsed() {
  return (
    <ContextMeter
      align="start"
      used={168_000}
      limit={200_000}
      parts={[
        ["これまでの会話", 71_000],
        ["添付ファイル", 91_000],
        ["システムプロンプト", 6000],
      ]}
      note="使い終わったファイルを外すと、会話を長く続けられます。"
    />
  );
}`,zh:`import { ContextMeter } from "./ui/context-meter";

export function AlmostUsed() {
  return (
    <ContextMeter
      align="start"
      used={168_000}
      limit={200_000}
      parts={[
        ["历史对话", 71_000],
        ["附件", 91_000],
        ["预设指令", 6000],
      ]}
      note="移除不需要的附件，可腾出更多对话空间。"
    />
  );
}`,en:`import { ContextMeter } from "./ui/context-meter";

export function AlmostUsed() {
  return (
    <ContextMeter
      align="start"
      used={168_000}
      limit={200_000}
      parts={[
        ["Conversation history", 71_000],
        ["Attachments", 91_000],
        ["System instructions", 6000],
      ]}
      note="Remove unused files to keep the conversation going longer."
    />
  );
}`,key:`context-meter.code.almost-used`},needs:{parts:[],packages:[]},title:e.low,of:u}),(0,o.jsx)(r,{id:`full`,code:{ja:`import { ContextMeter } from "./ui/context-meter";

export function Full() {
  return (
    <ContextMeter
      align="start"
      used={194_000}
      limit={200_000}
      parts={[
        ["これまでの会話", 97_000],
        ["添付ファイル", 91_000],
        ["システムプロンプト", 6000],
      ]}
      note="この例では、次の返信からアプリが以前のメッセージを要約します。原文を残したい場合は、必要な箇所を新しいチャットにコピーしてください。"
    />
  );
}`,zh:`import { ContextMeter } from "./ui/context-meter";

export function Full() {
  return (
    <ContextMeter
      align="start"
      used={194_000}
      limit={200_000}
      parts={[
        ["历史对话", 97_000],
        ["附件", 91_000],
        ["预设指令", 6000],
      ]}
      note="此示例假定应用从下一次回复起总结早期消息。需要保留原文时，请把相关内容复制到新对话。"
    />
  );
}`,en:`import { ContextMeter } from "./ui/context-meter";

export function Full() {
  return (
    <ContextMeter
      align="start"
      used={194_000}
      limit={200_000}
      parts={[
        ["Conversation history", 97_000],
        ["Attachments", 91_000],
        ["System instructions", 6000],
      ]}
      note="In this example, the app summarizes older messages starting with the next reply. If you need the exact wording, copy the original text into a new chat."
    />
  );
}`,key:`context-meter.code.full`},needs:{parts:[],packages:[]},title:e.full,of:d})]})}export{f as default,s as meta,c as texts};