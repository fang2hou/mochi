import { useState } from "react";
import { Badge, type BadgeProps } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { DateLabel } from "../../registry/ui/date-label";
import { ContentTransition } from "../../registry/ui/content-transition";
import { Skeleton } from "../../registry/ui/skeleton";
import { StableWidthText } from "../../registry/ui/stable-width-text";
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
  group: "display",
  order: 7,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    preparing: "準備中",
    ready: "確認済み",
    shape: "角丸の種類",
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
  },
  zh: {
    basic: "基本用法",
    preparing: "准备中",
    ready: "已确认",
    shape: "不同形状",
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
  },
  en: {
    basic: "Basic",
    preparing: "Upcoming",
    ready: "Confirmed",
    shape: "Shapes",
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
  },
});

function Basic() {
  return (
    <div style={{ width: 240 }}>
      <Skeleton width={180} height={12} line="var(--leading-body)" />
      <Skeleton width={96} height={10} line="var(--leading-label)" />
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
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setLoading(!loading)}>
          <StableWidthText
            current={loading ? t.show : t.back}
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

export default function SkeletonDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.shape} of={Shapes} />
      <Example title={t.scene} note={t.sceneNote} of={LoadingList} />
    </Examples>
  );
}
