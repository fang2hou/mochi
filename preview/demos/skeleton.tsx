import { useEffect, useState } from "react";
import { Avatar, type AvatarFace } from "../../registry/ui/avatar";
import { Badge, type BadgeProps } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { DateLabel } from "../../registry/ui/date-label";
import { ContentTransition } from "../../registry/ui/content-transition";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { Skeleton } from "../../registry/ui/skeleton";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import { TextMorph } from "../../registry/ui/text-morph";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "スケルトン", zh: "骨架屏", en: "Skeleton" },
  group: "status",
};

type Pair = [string, string];
type Row = [string, string, string];
type Months = [string, string, string, string, string, string];

export const texts = defineTexts({
  ja: {
    basic: "基本",
    preparing: "準備中",
    ready: "確認済み",
    scene: "リストの読み込み中",
    sceneNote:
      "読み込み後の要素と同じサイズで作るため、表示が切り替わってもずれません。",
    show: "内容を表示",
    back: "読み込み中に戻す",
    compare: "重ねて比較",
    first: "新サービスの導入相談",
    second: "月次レビュー",
    third: "採用計画のすり合わせ",
    sato: "佐藤 美咲",
    takahashi: "高橋 健",
    nakamura: "中村 葵",
    textShape: "テキスト段落",
    rowShape: "リスト行",
    tableShape: "テーブル",
    cardShape: "カード",
    chartShape: "チャート",
    shapesNote:
      "左がスケルトン、右が読み込み後の表示です。どちらも同じ高さに揃います。",
    slow: "1.5秒かけて読み込む",
    quick: "すぐに読み込む",
    page: "画面全体の読み込み",
    pageNote:
      "ContentTransition と組み合わせると、120ms以内に読み込みが終わればスケルトンを出さず、一度出したら最低300msは表示してちらつきを防ぎます。",
    text: "来月の導入に向けて、見積もりを2案で提出することになりました。費用と期間の違いは表にまとめ、金曜日までに関係者へ共有します。質問は水曜日の定例で受け付けます。",
    people: [
      ["佐藤 美咲", "営業部"],
      ["高橋 健", "開発部"],
      ["中村 葵", "人事部"],
    ] as [Pair, Pair, Pair],
    head: ["内容", "担当", "期限"] as Row,
    rows: [
      ["見積もりの提出", "佐藤", "12月4日"],
      ["環境の準備", "高橋", "12月9日"],
      ["説明会の案内", "中村", "12月11日"],
      ["契約書の確認", "佐藤", "12月15日"],
    ] as [Row, Row, Row, Row],
    card: "導入の準備",
    cardText:
      "4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。",
    chart: ["7月", "8月", "9月", "10月", "11月", "12月"] as Months,
    bar: "単体のバー",
    barNote:
      "Skeleton は単体の灰色バーです。width、height、radius で独自レイアウトのスケルトンを組めます。",
  },
  zh: {
    basic: "基本用法",
    preparing: "准备中",
    ready: "已确认",
    scene: "加载中的列表",
    sceneNote: "骨架与真实内容大小一致，加载完成后页面不会跳动。",
    show: "显示内容",
    back: "回到加载中",
    compare: "叠加对比",
    first: "新服务上线沟通",
    second: "月度回顾",
    third: "对齐招聘计划",
    sato: "林晓雯",
    takahashi: "陈宇",
    nakamura: "王思远",
    textShape: "文字段落",
    rowShape: "列表行",
    tableShape: "表格",
    cardShape: "卡片",
    chartShape: "图表",
    shapesNote: "左边是占位骨架，右边是真实内容，两边高度完全一致。",
    slow: "延迟 1.5 秒",
    quick: "立即完成",
    page: "整块内容加载切换",
    pageNote:
      "0.12 秒内加载完成不会显示骨架；一旦显示骨架，至少保留 0.3 秒，避免画面闪烁。",
    text: "为了赶在下个月上线，我们定下先出两套报价方案。费用和工期的对比会整理成表格，周五前发给相关同事。有问题可以在周三例会上提，会后统一答复。",
    people: [
      ["林晓雯", "销售部"],
      ["陈宇", "研发部"],
      ["王思远", "人事部"],
    ] as [Pair, Pair, Pair],
    head: ["内容", "负责人", "截止时间"] as Row,
    rows: [
      ["提交报价", "林晓雯", "12 月 4 日"],
      ["准备环境", "陈宇", "12 月 9 日"],
      ["说明会通知", "王思远", "12 月 11 日"],
      ["核对合同", "林晓雯", "12 月 15 日"],
    ] as [Row, Row, Row, Row],
    card: "上线准备",
    cardText:
      "4 项里已完成 2 项，剩下的由各负责人在本周内确认，下周例会同步进展。",
    chart: ["7 月", "8 月", "9 月", "10 月", "11 月", "12 月"] as Months,
    bar: "单条组合",
    barNote: "Skeleton 是灰条，可设 width、height、radius 拼出自定义骨架屏。",
  },
  en: {
    basic: "Basic",
    preparing: "Upcoming",
    ready: "Confirmed",
    scene: "Loading list",
    sceneNote:
      "Size skeleton bars to match incoming rows and controls so content loads without shifting.",
    show: "Show content",
    back: "Back to loading",
    compare: "Show overlay",
    first: "V2 launch kickoff",
    second: "Monthly review",
    third: "Q3 headcount sync",
    sato: "Maya Reed",
    takahashi: "Owen Clarke",
    nakamura: "Ines Duarte",
    textShape: "Text",
    rowShape: "List rows",
    tableShape: "Table",
    cardShape: "Card",
    chartShape: "Chart",
    shapesNote:
      "Each placeholder matches the height of the loaded text beside it so content swaps in without shifting.",
    slow: "Slow (1.5 s)",
    quick: "Instant",
    page: "Loading transition",
    pageNote:
      "To prevent a brief flash, placeholders stay hidden if content loads within 0.12 s and remain visible for at least 0.3 s once shown.",
    text: "We agreed to send two quotes ahead of next month’s launch. A table will show how they differ in cost and time, and everyone involved gets it by Friday.",
    people: [
      ["Maya Reed", "Sales"],
      ["Owen Clarke", "Engineering"],
      ["Ines Duarte", "People"],
    ] as [Pair, Pair, Pair],
    head: ["Task", "Owner", "Due"] as Row,
    rows: [
      ["Send the quotes", "Maya", "Dec 4"],
      ["Set up the servers", "Owen", "Dec 9"],
      ["Send briefing invites", "Ines", "Dec 11"],
      ["Check the contract", "Maya", "Dec 15"],
    ] as [Row, Row, Row, Row],
    card: "In progress",
    cardText:
      "Two of four tasks are done. Owners will review the rest this week and report on Tuesday.",
    chart: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as Months,
    bar: "Single bars",
    barNote:
      "Skeleton renders a plain gray bar. Set width, height, and radius to build a placeholder for a custom layout.",
  },
});

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

function Basic() {
  return (
    <SkeletonGroup style={{ width: 360 }}>
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  );
}

function Text() {
  const t = useTexts(texts);
  return (
    <div style={pair}>
      <SkeletonShape shape="text" />
      <p style={paragraph}>{t.text}</p>
    </div>
  );
}

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

function Rows() {
  const t = useTexts(texts);
  return (
    <div style={pair}>
      <SkeletonShape shape="row" />
      <List>
        <Person name={t.people[0][0]} team={t.people[0][1]} face="strawberry" />
        <Person name={t.people[1][0]} team={t.people[1][1]} face="matcha" />
        <Person name={t.people[2][0]} team={t.people[2][1]} face="chestnut" />
      </List>
    </div>
  );
}

function Task({
  task,
  owner,
  due,
}: {
  readonly task: string;
  readonly owner: string;
  readonly due: string;
}) {
  return (
    <TableRow>
      <TableCell>{task}</TableCell>
      <TableCell>{owner}</TableCell>
      <TableCell>{due}</TableCell>
    </TableRow>
  );
}

function Tasks() {
  const t = useTexts(texts);
  return (
    <div style={pair}>
      <SkeletonShape shape="table" />
      <Table fixed>
        <TableHeader>
          <TableRow>
            <TableHead>{t.head[0]}</TableHead>
            <TableHead>{t.head[1]}</TableHead>
            <TableHead>{t.head[2]}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task={t.rows[0][0]} owner={t.rows[0][1]} due={t.rows[0][2]} />
          <Task task={t.rows[1][0]} owner={t.rows[1][1]} due={t.rows[1][2]} />
          <Task task={t.rows[2][0]} owner={t.rows[2][1]} due={t.rows[2][2]} />
          <Task task={t.rows[3][0]} owner={t.rows[3][1]} due={t.rows[3][2]} />
        </TableBody>
      </Table>
    </div>
  );
}

function Summary() {
  const t = useTexts(texts);
  return (
    <div style={pair}>
      <SkeletonShape shape="card" />
      <Card outlined>
        <CardHeader>
          <CardTitle>{t.card}</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>{t.cardText}</CardDescription>
      </Card>
    </div>
  );
}

function Bar({
  name,
  height,
}: {
  readonly name: string;
  readonly height: number;
}) {
  return (
    <li
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: "var(--space-2)",
      }}
    >
      <i
        style={{
          height,
          borderRadius: "var(--radius-button-tiny)",
          cornerShape: "squircle",
          background: "var(--color-border-strong)",
        }}
      />
      {name}
    </li>
  );
}

function Chart() {
  const t = useTexts(texts);
  return (
    <div style={pair}>
      <SkeletonShape shape="chart" />
      <ol
        style={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "minmax(0, 1fr)",
          gap: "var(--space-4)",
          height: 132,
          margin: 0,
          padding: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-label)",
          lineHeight: "var(--leading-label)",
          textAlign: "center",
          listStyle: "none",
        }}
      >
        <Bar name={t.chart[0]} height={52} />
        <Bar name={t.chart[1]} height={61} />
        <Bar name={t.chart[2]} height={58} />
        <Bar name={t.chart[3]} height={74} />
        <Bar name={t.chart[4]} height={80} />
        <Bar name={t.chart[5]} height={96} />
      </ol>
    </div>
  );
}

function Shapes() {
  return (
    <Variants by="radius">
      <Skeleton width={180} radius="text" />
      <Skeleton width={64} height={20} radius="tag" />
      <Skeleton width={96} height={36} radius="button" />
      <Skeleton width={36} height={36} radius="button" />
      <Skeleton width={180} height={6} radius="full" />
    </Variants>
  );
}

const columns = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 84px 56px",
  alignItems: "center",
  gap: "var(--space-6)",
  height: 60,
  borderTop: "1px solid var(--color-border)",
} as const;

const list = {
  gridArea: "1 / 1",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Waiting() {
  return (
    <li style={columns}>
      <span>
        <Skeleton
          width="min(180px, 100%)"
          height={12}
          line="var(--leading-body)"
        />
        <Skeleton width={56} height={10} line="var(--leading-label)" />
      </span>
      <Skeleton width={84} height={12} line="var(--leading-body)" />
      <Skeleton width={56} height={20} radius="tag" />
    </li>
  );
}

function Meeting({
  title,
  owner,
  at,
  state,
  tone,
}: {
  readonly title: string;
  readonly owner: string;
  readonly at: number;
  readonly state: string;
  readonly tone: BadgeProps["tone"];
}) {
  return (
    <li style={columns}>
      <span style={{ display: "grid" }}>
        <strong>{title}</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          {owner}
        </span>
      </span>
      <DateLabel at={at} />
      <span style={{ display: "flex" }}>
        <Badge tone={tone}>{state}</Badge>
      </span>
    </li>
  );
}

function LoadingList() {
  const t = useTexts(texts);
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  const waiting = (
    <ul style={list}>
      <Waiting />
      <Waiting />
      <Waiting />
    </ul>
  );
  const loaded = (
    <ul style={list}>
      <Meeting
        title={t.first}
        owner={t.sato}
        at={new Date(2026, 11, 7).getTime()}
        state={t.preparing}
        tone="neutral"
      />
      <Meeting
        title={t.second}
        owner={t.takahashi}
        at={new Date(2026, 11, 8).getTime()}
        state={t.ready}
        tone="success"
      />
      <Meeting
        title={t.third}
        owner={t.nakamura}
        at={new Date(2026, 11, 9).getTime()}
        state={t.preparing}
        tone="neutral"
      />
    </ul>
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setLoading(!loading)}>
          <TextMorph
            text={loading ? t.show : t.back}
            variants={[t.show, t.back]}
            align="center"
          />
        </Button>
        <Button
          tone="ghost"
          aria-pressed={overlaid}
          onClick={() => setOverlaid(!overlaid)}
        >
          {t.compare}
        </Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
        {overlaid ? (
          <>
            {waiting}
            {loaded}
          </>
        ) : (
          <ContentTransition value="list" loading={loading} skeleton={waiting}>
            {loaded}
          </ContentTransition>
        )}
      </div>
    </div>
  );
}

function OneView() {
  const t = useTexts(texts);
  const [wait, setWait] = useState<number>();
  useEffect(() => {
    if (wait === undefined) return undefined;
    const timer = window.setTimeout(() => setWait(undefined), wait);
    return () => window.clearTimeout(timer);
  }, [wait]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setWait(1500)}>
          {t.slow}
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          {t.quick}
        </Button>
      </div>
      <ContentTransition
        value="view"
        loading={wait !== undefined}
        skeleton={
          <SkeletonGroup style={pair}>
            <SkeletonShape shape="card" />
            <SkeletonShape shape="row" />
          </SkeletonGroup>
        }
      >
        <div style={pair}>
          <Card outlined>
            <CardHeader>
              <CardTitle>{t.card}</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>{t.cardText}</CardDescription>
          </Card>
          <List>
            <Person
              name={t.people[0][0]}
              team={t.people[0][1]}
              face="strawberry"
            />
            <Person name={t.people[1][0]} team={t.people[1][1]} face="matcha" />
            <Person
              name={t.people[2][0]}
              team={t.people[2][1]}
              face="chestnut"
            />
          </List>
        </div>
      </ContentTransition>
    </div>
  );
}

export default function SkeletonDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.textShape} note={t.shapesNote} of={Text} />
      <Example title={t.rowShape} of={Rows} />
      <Example title={t.tableShape} of={Tasks} />
      <Example title={t.cardShape} of={Summary} />
      <Example title={t.chartShape} of={Chart} />
      <Example title={t.bar} note={t.barNote} of={Shapes} />
      <Example title={t.scene} note={t.sceneNote} of={LoadingList} />
      <Example title={t.page} note={t.pageNote} of={OneView} />
    </Examples>
  );
}
