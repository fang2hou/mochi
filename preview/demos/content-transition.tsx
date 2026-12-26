import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { ContentTransition } from "../../registry/ui/content-transition";
import { DescriptionList } from "../../registry/ui/metadata";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Surface } from "../../registry/ui/surface";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "コンテンツトランジション",
    zh: "内容过渡",
    en: "Content transition",
  },
  group: "motion",
  order: 2,
};

interface ExchangeTexts {
  readonly reload: string;
  readonly loadingNote: string;
  readonly loading: string;
  readonly swap: string;
  readonly swapNote: string;
  readonly plan: string;
  readonly names: Readonly<Record<"light" | "team" | "company", string>>;
  readonly facts: Readonly<
    Record<"light" | "team" | "company", readonly (readonly [string, string])[]>
  >;
  readonly below: string;
}

const texts = defineTexts<ExchangeTexts>({
  ja: {
    loading: "スケルトンとの切り替え",
    loadingNote: "時間がかかるときだけ、同じ形のスケルトンを表示します。",
    reload: "再読み込み",
    swap: "クロスフェードと高さの遷移",
    swapNote:
      "新旧のコンテンツがクロスフェードしながら高さも滑らかに遷移します。遷移中に連続で切り替えても途切れません。",
    plan: "プラン",
    names: { light: "個人", team: "チーム", company: "会社" },
    facts: {
      light: [
        ["人数", "1人"],
        ["保存期間", "30日"],
      ],
      team: [
        ["人数", "20人まで"],
        ["保存期間", "1年"],
        ["共有", "チーム内"],
        ["サポート", "メール"],
      ],
      company: [
        ["人数", "制限なし"],
        ["保存期間", "制限なし"],
        ["共有", "社外も可"],
      ],
    },
    below: "プランはいつでも変更できます。",
  },
  zh: {
    loading: "加载中",
    loadingNote: "内容没有马上到达时，才出现同样形状的占位。",
    reload: "重新加载",
    swap: "原地切换",
    swapNote:
      "旧内容淡出的同时新内容淡入，高度随之变化。连续点击时，从眼前的状态接着动。",
    plan: "方案",
    names: { light: "个人", team: "团队", company: "企业" },
    facts: {
      light: [
        ["人数", "1 人"],
        ["保存时间", "30 天"],
      ],
      team: [
        ["人数", "最多 20 人"],
        ["保存时间", "1 年"],
        ["共享", "团队内"],
        ["支持", "邮件"],
      ],
      company: [
        ["人数", "不限"],
        ["保存时间", "不限"],
        ["共享", "可对外"],
      ],
    },
    below: "方案可以随时更改。",
  },
  en: {
    loading: "Loading",
    loadingNote:
      "A skeleton in the same shape comes only when the content is not there at once.",
    reload: "Load again",
    swap: "In its place",
    swapNote:
      "The old content goes while the new comes, and the height glides along. Pressed again on the way, it goes on from what is seen.",
    plan: "Plan",
    names: { light: "Personal", team: "Team", company: "Company" },
    facts: {
      light: [
        ["People", "1"],
        ["History", "30 days"],
      ],
      team: [
        ["People", "Up to 20"],
        ["History", "1 year"],
        ["Sharing", "Within the team"],
        ["Support", "Mail"],
      ],
      company: [
        ["People", "Any number"],
        ["History", "Unlimited"],
        ["Sharing", "Outside, too"],
      ],
    },
    below: "You can change the plan at any time.",
  },
});

function Basic() {
  const t = useTexts(texts);
  const plans = {
    light: { name: t.names.light, facts: t.facts.light },
    team: { name: t.names.team, facts: t.facts.team },
    company: { name: t.names.company, facts: t.facts.company },
  } satisfies Record<
    string,
    { name: string; facts: readonly (readonly [string, string])[] }
  >;
  const [plan, setPlan] = useState<keyof typeof plans>("light");
  return (
    <Surface
      outlined
      radius="section"
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 420,
        padding: "var(--space-10)",
      }}
    >
      <SegmentedControl
        label={t.plan}
        fill
        options={[
          { value: "light", label: plans.light.name },
          { value: "team", label: plans.team.name },
          { value: "company", label: plans.company.name },
        ]}
        value={plan}
        onValueChange={setPlan}
      />
      <ContentTransition value={plan}>
        <DescriptionList items={plans[plan].facts} />
      </ContentTransition>
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      >
        {t.below}
      </p>
    </Surface>
  );
}

function Loading() {
  const t = useTexts(texts);
  const [loading, setLoading] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <ContentTransition
        value="plan"
        loading={loading}
        skeleton={<SkeletonShape shape="text" count={2} />}
        style={{ width: "100%" }}
      >
        <DescriptionList items={t.facts.light} />
      </ContentTransition>
      <Button
        tone="secondary"
        disabled={loading}
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 1600);
        }}
      >
        {t.reload}
      </Button>
    </div>
  );
}

export default function ContentTransitionDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.swap} note={t.swapNote} of={Basic} />
      <Example title={t.loading} note={t.loadingNote} of={Loading} />
    </Examples>
  );
}
