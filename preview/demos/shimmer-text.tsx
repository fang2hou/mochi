import { Check, Play } from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon, StopGlyph } from "../../registry/ui/icon";
import { ShimmerText } from "../../registry/ui/shimmer-text";
import { Spinner } from "../../registry/ui/spinner";
import { StableWidthText } from "../../registry/ui/stable-width-text";
import { Surface } from "../../registry/ui/surface";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "シマーテキスト", zh: "流光文本", en: "Shimmer text" },
  group: "motion",
  order: 4,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "テキストの上を白いハイライトが流れます。",
    grounds: "背景ごとの見え方",
    groundsNote:
      "背景や文字の色に合わせて、ハイライトの明るさが自動で調整されます。",
    quiet: "控えめな文字色",
    dark: "濃い背景色の上",
    thinking: "考えています",
    reading: "資料を読んでいます",
    writing: "返信を書いています",
    checking: "数字を確認しています",
    lines: "複数行のテキスト",
    linesNote: "複数行でもハイライトの位置が揃って流れます。",
    paragraph:
      "先週の会議の議事録と、営業部から届いた3つの見積書を読み比べています。金額の差が大きい項目を先にまとめ、残りは一覧にします。",
    large: "大きな見出し",
    heading: "来期の予算案を準備しています",
    slow: "時間の変更",
    wide: "ハイライト幅の変更",
    colour: "ハイライト色の変更",
    cssNote: "CSS 変数は要素自身または親要素に指定します。",
    end: "完了時のフェードアウト",
    endNote:
      "完了するとハイライトだけが消えて通常の文字に戻ります。OS で動きを減らす設定にしている場合は静止します。",
    comparing: "見積書を比べています",
    compared: "見積書を比べました",
    start: "もう一度再生",
    stop: "停止",
  },
  zh: {
    basic: "基本用法",
    basicNote: "用柔和的扫光动效表示后台正在处理。",
    grounds: "适配不同背景",
    groundsNote: "自动适配深浅背景，浅底上扫过亮光，深底上扫过白光。",
    quiet: "次要文字",
    dark: "深色背景",
    thinking: "正在思考",
    reading: "正在阅读资料",
    writing: "正在撰写回复",
    checking: "正在核对数字",
    lines: "多行文字",
    linesNote: "",
    paragraph:
      "正在核对上周的会议纪要和销售部发来的三份报价单，先挑出差价较大的项目，其余列成清单方便逐一确认。",
    large: "大标题",
    heading: "正在准备下一季度的预算方案",
    slow: "调整速度",
    wide: "调整流光宽度",
    colour: "调整流光颜色",
    cssNote: "在元素自身或外层容器上设置 CSS 变量即可。",
    end: "结束过渡",
    endNote: "任务结束后光效柔和淡出；系统开启“减弱动态效果”时保持静止。",
    comparing: "正在比较报价单",
    compared: "报价单已比较完",
    start: "重新播放",
    stop: "停止",
  },
  en: {
    basic: "Basic",
    basicNote: "",
    grounds: "Surfaces",
    groundsNote:
      "The highlight adapts to light and dark surfaces automatically.",
    quiet: "Muted text",
    dark: "Dark background",
    thinking: "Thinking",
    reading: "Reading the files",
    writing: "Writing the reply",
    checking: "Checking the numbers",
    lines: "Multiline",
    linesNote: "A single shimmer sweeps across all lines together.",
    paragraph:
      "Comparing last week’s meeting notes with the three quotes from the sales team. The biggest differences come first, followed by the full list.",
    large: "Large heading",
    heading: "Preparing next quarter’s budget",
    slow: "Custom speed",
    wide: "Wider shimmer",
    colour: "Custom color",
    cssNote: "Set the CSS variable on the component or a container.",
    end: "Completion",
    endNote:
      "The shimmer fades out when work finishes, and stays off when reduced motion is enabled.",
    comparing: "Comparing the quotes",
    compared: "Compared the quotes",
    start: "Play again",
    stop: "Stop",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <ShimmerText>{t.thinking}</ShimmerText>;
}

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  minHeight: 72,
  padding: "var(--space-6)",
  fontWeight: 700,
} as const;

function Grounds() {
  const t = useTexts(texts);
  return (
    <Variants by="tone" wide>
      <Surface tone="surface" radius="control" outlined style={tile}>
        <ShimmerText>{t.thinking}</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>{t.reading}</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>{t.checking}</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>{t.writing}</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>{t.thinking}</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>{t.checking}</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>{t.reading}</ShimmerText>
      </Surface>
    </Variants>
  );
}

function Quiet() {
  const t = useTexts(texts);
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>{t.reading}</ShimmerText>
    </span>
  );
}

function OnDark() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        padding: "var(--space-8) var(--space-12)",
        borderRadius: "var(--surface-radius-control)",
        background: "var(--color-accent-ink)",
        color: "var(--color-on-solid)",
        fontWeight: 700,
      }}
    >
      <ShimmerText>{t.writing}</ShimmerText>
    </div>
  );
}

function SeveralLines() {
  const t = useTexts(texts);
  return (
    <p
      style={{
        width: 460,
        margin: 0,
        color: "var(--color-text-2)",
        lineHeight: "var(--leading-heading)",
      }}
    >
      <ShimmerText>{t.paragraph}</ShimmerText>
    </p>
  );
}

function Large() {
  const t = useTexts(texts);
  return (
    <span
      style={{
        fontSize: "var(--text-page)",
        fontWeight: 700,
        lineHeight: "var(--leading-page)",
      }}
    >
      <ShimmerText>{t.heading}</ShimmerText>
    </span>
  );
}

function Slower() {
  const t = useTexts(texts);
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      {t.checking}
    </ShimmerText>
  );
}

function Wider() {
  const t = useTexts(texts);
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      {t.checking}
    </ShimmerText>
  );
}

function Coloured() {
  const t = useTexts(texts);
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      {t.checking}
    </ShimmerText>
  );
}

function Ending() {
  const t = useTexts(texts);
  const [working, setWorking] = useState(true);
  useEffect(() => {
    if (!working) return undefined;
    const timer = window.setTimeout(() => setWorking(false), 5200);
    return () => window.clearTimeout(timer);
  }, [working]);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <span
        role="status"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-4)",
          color: "var(--color-text-2)",
        }}
      >
        {working ? <Spinner /> : <Icon icon={Check} />}
        <ShimmerText active={working}>
          {working ? t.comparing : t.compared}
        </ShimmerText>
      </span>
      <Button
        tone="secondary"
        size="small"
        leading={
          working ? <StopGlyph size={14} /> : <Icon icon={Play} size={14} />
        }
        onClick={() => setWorking(!working)}
      >
        <StableWidthText
          current={working ? t.stop : t.start}
          variants={[t.stop, t.start]}
          align="center"
        />
      </Button>
    </div>
  );
}

export default function ShimmerTextDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.grounds} note={t.groundsNote} of={Grounds} />
      <Example title={t.quiet} of={Quiet} />
      <Example title={t.dark} of={OnDark} />
      <Example title={t.lines} note={t.linesNote} of={SeveralLines} />
      <Example title={t.large} of={Large} />
      <Example title={t.slow} note={t.cssNote} of={Slower} />
      <Example title={t.wide} of={Wider} />
      <Example title={t.colour} of={Coloured} />
      <Example title={t.end} note={t.endNote} of={Ending} />
    </Examples>
  );
}
