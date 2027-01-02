var e={texts:{basic:`基本用法`,basicNote:``,grounds:`不同背景表面`,groundsNote:`微光亮度會自動適應淺色與深色表面。`,quiet:`次要文字色`,dark:`深色背景`,thinking:`思考中`,reading:`正在讀取檔案`,writing:`正在撰寫回覆`,checking:`正在核對數值`,lines:`多行文字`,linesNote:`同一道微光會同步掃過所有行。`,paragraph:`正在比對上週會議記錄與業務團隊提供的三份報價單，以下先列出差異最大的項目，再附上完整清單。`,large:`大型標題`,heading:`正在編列下一季預算表`,slow:`自訂速度`,wide:`加寬光帶`,colour:`自訂光澤顏色`,cssNote:`可在元件本身或外層容器上設定 CSS 變數。`,end:`完成狀態`,endNote:`作業完成後微光會自然淡出；系統開啟減少動態效果時則不會閃動。`,comparing:`正在比對報價單`,compared:`已完成報價單比對`,start:`再播一次`,stop:`停止`},code:{basic:`import { ShimmerText } from "./ui/shimmer-text";

export function Basic() {
  return <ShimmerText>思考中</ShimmerText>;
}`,grounds:`import { ShimmerText } from "./ui/shimmer-text";
import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  minHeight: 72,
  padding: "var(--space-6)",
  fontWeight: 700,
} as const;

export function Grounds() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" outlined style={tile}>
        <ShimmerText>思考中</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>正在讀取檔案</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>正在核對數值</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>正在撰寫回覆</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>思考中</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>正在核對數值</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>正在讀取檔案</ShimmerText>
      </Surface>
    </div>
  );
}`,quiet:`import { ShimmerText } from "./ui/shimmer-text";

export function Quiet() {
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>正在讀取檔案</ShimmerText>
    </span>
  );
}`,"on-dark":`import { ShimmerText } from "./ui/shimmer-text";

export function OnDark() {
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
      <ShimmerText>正在撰寫回覆</ShimmerText>
    </div>
  );
}`,"several-lines":`import { ShimmerText } from "./ui/shimmer-text";

export function SeveralLines() {
  return (
    <p
      style={{
        width: 460,
        margin: 0,
        color: "var(--color-text-2)",
        lineHeight: "var(--leading-heading)",
      }}
    >
      <ShimmerText>
        正在比對上週會議記錄與業務團隊提供的三份報價單，以下先列出差異最大的項目，再附上完整清單。
      </ShimmerText>
    </p>
  );
}`,large:`import { ShimmerText } from "./ui/shimmer-text";

export function Large() {
  return (
    <span
      style={{
        fontSize: "var(--text-page)",
        fontWeight: 700,
        lineHeight: "var(--leading-page)",
      }}
    >
      <ShimmerText>正在編列下一季預算表</ShimmerText>
    </span>
  );
}`,slower:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Slower() {
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      正在核對數值
    </ShimmerText>
  );
}`,wider:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Wider() {
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      正在核對數值
    </ShimmerText>
  );
}`,coloured:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Coloured() {
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      正在核對數值
    </ShimmerText>
  );
}`,ending:`import { Check, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Icon, StopGlyph } from "./ui/icon";
import { ShimmerText } from "./ui/shimmer-text";
import { Spinner } from "./ui/spinner";
import { TextMorph } from "./ui/text-morph";

export function Ending() {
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
          {working ? "正在比對報價單" : "已完成報價單比對"}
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
        <TextMorph
          text={working ? "停止" : "再播一次"}
          variants={["停止", "再播一次"]}
          align="center"
        />
      </Button>
    </div>
  );
}`}};export{e as default};