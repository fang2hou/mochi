var e={texts:{loading:`載入骨架切換`,loadingNote:`傳入 loading 與對應版面的 skeleton，切換時不會閃爍。`,reload:`重新載入`,swap:`內容淡入淡出`,swapNote:`ContentTransition 會在切換畫面時淡入淡出並平滑調整高度，轉場中途再次切換也能自然銜接。`,plan:`方案`,names:{light:`個人版`,team:`團隊版`,company:`企業版`},facts:{light:[[`人數上限`,`1 人`],[`歷史紀錄`,`30 天`]],team:[[`人數上限`,`最多 20 人`],[`歷史紀錄`,`1 年`],[`共用權限`,`僅限團隊內部`],[`客服支援`,`電子郵件`]],company:[[`人數上限`,`無上限`],[`歷史紀錄`,`無期限`],[`共用權限`,`團隊內外部皆可`]]},below:`方案隨時都可以變更。`},code:{basic:`import { useState } from "react";
import { ContentTransition } from "./ui/content-transition";
import { DescriptionList } from "./ui/metadata";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

export function Basic() {
  const plans = {
    light: {
      name: "個人版",
      facts: [
        ["人數上限", "1 人"],
        ["歷史紀錄", "30 天"],
      ],
    },
    team: {
      name: "團隊版",
      facts: [
        ["人數上限", "最多 20 人"],
        ["歷史紀錄", "1 年"],
        ["共用權限", "僅限團隊內部"],
        ["客服支援", "電子郵件"],
      ],
    },
    company: {
      name: "企業版",
      facts: [
        ["人數上限", "無上限"],
        ["歷史紀錄", "無期限"],
        ["共用權限", "團隊內外部皆可"],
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
        label="方案"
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
        方案隨時都可以變更。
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
            ["人數上限", "1 人"],
            ["歷史紀錄", "30 天"],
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
        重新載入
      </Button>
    </div>
  );
}`}};export{e as default};