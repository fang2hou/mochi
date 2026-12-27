import {
  type Source,
  SourceList,
  InlineCitation,
} from "../../registry/ui/citation";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "出典", zh: "引用来源", en: "Citation" },
  group: "agents",
  order: 6,
};

interface SourceTexts {
  readonly basic: string;
  readonly list: string;
  readonly scene: string;
  readonly sceneNote: string;
  readonly first: string;
  readonly second: string;
  readonly third: string;
  readonly end: string;
  readonly sources: readonly Source[];
}

export const texts = defineTexts<SourceTexts>({
  ja: {
    basic: "文中の出典番号",
    list: "出典の一覧",
    scene: "出典付きの回答",
    sceneNote:
      "番号にホバーまたはフォーカスすると、出典の該当箇所が表示されます。",
    first: "育児休業は、お子さんが1歳になる日の前日まで取得できます",
    second: "。保育所に入れないなどの事情がある場合は、2歳まで延長できます",
    third:
      "。開始予定日の1か月前までに、人事システムの「休暇・休業」から申請してください",
    end: "。",
    sources: [
      {
        title: "育児・介護休業規程 第4条",
        place: "社内規程集",
        excerpt:
          "従業員は、子が1歳に達する日の前日まで、育児休業を取得することができる。",
        href: "#source",
      },
      {
        title: "育児休業の延長について",
        place: "人事部のよくある質問",
        excerpt:
          "保育所の入所を希望しているのに入れない場合は、最長で2歳になるまで延長できます。",
        href: "#source",
      },
      {
        title: "休業を申請するときの流れ",
        place: "人事システムの使い方",
        excerpt: "開始予定日の1か月前までに申請してください。",
      },
    ],
  },
  zh: {
    basic: "行内引用编号",
    list: "引用来源列表",
    scene: "带引用来源的回答",
    sceneNote: "鼠标悬停或键盘聚焦到角标数字上，会浮出对应来源的原文摘录。",
    first: "工作满一年每年可休 5 天年假",
    second: "，累计工龄满十年可休 10 天",
    third: "。当年没休完的可顺延到次年 3 月底，但要在 12 月 25 日前提交申请",
    end: "。",
    sources: [
      {
        title: "员工休假管理办法 第六条",
        place: "公司制度库",
        excerpt: "员工累计工作已满 1 年不满 10 年的，年休假 5 天。",
        href: "#source",
      },
      {
        title: "年假天数怎么算",
        place: "人力资源部常见问题",
        excerpt: "工龄按累计工作年限计算，换过单位的，之前的年限也算在内。",
        href: "#source",
      },
      {
        title: "关于 2026 年年假顺延的通知",
        place: "内部公告",
        excerpt: "未休完的年假可顺延至次年 3 月 31 日，逾期作废。",
      },
    ],
  },
  en: {
    basic: "Inline citation",
    list: "Source list",
    scene: "Answer with citations",
    sceneNote:
      "Hover or focus a citation number to preview its source excerpt.",
    first: "You can carry over up to five days of unused leave into next year",
    second: ". You’ll need to use those days by March 31",
    third:
      ". Get your manager’s approval by December 19 so they show up in your January balance",
    end: ".",
    sources: [
      {
        title: "Leave policy, section 4",
        place: "Employee handbook",
        excerpt:
          "Employees may carry over a maximum of five days of unused annual leave.",
        href: "#source",
      },
      {
        title: "When does carried-over leave expire?",
        place: "HR questions and answers",
        excerpt: "Days carried over expire if they are not taken by March 31.",
        href: "#source",
      },
      {
        title: "Closing the 2026 leave year",
        place: "Company news",
        excerpt: "Requests approved by December 19 appear in January.",
      },
    ],
  },
});

function Basic() {
  const t = useTexts(texts);
  const policy: Source = t.sources[0]!;
  return (
    <p style={{ width: 480, margin: 0 }}>
      {t.first}
      <InlineCitation number={1} source={policy} />
      {t.end}
    </p>
  );
}

function ListOnly() {
  const t = useTexts(texts);
  return <SourceList sources={t.sources} />;
}

function Answer() {
  const t = useTexts(texts);
  const sources: readonly Source[] = t.sources;
  const [policy, answers, notice] = sources as [Source, Source, Source];
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 640,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <p style={{ margin: 0 }}>
        {t.first}
        <InlineCitation number={1} source={policy} />
        {t.second}
        <InlineCitation number={2} source={answers} />
        {t.third}
        <InlineCitation number={3} source={notice} />
        {t.end}
      </p>
      <SourceList sources={sources} />
    </div>
  );
}

export default function CitationDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.sceneNote} of={Basic} />
      <Example title={t.list} of={ListOnly} />
      <Example title={t.scene} of={Answer} />
    </Examples>
  );
}
