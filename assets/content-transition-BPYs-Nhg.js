var e={texts:{loading:`불러오는 중`,loadingNote:`loading과 들어올 화면 모양에 맞춘 skeleton을 함께 전달하면 깜빡임 없이 자연스럽게 이어집니다.`,reload:`다시 불러오기`,swap:`교차 전환`,swapNote:`전환 도중에 다시 항목을 바꿔도 화면이 부드럽게 겹쳐 바뀌며 높이도 자연스럽게 조절됩니다.`,plan:`요금제`,names:{light:`개인`,team:`팀`,company:`기업`},facts:{light:[[`인원`,`1명`],[`보관 기간`,`30일`]],team:[[`인원`,`최대 20명`],[`보관 기간`,`1년`],[`공유 범위`,`팀 내부`],[`고객 지원`,`이메일`]],company:[[`인원`,`무제한`],[`보관 기간`,`무제한`],[`공유 범위`,`사내 및 외부 공유`]]},below:`요금제는 언제든지 변경할 수 있습니다.`},code:{basic:`import { useState } from "react";
import { ContentTransition } from "./ui/content-transition";
import { DescriptionList } from "./ui/metadata";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

export function Basic() {
  const plans = {
    light: {
      name: "개인",
      facts: [
        ["인원", "1명"],
        ["보관 기간", "30일"],
      ],
    },
    team: {
      name: "팀",
      facts: [
        ["인원", "최대 20명"],
        ["보관 기간", "1년"],
        ["공유 범위", "팀 내부"],
        ["고객 지원", "이메일"],
      ],
    },
    company: {
      name: "기업",
      facts: [
        ["인원", "무제한"],
        ["보관 기간", "무제한"],
        ["공유 범위", "사내 및 외부 공유"],
      ],
    },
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
        label="요금제"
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
          fontSize: "var(--text-note)",
        }}
      >
        요금제는 언제든지 변경할 수 있습니다.
      </p>
    </Surface>
  );
}`,loading:`import { useState } from "react";
import { Button } from "./ui/button";
import { ContentTransition } from "./ui/content-transition";
import { DescriptionList } from "./ui/metadata";
import { SkeletonShape } from "./ui/skeleton-shape";

export function Loading() {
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
        <DescriptionList
          items={[
            ["인원", "1명"],
            ["보관 기간", "30일"],
          ]}
        />
      </ContentTransition>
      <Button
        tone="secondary"
        disabled={loading}
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 1600);
        }}
      >
        다시 불러오기
      </Button>
    </div>
  );
}`}};export{e as default};