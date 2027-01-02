import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Al as t,Au as n,Id as r,Ji as i,Wl as a,b as o,bd as s,cd as c,qi as l,y as u}from"./index-CiOPeR9O.js";import{t as d}from"./mic-CeShrIqt.js";import{t as f}from"./source-conflict-Bm05AOUq.js";var p=e(r(),1),m=n(),h={title:{ja:`情報の食い違い`,zh:`来源冲突`,en:`Source conflict`},group:`evidence`},g=i({ja:{basic:`2つの資料で内容が食い違うとき`,basicNote:`エージェントは勝手に片方を選びません。押して決めたあとも選び直せます。`,action:`該当箇所を再生するボタン`,locked:`確定後`,question:`参加人数は何名ですか？`,twelve:`12名`,fifteen:`15名`,list:`参加者名簿`,mail:`野村さんからのメール`,row:`14行目`,yesterday:`昨日`,listQuote:`合計12名、うち2名は菜食希望`,mailQuote:`大阪からの3名が加わって15名になりました。`,useTwelve:`12名で進める`,useFifteen:`15名で進める`,date:`納品日はいつですか？`,friday:`金曜日`,monday:`月曜日`,call:`電話での打ち合わせ`,note:`納品書`,page:`1ページ`,callQuote:`金曜日のうちにお届けできますよ。`,noteQuote:`納品日 3月8日（月）`,useFriday:`金曜日にする`,useMonday:`月曜日にする`,play:`02:15から再生`},zh:{basic:`两处来源说法不一`,basicNote:`Agent 不会替人取舍。点击即可选定，之后也能随时更改。`,action:`试听原声片段`,locked:`已锁定结果`,question:`一共来多少人？`,twelve:`12 人`,fifteen:`15 人`,list:`报名名单`,mail:`陈楠的邮件`,row:`第 14 行`,yesterday:`昨天`,listQuote:`合计：12 人（含 2 人素食）`,mailQuote:`加上深圳过来的三位同事，现在一共 15 人了。`,useTwelve:`按 12 人准备`,useFifteen:`按 15 人准备`,date:`哪天送货？`,friday:`周五`,monday:`周一`,call:`电话录音`,note:`送货单`,page:`第 1 页`,callQuote:`我们这周五就能送到。`,noteQuote:`送货日期：3 月 8 日（周一）`,useFriday:`以周五为准`,useMonday:`以周一为准`,play:`从 02:15 播放`},en:{basic:`Conflicting sources`,basicNote:`Neither source is picked automatically. Selecting one resolves the conflict and can be changed later.`,action:`Playing a source clip`,locked:`Locked choice`,question:`How many guests are coming?`,twelve:`12 guests`,fifteen:`15 guests`,list:`Guest list`,mail:`Email from Nora`,row:`Row 14`,yesterday:`Yesterday`,listQuote:`Total: 12, including two vegetarians`,mailQuote:`Counting the three from Boston, we’re at 15 now.`,useTwelve:`Plan for 12`,useFifteen:`Plan for 15`,date:`When is the delivery?`,friday:`Friday`,monday:`Monday`,call:`Phone call`,note:`Delivery slip`,page:`Page 1`,callQuote:`We can actually get it to you on Friday.`,noteQuote:`Delivery date: Monday, March 8`,useFriday:`Use Friday`,useMonday:`Use Monday`,play:`Play from 02:15`}},`source-conflict.texts`);function _(){let e=l(g),[t,n]=(0,p.useState)();return(0,m.jsx)(f,{style:{width:520},title:e.question,value:t,onValueChange:n,sources:[{value:`12`,label:e.twelve,icon:s,source:e.list,place:e.row,quote:e.listQuote,choose:e.useTwelve},{value:`15`,label:e.fifteen,icon:s,source:e.mail,place:e.yesterday,quote:e.mailQuote,choose:e.useFifteen}]})}function v(){let e=l(g),[n,r]=(0,p.useState)();return(0,m.jsx)(f,{style:{width:520},title:e.date,value:n,onValueChange:r,sources:[{value:`friday`,label:e.friday,icon:d,source:e.call,place:`02:15`,quote:e.callQuote,choose:e.useFriday,action:(0,m.jsx)(a,{label:e.play,size:`compact`,tone:`plain`,children:(0,m.jsx)(t,{icon:c,size:14})})},{value:`monday`,label:e.monday,icon:s,source:e.note,place:e.page,quote:e.noteQuote,choose:e.useMonday}]})}function y(){let e=l(g);return(0,m.jsx)(f,{style:{width:520},title:e.question,value:`15`,locked:!0,sources:[{value:`12`,label:e.twelve,icon:s,source:e.list,place:e.row,choose:e.useTwelve},{value:`15`,label:e.fifteen,icon:s,source:e.mail,place:e.yesterday,choose:e.useFifteen}]})}function b(){let e=l(g);return(0,m.jsxs)(o,{children:[(0,m.jsx)(u,{id:`undecided`,code:{ja:`import { FileText } from "lucide-react";
import { useState } from "react";
import { SourceConflict } from "./ui/source-conflict";

export function Undecided() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="参加人数は何名ですか？"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "12",
          label: "12名",
          icon: FileText,
          source: "参加者名簿",
          place: "14行目",
          quote: "合計12名、うち2名は菜食希望",
          choose: "12名で進める",
        },
        {
          value: "15",
          label: "15名",
          icon: FileText,
          source: "野村さんからのメール",
          place: "昨日",
          quote: "大阪からの3名が加わって15名になりました。",
          choose: "15名で進める",
        },
      ]}
    />
  );
}`,zh:`import { FileText } from "lucide-react";
import { useState } from "react";
import { SourceConflict } from "./ui/source-conflict";

export function Undecided() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="一共来多少人？"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "12",
          label: "12 人",
          icon: FileText,
          source: "报名名单",
          place: "第 14 行",
          quote: "合计：12 人（含 2 人素食）",
          choose: "按 12 人准备",
        },
        {
          value: "15",
          label: "15 人",
          icon: FileText,
          source: "陈楠的邮件",
          place: "昨天",
          quote: "加上深圳过来的三位同事，现在一共 15 人了。",
          choose: "按 15 人准备",
        },
      ]}
    />
  );
}`,en:`import { FileText } from "lucide-react";
import { useState } from "react";
import { SourceConflict } from "./ui/source-conflict";

export function Undecided() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="How many guests are coming?"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "12",
          label: "12 guests",
          icon: FileText,
          source: "Guest list",
          place: "Row 14",
          quote: "Total: 12, including two vegetarians",
          choose: "Plan for 12",
        },
        {
          value: "15",
          label: "15 guests",
          icon: FileText,
          source: "Email from Nora",
          place: "Yesterday",
          quote: "Counting the three from Boston, we’re at 15 now.",
          choose: "Plan for 15",
        },
      ]}
    />
  );
}`,key:`source-conflict.code.undecided`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:_}),(0,m.jsx)(u,{id:`with-moment`,code:{ja:`import { FileText, Mic, Play } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SourceConflict } from "./ui/source-conflict";

export function WithMoment() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="納品日はいつですか？"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "friday",
          label: "金曜日",
          icon: Mic,
          source: "電話での打ち合わせ",
          place: "02:15",
          quote: "金曜日のうちにお届けできますよ。",
          choose: "金曜日にする",
          action: (
            <IconButton label="02:15から再生" size="compact" tone="plain">
              <Icon icon={Play} size={14} />
            </IconButton>
          ),
        },
        {
          value: "monday",
          label: "月曜日",
          icon: FileText,
          source: "納品書",
          place: "1ページ",
          quote: "納品日 3月8日（月）",
          choose: "月曜日にする",
        },
      ]}
    />
  );
}`,zh:`import { FileText, Mic, Play } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SourceConflict } from "./ui/source-conflict";

export function WithMoment() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="哪天送货？"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "friday",
          label: "周五",
          icon: Mic,
          source: "电话录音",
          place: "02:15",
          quote: "我们这周五就能送到。",
          choose: "以周五为准",
          action: (
            <IconButton label="从 02:15 播放" size="compact" tone="plain">
              <Icon icon={Play} size={14} />
            </IconButton>
          ),
        },
        {
          value: "monday",
          label: "周一",
          icon: FileText,
          source: "送货单",
          place: "第 1 页",
          quote: "送货日期：3 月 8 日（周一）",
          choose: "以周一为准",
        },
      ]}
    />
  );
}`,en:`import { FileText, Mic, Play } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SourceConflict } from "./ui/source-conflict";

export function WithMoment() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="When is the delivery?"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "friday",
          label: "Friday",
          icon: Mic,
          source: "Phone call",
          place: "02:15",
          quote: "We can actually get it to you on Friday.",
          choose: "Use Friday",
          action: (
            <IconButton label="Play from 02:15" size="compact" tone="plain">
              <Icon icon={Play} size={14} />
            </IconButton>
          ),
        },
        {
          value: "monday",
          label: "Monday",
          icon: FileText,
          source: "Delivery slip",
          place: "Page 1",
          quote: "Delivery date: Monday, March 8",
          choose: "Use Monday",
        },
      ]}
    />
  );
}`,key:`source-conflict.code.with-moment`},needs:{parts:[],packages:[]},title:e.action,of:v}),(0,m.jsx)(u,{id:`decided`,code:{ja:`import { FileText } from "lucide-react";
import { SourceConflict } from "./ui/source-conflict";

export function Decided() {
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="参加人数は何名ですか？"
      value="15"
      locked
      sources={[
        {
          value: "12",
          label: "12名",
          icon: FileText,
          source: "参加者名簿",
          place: "14行目",
          choose: "12名で進める",
        },
        {
          value: "15",
          label: "15名",
          icon: FileText,
          source: "野村さんからのメール",
          place: "昨日",
          choose: "15名で進める",
        },
      ]}
    />
  );
}`,zh:`import { FileText } from "lucide-react";
import { SourceConflict } from "./ui/source-conflict";

export function Decided() {
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="一共来多少人？"
      value="15"
      locked
      sources={[
        {
          value: "12",
          label: "12 人",
          icon: FileText,
          source: "报名名单",
          place: "第 14 行",
          choose: "按 12 人准备",
        },
        {
          value: "15",
          label: "15 人",
          icon: FileText,
          source: "陈楠的邮件",
          place: "昨天",
          choose: "按 15 人准备",
        },
      ]}
    />
  );
}`,en:`import { FileText } from "lucide-react";
import { SourceConflict } from "./ui/source-conflict";

export function Decided() {
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="How many guests are coming?"
      value="15"
      locked
      sources={[
        {
          value: "12",
          label: "12 guests",
          icon: FileText,
          source: "Guest list",
          place: "Row 14",
          choose: "Plan for 12",
        },
        {
          value: "15",
          label: "15 guests",
          icon: FileText,
          source: "Email from Nora",
          place: "Yesterday",
          choose: "Plan for 15",
        },
      ]}
    />
  );
}`,key:`source-conflict.code.decided`},needs:{parts:[],packages:[]},title:e.locked,of:y})]})}export{b as default,h as meta,g as texts};