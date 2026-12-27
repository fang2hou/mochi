import { FileText } from "lucide-react";
import { InlineMeta, InlineCounts } from "../../registry/ui/metadata";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { Separator } from "../../registry/ui/separator";
import { Surface } from "../../registry/ui/surface";
import {
  Advice,
  DemoDo,
  DemoDont,
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "メタデータ", zh: "元信息", en: "Metadata" },
  group: "display",
  order: 12,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    even: "同じ太さで並べる",
    evenNote:
      "uniform を指定すると、先頭の項目を太字にせずすべて同じフォントウェイトで並べます。",
    counts: "件数や数値の並び",
    kindsNote:
      "区切り記号は使わず、余白とフォントウェイトだけで項目を分けます。",
    person: "佐藤 美咲",
    team: "企画部",
    place: "東京",
    meetings: "会議",
    hours: "時間",
    tasks: "タスク",
    compare: "区切り記号を使わない",
    spaced: "余白とフォントウェイトで項目を区切ります。",
    barred:
      "縦線や中黒で区切りません。記号が文字より先に目に入ってしまいます。",
    scene: "リスト内のメタデータ",
    rows: [
      ["来期の事業計画", "佐藤 美咲", "12月17日", "3ページ"],
      ["顧客アンケートの集計", "鈴木 健太", "12月16日", "12ページ"],
      ["研修資料", "高橋 彩", "12月12日", "28ページ"],
    ],
    documents: "文書",
    comments: "コメント",
    open: "未対応",
  },
  zh: {
    basic: "基本用法",
    even: "统一字重",
    evenNote: "适合放在标题下方作辅助说明，各项粗细一致。",
    counts: "带数字",
    kindsNote: "不用圆点或竖线，只靠间距和字重区分。",
    person: "林晓雯",
    team: "策划部",
    place: "上海",
    meetings: "会议",
    hours: "时长",
    tasks: "待办",
    compare: "用间距代替分割符",
    spaced: "只靠间距和字重就能分清各项信息。",
    barred: "不要在中间加竖线，比文字本身还显眼。",
    scene: "最近文档",
    rows: [
      ["下季度业务计划", "林晓雯", "12 月 17 日", "3 页"],
      ["客户问卷统计", "陈宇", "12 月 16 日", "12 页"],
      ["培训资料", "赵一帆", "12 月 12 日", "28 页"],
    ],
    documents: "文档",
    comments: "评论",
    open: "待处理",
  },
  en: {
    basic: "Basic",
    even: "Uniform weight",
    evenNote:
      "Pass uniform to render every item at the same weight, useful for a quiet byline under a title.",
    counts: "With counts",
    kindsNote:
      "Use InlineMeta for short facts, InlineCounts for figures with labels, and DescriptionList for key-value pairs.",
    person: "Maya Reed",
    team: "Planning",
    place: "Boston",
    meetings: "Meetings",
    hours: "Hours",
    tasks: "Follow-ups",
    compare: "Guidelines",
    spaced: "Separate items with space and weight.",
    barred: "Don’t use bars or dots that compete with the values.",
    scene: "Recent documents",
    rows: [
      ["Q2 operating plan", "Maya Reed", "Dec 17", "3 pages"],
      ["Customer survey results", "Owen Clarke", "Dec 16", "12 pages"],
      ["Onboarding guide", "Ines Duarte", "Dec 12", "28 pages"],
    ],
    documents: "Documents",
    comments: "Comments",
    open: "Open",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <InlineMeta items={[t.person, t.team, t.place]} />;
}

function Even() {
  const t = useTexts(texts);
  return <InlineMeta uniform items={[t.person, t.team, t.place]} />;
}

function Counts() {
  const t = useTexts(texts);
  return (
    <InlineCounts
      items={[
        [t.meetings, 24],
        [t.hours, 18],
        [t.tasks, 5],
      ]}
    />
  );
}

function InAList() {
  const t = useTexts(texts);
  const documents = t.rows;
  return (
    <Surface style={{ width: 520, padding: "var(--space-4)" }}>
      <List>
        {documents.map(([title, ...facts]) => (
          <ListItem key={title}>
            <ListRow render={<div />}>
              <Icon icon={FileText} size={20} />
              <ListText
                title={title}
                description={<InlineMeta items={facts} />}
              />
            </ListRow>
          </ListItem>
        ))}
      </List>
      <InlineCounts
        items={[
          [t.documents, 3],
          [t.comments, 14],
          [t.open, 2],
        ]}
        style={{
          display: "block",
          padding: "var(--space-5) var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      />
    </Surface>
  );
}

export default function MetadataDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.kindsNote} of={Basic} />
      <Example title={t.even} note={t.evenNote} of={Even} />
      <Example title={t.counts} of={Counts} />
      <Example title={t.scene} of={InAList} />
      <Advice title={t.compare}>
        <DemoDo note={t.spaced}>
          <InlineMeta items={[t.person, t.team, t.place]} />
        </DemoDo>
        <DemoDont note={t.barred}>
          <div
            style={{
              display: "flex",
              gap: "var(--space-4)",
              height: 16,
              lineHeight: "var(--leading-tiny)",
            }}
          >
            {t.person}
            <Separator orientation="vertical" />
            {t.team}
            <Separator orientation="vertical" />
            {t.place}
          </div>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
