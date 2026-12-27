import { FileText, Mic, Play } from "lucide-react";
import { useState } from "react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { SourceConflict } from "../../registry/ui/source-conflict";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "情報の食い違い", zh: "来源冲突", en: "Source conflict" },
  group: "agents",
  order: 36,
};

export const texts = defineTexts({
  ja: {
    basic: "2つの資料で内容が食い違うとき",
    basicNote:
      "エージェントは勝手に片方を選びません。押して決めたあとも選び直せます。",
    action: "該当箇所を再生するボタン",
    locked: "確定後",
    question: "参加人数は何名ですか？",
    twelve: "12名",
    fifteen: "15名",
    list: "参加者名簿",
    mail: "野村さんからのメール",
    row: "14行目",
    yesterday: "昨日",
    listQuote: "合計12名、うち2名は菜食希望",
    mailQuote: "大阪からの3名が加わって15名になりました。",
    useTwelve: "12名で進める",
    useFifteen: "15名で進める",
    date: "納品日はいつですか？",
    friday: "金曜日",
    monday: "月曜日",
    call: "電話での打ち合わせ",
    note: "納品書",
    page: "1ページ",
    callQuote: "金曜日のうちにお届けできますよ。",
    noteQuote: "納品日 3月8日（月）",
    useFriday: "金曜日にする",
    useMonday: "月曜日にする",
    play: "02:15から再生",
  },
  zh: {
    basic: "两处来源说法不一",
    basicNote: "智能体不会替人取舍。点击即可选定，之后也能随时更改。",
    action: "试听原声片段",
    locked: "已锁定结果",
    question: "一共来多少人？",
    twelve: "12 人",
    fifteen: "15 人",
    list: "报名名单",
    mail: "陈楠的邮件",
    row: "第 14 行",
    yesterday: "昨天",
    listQuote: "合计：12 人（含 2 人素食）",
    mailQuote: "加上深圳过来的三位同事，现在一共 15 人了。",
    useTwelve: "按 12 人准备",
    useFifteen: "按 15 人准备",
    date: "哪天送货？",
    friday: "周五",
    monday: "周一",
    call: "电话录音",
    note: "送货单",
    page: "第 1 页",
    callQuote: "我们这周五就能送到。",
    noteQuote: "送货日期：3 月 8 日（周一）",
    useFriday: "以周五为准",
    useMonday: "以周一为准",
    play: "从 02:15 播放",
  },
  en: {
    basic: "Conflicting sources",
    basicNote:
      "Neither source is picked automatically. Selecting one resolves the conflict and can be changed later.",
    action: "Playing a source clip",
    locked: "Locked choice",
    question: "How many guests are coming?",
    twelve: "12 guests",
    fifteen: "15 guests",
    list: "Guest list",
    mail: "Email from Nora",
    row: "Row 14",
    yesterday: "Yesterday",
    listQuote: "Total: 12, including two vegetarians",
    mailQuote: "Counting the three from Boston, we’re at 15 now.",
    useTwelve: "Plan for 12",
    useFifteen: "Plan for 15",
    date: "When is the delivery?",
    friday: "Friday",
    monday: "Monday",
    call: "Phone call",
    note: "Delivery slip",
    page: "Page 1",
    callQuote: "We can actually get it to you on Friday.",
    noteQuote: "Delivery date: Monday, March 8",
    useFriday: "Use Friday",
    useMonday: "Use Monday",
    play: "Play from 02:15",
  },
});

function Undecided() {
  const t = useTexts(texts);
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title={t.question}
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "12",
          label: t.twelve,
          icon: FileText,
          source: t.list,
          place: t.row,
          quote: t.listQuote,
          choose: t.useTwelve,
        },
        {
          value: "15",
          label: t.fifteen,
          icon: FileText,
          source: t.mail,
          place: t.yesterday,
          quote: t.mailQuote,
          choose: t.useFifteen,
        },
      ]}
    />
  );
}

function WithMoment() {
  const t = useTexts(texts);
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title={t.date}
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "friday",
          label: t.friday,
          icon: Mic,
          source: t.call,
          place: "02:15",
          quote: t.callQuote,
          choose: t.useFriday,
          action: (
            <IconButton label={t.play} size="compact" tone="plain">
              <Icon icon={Play} size={14} />
            </IconButton>
          ),
        },
        {
          value: "monday",
          label: t.monday,
          icon: FileText,
          source: t.note,
          place: t.page,
          quote: t.noteQuote,
          choose: t.useMonday,
        },
      ]}
    />
  );
}

function Decided() {
  const t = useTexts(texts);
  return (
    <SourceConflict
      style={{ width: 520 }}
      title={t.question}
      value="15"
      locked
      sources={[
        {
          value: "12",
          label: t.twelve,
          icon: FileText,
          source: t.list,
          place: t.row,
          choose: t.useTwelve,
        },
        {
          value: "15",
          label: t.fifteen,
          icon: FileText,
          source: t.mail,
          place: t.yesterday,
          choose: t.useFifteen,
        },
      ]}
    />
  );
}

export default function SourceConflictDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Undecided} />
      <Example title={t.action} of={WithMoment} />
      <Example title={t.locked} of={Decided} />
    </Examples>
  );
}
