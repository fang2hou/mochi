import { BarChart } from "../../registry/ui/chart";
import { CodeBlock } from "../../registry/ui/code-block";
import { Message, MessageContent } from "../../registry/ui/message";
import { Prose, ProseCitations, ProseTable } from "../../registry/ui/prose";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "文章", zh: "正文排版", en: "Prose" },
  group: "text",
};

export const texts = defineTexts({
  ja: {
    article: "記事",
    articleNote:
      "素の HTML 要素に Prose がスタイルを当てるため、Markdown の変換結果にクラスを付ける必要はありません。",
    answer: "チャットの回答",
    answerNote: 'MessageContent は size="compact" と同じ見た目になります。',
    blocks: "表とコード",
    blocksNote:
      "幅の広い表が収まらない場所では、ProseTable が横スクロールします。",
    notes: "脚注",
    notesNote:
      "番号を押すと該当する脚注へ移動して強調され、矢印で元の位置に戻ります。",
    sizes: "サイズ",
    title: "時間どおりに終わる会議",
    lead: "会議が長引く一番の理由は、何を決める場なのかが決まっていないことです。",
    h1: "招集する前にゴールを決める",
    p1: "会議のあとで何が変わっていればよいかを一文で書きます。書けないなら、会議ではなくメッセージを送りましょう。",
    listTitle: "招待に必ず書くこと",
    points: ["何を決めるか", "誰が決めるか", "事前に読んでおく資料"],
    quote:
      "週次の定例を60分から20分に減らしましたが、困った人は一人もいません。",
    quoteBy: "佐伯 美咲、業務推進部長",
    h2: "いちばん難しい議題から始める",
    p2Start: "最初の10分間は",
    p2Strong: "全員の頭がいちばん冴えている時間",
    p2End:
      "なので、全員で考えるべき問いを最初に置きます。2人だけで済む話は、他のメンバーが退席してからにします。",
    steps: [
      "未解決の問いを言葉にする。",
      "全員が一言ずつ意見を述べる。",
      "決まったことを担当者と日付を添えて記録する。",
    ],
    figure: "週次定例の平均時間（分）",
    months: ["1月", "2月", "3月"],
    answerStart: "来週は",
    answerStrong: "空いている午後が3回",
    answerEnd: "あります。全員の都合がいちばん合うのは火曜日です。",
    answerPoints: [
      "火曜 14時から16時、6名全員が空いています",
      "木曜 15時から17時、1名が不在です",
    ],
    answerLast: "火曜日で会議室を予約しましょうか？",
    tableIntro: "プランごとに上限が異なります。",
    plan: "プラン",
    people: "メンバー数",
    storage: "ストレージ",
    price: "月額",
    plans: ["スターター", "チーム", "カンパニー"],
    counts: ["5", "50", "無制限"],
    space: ["10GB", "200GB", "2TB"],
    prices: ["¥0", "¥1,200", "¥2,900"],
    codeIntro: "スクリプトから上限を設定する場合：",
    notesText: "50分ごとに短い休憩を入れると集中力が保たれます",
    notesMore: "、またコーヒーよりも少し歩くほうが効果的です",
    note1: "2026年春、従業員214名を対象とした調査。",
    note2: "6週間にわたる自社計測。",
    back: "本文に戻る",
    sources: "出典",
    sourcesNote:
      "本文の [1] を ProseCitations が出典に変えます。Markdown の変換結果にも使えます。",
    place: "社内ポータル",
  },
  zh: {
    article: "文章",
    articleNote:
      "Prose 直接为原生 HTML 元素提供样式，因此 Markdown 渲染器的输出无需添加类名。",
    answer: "对话回复",
    answerNote: 'MessageContent 采用与 size="compact" 相同的排版样式。',
    blocks: "表格与代码",
    blocksNote: "当空间放不下宽表格时，ProseTable 会横向滚动。",
    notes: "脚注",
    notesNote: "点击编号会跳转到对应脚注并高亮显示，点击箭头可返回原处。",
    sizes: "尺寸",
    title: "准时结束的会议",
    lead: "大多数会议之所以冗长，是因为没人提前想清楚开会的目的。",
    h1: "发邀请前先定目标",
    p1: "用一句话写出散会后会有哪些改变。如果写不出来，发条消息就够了。",
    listTitle: "每次会议邀请都应写明",
    points: ["要决定什么事情", "由谁来拍板", "会前需要阅读的材料"],
    quote: "我们把周会从 60 分钟缩短到 20 分钟，大家反而更轻松了。",
    quoteBy: "林舒，运营负责人",
    h2: "先聊最难的问题",
    p2Start: "开会的前 10 分钟是",
    p2Strong: "大家精力最集中的时候",
    p2End:
      "，需要所有人参与的问题应当最先讨论。只涉及两个人的事，等其他人离开后再沟通。",
    steps: [
      "明确待解决的问题。",
      "让每个人依次发一次言。",
      "记下结论，并写明负责人和日期。",
    ],
    figure: "周会平均时长（分钟）",
    months: ["1 月", "2 月", "3 月"],
    answerStart: "下周您有 ",
    answerStrong: "3 个空闲的下午",
    answerEnd: "。周二的时间最适合所有人：",
    answerPoints: [
      "周二 14:00 至 16:00，6 人全部空闲",
      "周四 15:00 至 17:00，1 人外出",
    ],
    answerLast: "需要我预订周二的会议室吗？",
    tableIntro: "不同方案各有配额上限。",
    plan: "方案",
    people: "成员数",
    storage: "存储空间",
    price: "每月",
    plans: ["基础版", "团队版", "企业版"],
    counts: ["5", "50", "不限"],
    space: ["10 GB", "200 GB", "2 TB"],
    prices: ["¥0", "¥49", "¥119"],
    codeIntro: "通过脚本设置配额上限：",
    notesText: "每 50 分钟短暂休息一次有助于保持专注",
    notesMore: "，而且散步比喝咖啡更有效",
    note1: "2026 年春季针对 214 名员工的调查。",
    note2: "持续 6 周的内部实测数据。",
    back: "返回正文",
    sources: "引用来源",
    sourcesNote:
      "ProseCitations 会把正文中的 [1] 变成来源标记，也适用于 Markdown 渲染结果。",
    place: "公司内网",
  },
  en: {
    article: "Article",
    articleNote:
      "Prose styles plain HTML elements directly, so output from a Markdown renderer needs no classes.",
    answer: "Chat reply",
    answerNote: 'MessageContent uses the same typography at size="compact".',
    blocks: "Tables and code",
    blocksNote:
      "ProseTable scrolls horizontally when a wide table exceeds the available width.",
    notes: "Footnotes",
    notesNote:
      "Select a footnote number to jump to and highlight the note, then use the arrow to return.",
    sizes: "Sizes",
    title: "Meetings that end on time",
    lead: "Most meetings run long because nobody decided what they’re for.",
    h1: "Decide before you invite",
    p1: "Write one sentence describing what will be different afterward. If you can’t, send a message instead.",
    listTitle: "Every invitation covers",
    points: [
      "what needs to be decided",
      "who makes the decision",
      "what to read beforehand",
    ],
    quote:
      "We cut our weekly meeting from sixty minutes to twenty, and nobody misses the rest.",
    quoteBy: "Emma Clark, Head of Operations",
    h2: "Start with the hardest question",
    p2Start: "The first ten minutes are ",
    p2Strong: "when everyone is sharpest",
    p2End:
      ", so start with the question that needs everyone. Anything that only involves two people can wait until the others leave.",
    steps: [
      "State the open question.",
      "Let everyone speak once.",
      "Write down the decision with a name and a date.",
    ],
    figure: "Average weekly meeting length in minutes",
    months: ["January", "February", "March"],
    answerStart: "You have ",
    answerStrong: "three open afternoons",
    answerEnd: " next week. Tuesday works best for everyone:",
    answerPoints: [
      "Tuesday, 2 to 4 p.m. — all six are free",
      "Thursday, 3 to 5 p.m. — one person is out",
    ],
    answerLast: "Should I book the room for Tuesday?",
    tableIntro: "Limits vary by plan.",
    plan: "Plan",
    people: "Members",
    storage: "Storage",
    price: "Per month",
    plans: ["Starter", "Team", "Company"],
    counts: ["5", "50", "Unlimited"],
    space: ["10 GB", "200 GB", "2 TB"],
    prices: ["$0", "$12", "$29"],
    codeIntro: "Set the limit from a script:",
    notesText: "A short break every fifty minutes keeps people focused",
    notesMore: ", and a walk works better than coffee",
    note1: "Survey of 214 employees, spring 2026.",
    note2: "Measured internally over six weeks.",
    back: "Back to text",
    sources: "Citations",
    sourcesNote:
      "ProseCitations turns each [1] in the text into a citation, including in output from a Markdown renderer.",
    place: "Company intranet",
  },
});

function Article() {
  const t = useTexts(texts);
  return (
    <Prose>
      <h1>{t.title}</h1>
      <p>{t.lead}</p>
      <h2>{t.h1}</h2>
      <p>{t.p1}</p>
      <h3>{t.listTitle}</h3>
      <ul>
        <li>{t.points[0]}</li>
        <li>{t.points[1]}</li>
        <li>{t.points[2]}</li>
      </ul>
      <blockquote>
        <p>{t.quote}</p>
        <footer>{t.quoteBy}</footer>
      </blockquote>
      <h2>{t.h2}</h2>
      <p>
        {t.p2Start}
        <em>{t.p2Strong}</em>
        {t.p2End}
      </p>
      <ol>
        <li>{t.steps[0]}</li>
        <li>{t.steps[1]}</li>
        <li>{t.steps[2]}</li>
      </ol>
      <figure>
        <BarChart
          label={t.figure}
          height={180}
          xKey="month"
          xFormat={{ month: "long" }}
          config={{ minutes: { label: t.figure } }}
          data={[
            { month: new Date(2026, 0), minutes: 60 },
            { month: new Date(2026, 1), minutes: 38 },
            { month: new Date(2026, 2), minutes: 20 },
          ]}
        />
        <figcaption>{t.figure}</figcaption>
      </figure>
    </Prose>
  );
}

function TableAndCode() {
  const t = useTexts(texts);
  return (
    <Prose>
      <p>{t.tableIntro}</p>
      <ProseTable>
        <thead>
          <tr>
            <th>{t.plan}</th>
            <th>{t.people}</th>
            <th>{t.storage}</th>
            <th>{t.price}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{t.plans[0]}</th>
            <td>{t.counts[0]}</td>
            <td>{t.space[0]}</td>
            <td>{t.prices[0]}</td>
          </tr>
          <tr>
            <th scope="row">{t.plans[1]}</th>
            <td>{t.counts[1]}</td>
            <td>{t.space[1]}</td>
            <td>{t.prices[1]}</td>
          </tr>
          <tr>
            <th scope="row">{t.plans[2]}</th>
            <td>{t.counts[2]}</td>
            <td>{t.space[2]}</td>
            <td>{t.prices[2]}</td>
          </tr>
        </tbody>
      </ProseTable>
      <p>{t.codeIntro}</p>
      <CodeBlock
        fileName="limits.ts"
        code={`import { setLimit } from "./plans";

await setLimit("team", { members: 50 });`}
      />
    </Prose>
  );
}

function Footnotes() {
  const t = useTexts(texts);
  return (
    <Prose>
      <p>
        {t.notesText}
        <sup>
          <a id="ref-1" href="#note-1">
            1
          </a>
        </sup>
        {t.notesMore}
        <sup>
          <a id="ref-2" href="#note-2">
            2
          </a>
        </sup>
      </p>
      <section data-footnotes>
        <ol>
          <li id="note-1">
            {t.note1}{" "}
            <a href="#ref-1" aria-label={t.back}>
              ↩
            </a>
          </li>
          <li id="note-2">
            {t.note2}{" "}
            <a href="#ref-2" aria-label={t.back}>
              ↩
            </a>
          </li>
        </ol>
      </section>
    </Prose>
  );
}

function WithCitations() {
  const t = useTexts(texts);
  return (
    <Prose>
      <ProseCitations
        sources={[
          { title: t.note1, place: t.place },
          { title: t.note2, place: t.place },
        ]}
      >
        <p>
          {t.notesText}[1]
          {t.notesMore}[2]
        </p>
      </ProseCitations>
    </Prose>
  );
}

function AnswerInChat() {
  const t = useTexts(texts);
  return (
    <Message from="agent" style={{ width: 440 }}>
      <MessageContent>
        <p>
          {t.answerStart}
          <strong>{t.answerStrong}</strong>
          {t.answerEnd}
        </p>
        <ul>
          <li>{t.answerPoints[0]}</li>
          <li>{t.answerPoints[1]}</li>
        </ul>
        <p>{t.answerLast}</p>
      </MessageContent>
    </Message>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size" wide>
      <Prose size="regular">
        <h2>{t.h1}</h2>
        <p>{t.p1}</p>
      </Prose>
      <Prose size="compact">
        <h2>{t.h1}</h2>
        <p>{t.p1}</p>
      </Prose>
    </Variants>
  );
}

export default function ProseDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.article} note={t.articleNote} of={Article} />
      <Example title={t.answer} note={t.answerNote} of={AnswerInChat} />
      <Example title={t.blocks} note={t.blocksNote} of={TableAndCode} />
      <Example title={t.notes} note={t.notesNote} of={Footnotes} />
      <Example title={t.sources} note={t.sourcesNote} of={WithCitations} />
      <Example title={t.sizes} of={Sizes} />
    </Examples>
  );
}
