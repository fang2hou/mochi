import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,Ji as n,Jr as r,Kn as i,Ld as a,Nl as o,Ul as s,a as c,b as l,ko as u,qi as d,y as f}from"./index-IO3qBKBs.js";var p=e(a(),1),m=t(),h={title:{ja:`コンテンツ切り替え`,zh:`内容过渡`,en:`Content transition`},group:`motion`},g=n({ja:{loading:`読み込み中のスケルトン`,loadingNote:`時間がかかるときだけ、同じ形のスケルトンを表示します。`,reload:`再読み込み`,swap:`基本`,swapNote:`中身をクロスフェードで入れ替え、高さも滑らかに変わります。途中で続けて切り替えても崩れません。`,plan:`プラン`,names:{light:`個人`,team:`チーム`,company:`会社`},facts:{light:[[`人数`,`1人`],[`保存期間`,`30日`]],team:[[`人数`,`20人まで`],[`保存期間`,`1年`],[`共有`,`チーム内`],[`サポート`,`メール`]],company:[[`人数`,`制限なし`],[`保存期間`,`制限なし`],[`共有`,`社外も可`]]},below:`プランはいつでも変更できます。`},zh:{loading:`加载中`,loadingNote:`加载较慢时才显示传入的 skeleton 骨架屏，数据快速返回时不会闪烁。`,reload:`重新加载`,swap:`内容过渡`,swapNote:`切换时淡入淡出并平滑调整高度，快速连点也不会生硬跳变。`,plan:`方案`,names:{light:`个人`,team:`团队`,company:`企业`},facts:{light:[[`人数`,`1 人`],[`保存时间`,`30 天`]],team:[[`人数`,`最多 20 人`],[`保存时间`,`1 年`],[`共享`,`团队内`],[`支持`,`邮件`]],company:[[`人数`,`不限`],[`保存时间`,`不限`],[`共享`,`可对外共享`]]},below:`方案可以随时更改。`},en:{loading:`Loading`,loadingNote:`Pass loading and a skeleton to match the incoming layout without a flash.`,reload:`Reload`,swap:`Crossfade`,swapNote:`ContentTransition crossfades views and animates height smoothly, even if switched again mid-transition.`,plan:`Plan`,names:{light:`Personal`,team:`Team`,company:`Company`},facts:{light:[[`People`,`1`],[`History`,`30 days`]],team:[[`People`,`Up to 20`],[`History`,`1 year`],[`Sharing`,`Team only`],[`Support`,`Email`]],company:[[`People`,`Unlimited`],[`History`,`Unlimited`],[`Sharing`,`Internal and external`]]},below:`You can change the plan at any time.`}},`content-transition.texts`);function _(){let e=d(g),t={light:{name:e.names.light,facts:e.facts.light},team:{name:e.names.team,facts:e.facts.team},company:{name:e.names.company,facts:e.facts.company}},[n,a]=(0,p.useState)(`light`);return(0,m.jsxs)(r,{outlined:!0,radius:`section`,style:{display:`grid`,gap:`var(--space-8)`,width:420,padding:`var(--space-10)`},children:[(0,m.jsx)(u,{label:e.plan,fill:!0,options:[{value:`light`,label:t.light.name},{value:`team`,label:t.team.name},{value:`company`,label:t.company.name}],value:n,onValueChange:a}),(0,m.jsx)(o,{value:n,children:(0,m.jsx)(i,{items:t[n].facts})}),(0,m.jsx)(`p`,{style:{margin:0,color:`var(--color-text-2)`,fontSize:`var(--text-note)`},children:e.below})]})}function v(){let e=d(g),[t,n]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`,width:320},children:[(0,m.jsx)(o,{value:`plan`,loading:t,skeleton:(0,m.jsx)(c,{shape:`text`,count:2}),style:{width:`100%`},children:(0,m.jsx)(i,{items:e.facts.light})}),(0,m.jsx)(s,{tone:`secondary`,disabled:t,onClick:()=>{n(!0),window.setTimeout(()=>n(!1),1600)},children:e.reload})]})}function y(){let e=d(g);return(0,m.jsxs)(l,{children:[(0,m.jsx)(f,{id:`basic`,code:{ja:`import { useState } from "react";
import { ContentTransition } from "./ui/content-transition";
import { DescriptionList } from "./ui/metadata";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

export function Basic() {
  const plans = {
    light: {
      name: "個人",
      facts: [
        ["人数", "1人"],
        ["保存期間", "30日"],
      ],
    },
    team: {
      name: "チーム",
      facts: [
        ["人数", "20人まで"],
        ["保存期間", "1年"],
        ["共有", "チーム内"],
        ["サポート", "メール"],
      ],
    },
    company: {
      name: "会社",
      facts: [
        ["人数", "制限なし"],
        ["保存期間", "制限なし"],
        ["共有", "社外も可"],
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
        label="プラン"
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
        プランはいつでも変更できます。
      </p>
    </Surface>
  );
}`,zh:`import { useState } from "react";
import { ContentTransition } from "./ui/content-transition";
import { DescriptionList } from "./ui/metadata";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

export function Basic() {
  const plans = {
    light: {
      name: "个人",
      facts: [
        ["人数", "1 人"],
        ["保存时间", "30 天"],
      ],
    },
    team: {
      name: "团队",
      facts: [
        ["人数", "最多 20 人"],
        ["保存时间", "1 年"],
        ["共享", "团队内"],
        ["支持", "邮件"],
      ],
    },
    company: {
      name: "企业",
      facts: [
        ["人数", "不限"],
        ["保存时间", "不限"],
        ["共享", "可对外共享"],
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
        方案可以随时更改。
      </p>
    </Surface>
  );
}`,en:`import { useState } from "react";
import { ContentTransition } from "./ui/content-transition";
import { DescriptionList } from "./ui/metadata";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

export function Basic() {
  const plans = {
    light: {
      name: "Personal",
      facts: [
        ["People", "1"],
        ["History", "30 days"],
      ],
    },
    team: {
      name: "Team",
      facts: [
        ["People", "Up to 20"],
        ["History", "1 year"],
        ["Sharing", "Team only"],
        ["Support", "Email"],
      ],
    },
    company: {
      name: "Company",
      facts: [
        ["People", "Unlimited"],
        ["History", "Unlimited"],
        ["Sharing", "Internal and external"],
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
        label="Plan"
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
        You can change the plan at any time.
      </p>
    </Surface>
  );
}`,key:`content-transition.code.basic`},needs:{parts:[`metadata`,`segmented-control`,`surface`],packages:[]},title:e.swap,note:e.swapNote,of:_}),(0,m.jsx)(f,{id:`loading`,code:{ja:`import { useState } from "react";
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
            ["人数", "1人"],
            ["保存期間", "30日"],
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
        再読み込み
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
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
            ["人数", "1 人"],
            ["保存时间", "30 天"],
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
        重新加载
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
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
            ["People", "1"],
            ["History", "30 days"],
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
        Reload
      </Button>
    </div>
  );
}`,key:`content-transition.code.loading`},needs:{parts:[`button`,`metadata`,`skeleton-shape`],packages:[]},title:e.loading,note:e.loadingNote,of:v})]})}export{y as default,h as meta,g as texts};