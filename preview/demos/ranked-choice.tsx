import { RankedChoice } from "../../registry/ui/ranked-choice";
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
  title: {
    ja: "条件で並べ替える候補",
    zh: "按偏好排序的选项",
    en: "Ranked options",
  },
  group: "evidence",
};

export const texts = defineTexts({
  ja: {
    counting: "重視する条件で並べ替え",
    countingNote:
      "条件ごとの評価を0から1のscoresで渡します。選んだ条件の重みが増し、候補の順が入れ替わります。",
    pictures: "画像と理由を添える",
    picturesNote:
      "reasonとdrawbackにはそれぞれ一文を渡し、先頭になった理由をbecauseに入れます。",
    pending: "検索中の表示",
    pendingNote: "まだ届いていない候補の数をpendingに渡します。",
    lamps: "デスクライト",
    bright: "明るさ",
    small: "省スペース",
    cheap: "安さ",
    arm: "ロングアーム",
    clip: "クリップライト",
    dome: "リトルドーム",
    armPrice: "¥8,900",
    clipPrice: "¥3,900",
    domePrice: "¥5,800",
    armReason: "モニターを2台置いた机でも全体を明るく照らせます。",
    armDrawback: "台座が大きく、場所を取ります。",
    clipReason: "棚板に挟めるので、机の上を塞ぎません。",
    clipDrawback: "長時間の読書には光量が足りません。",
    domeReason: "光がやわらかく、台座も場所を取りません。",
    domeDrawback: "アームの角度は変えられません。",
    because: "狭い机にはリトルドームが一番収まります。",
    advice: "弱点も隠さず書く",
    adviceDo: "一番おすすめの候補も含め、それぞれの弱点を添えます。",
    adviceDont: "どの候補も褒めるだけにすると、違いが分からず選べません。",
    praise: "どんな机にも合う最高のライトです。",
  },
  zh: {
    counting: "按看重的条件重排",
    countingNote:
      "每项指标在 scores 中取 0 到 1。点亮某个条件后会提高它的权重，选项随之重新排序。",
    pictures: "带图片与推荐理由",
    picturesNote:
      "reason 和 drawback 各写一句话说明优缺点，because 说明当前排在首位的原因。",
    pending: "搜索加载中",
    pendingNote: "pending 表示还在加载的选项数量。",
    lamps: "桌面台灯",
    bright: "更亮",
    small: "更省空间",
    cheap: "更便宜",
    arm: "长臂台灯",
    clip: "夹式台灯",
    dome: "小圆顶灯",
    armPrice: "¥399",
    clipPrice: "¥169",
    domePrice: "¥259",
    armReason: "摆两台显示器也能照亮整张桌面。",
    armDrawback: "底座偏大，比较占地方。",
    clipReason: "直接夹在隔板上，不占桌面空间。",
    clipDrawback: "亮度偏弱，不适合长时间看书。",
    domeReason: "光线柔和，底座小巧。",
    domeDrawback: "灯臂固定，不能调节角度。",
    because: "小桌面最适合放小圆顶灯。",
    advice: "如实写出短板",
    adviceDo: "每个选项都要写明缺点，排第一的推荐项也不例外。",
    adviceDont: "不要把所有选项都夸成首选，全是优点就没法挑了。",
    praise: "适合所有桌面的理想台灯。",
  },
  en: {
    counting: "Weighting priorities",
    countingNote:
      "scores takes values from 0 to 1 for each criterion. Toggling a criterion increases its weight and reorders the list.",
    pictures: "Images and tradeoffs",
    picturesNote:
      "Pass one sentence each to reason and drawback. because explains why the top option leads.",
    pending: "Still loading",
    pendingNote: "pending sets how many options are still on the way.",
    lamps: "Desk lamps",
    bright: "Brighter",
    small: "Smaller",
    cheap: "Cheaper",
    arm: "Long Arm",
    clip: "Clip Lamp",
    dome: "Little Dome",
    armPrice: "$64",
    clipPrice: "$29",
    domePrice: "$42",
    armReason: "Lights a full desk, even across two monitors.",
    armDrawback: "Wide base takes up a lot of desk space.",
    clipReason: "Clamps onto a shelf and leaves the desk clear.",
    clipDrawback: "Too dim for long reading sessions.",
    domeReason: "Soft light with a compact base.",
    domeDrawback: "Fixed arm doesn’t adjust.",
    because: "Little Dome fits a small desk best.",
    advice: "Include real drawbacks",
    adviceDo:
      "State a clear downside for every option, including the top pick.",
    adviceDont:
      "Don’t pitch every option as a winner. Nobody can pick when everything sounds perfect.",
    praise: "The ideal lamp for any workspace.",
  },
});

function CountsMore() {
  const t = useTexts(texts);
  return (
    <RankedChoice
      style={{ width: 460 }}
      label={t.lamps}
      criteria={[
        { id: "bright", label: t.bright },
        { id: "small", label: t.small },
        { id: "cheap", label: t.cheap },
      ]}
      items={[
        {
          value: "arm",
          label: t.arm,
          price: t.armPrice,
          scores: { bright: 1, small: 0.3, cheap: 0.3 },
        },
        {
          value: "dome",
          label: t.dome,
          price: t.domePrice,
          scores: { bright: 0.6, small: 0.7, cheap: 0.6 },
        },
        {
          value: "clip",
          label: t.clip,
          price: t.clipPrice,
          scores: { bright: 0.2, small: 1, cheap: 1 },
        },
      ]}
    />
  );
}

function LampPicture({ height }: { readonly height: number }) {
  return (
    <svg viewBox="0 0 72 72" fill="none">
      <rect width="72" height="72" rx="18" fill="var(--color-fill-quiet)" />
      <path
        d={`M24 58V${58 - height}l16-10`}
        stroke="var(--color-text-3)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M36 14l18 10-4 8-20-8Z" fill="var(--color-accent-fill)" />
      <rect
        x="14"
        y="56"
        width="22"
        height="5"
        rx="2.5"
        fill="var(--color-text-2)"
      />
    </svg>
  );
}

function WithReasons() {
  const t = useTexts(texts);
  return (
    <RankedChoice
      style={{ width: 520 }}
      label={t.lamps}
      because={t.because}
      defaultCounting={["small"]}
      criteria={[
        { id: "bright", label: t.bright },
        { id: "small", label: t.small },
        { id: "cheap", label: t.cheap },
      ]}
      items={[
        {
          value: "arm",
          label: t.arm,
          price: t.armPrice,
          picture: <LampPicture height={30} />,
          scores: { bright: 1, small: 0.2, cheap: 0.3 },
          reason: t.armReason,
          drawback: t.armDrawback,
        },
        {
          value: "dome",
          label: t.dome,
          price: t.domePrice,
          picture: <LampPicture height={22} />,
          scores: { bright: 0.7, small: 0.9, cheap: 0.6 },
          reason: t.domeReason,
          drawback: t.domeDrawback,
        },
      ]}
    />
  );
}

function Searching() {
  const t = useTexts(texts);
  return (
    <RankedChoice
      style={{ width: 460 }}
      label={t.lamps}
      pending={2}
      criteria={[
        { id: "bright", label: t.bright },
        { id: "small", label: t.small },
      ]}
      items={[
        {
          value: "arm",
          label: t.arm,
          price: t.armPrice,
          scores: { bright: 1, small: 0.3 },
          reason: t.armReason,
        },
      ]}
    />
  );
}

function SaysDrawbacks() {
  const t = useTexts(texts);
  return (
    <RankedChoice
      style={{ width: 280 }}
      label={t.lamps}
      criteria={[{ id: "bright", label: t.bright }]}
      items={[
        {
          value: "arm",
          label: t.arm,
          price: t.armPrice,
          scores: { bright: 1 },
          reason: t.armReason,
          drawback: t.armDrawback,
        },
      ]}
    />
  );
}

function OnlyPraises() {
  const t = useTexts(texts);
  return (
    <RankedChoice
      style={{ width: 280 }}
      label={t.lamps}
      criteria={[{ id: "bright", label: t.bright }]}
      items={[
        {
          value: "arm",
          label: t.arm,
          price: t.armPrice,
          scores: { bright: 1 },
          reason: t.praise,
        },
      ]}
    />
  );
}

export default function RankedChoiceDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.counting} note={t.countingNote} of={CountsMore} />
      <Example title={t.pictures} note={t.picturesNote} of={WithReasons} />
      <Example title={t.pending} note={t.pendingNote} of={Searching} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <SaysDrawbacks />
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <OnlyPraises />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
