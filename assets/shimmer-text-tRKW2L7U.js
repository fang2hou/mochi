var e={texts:{basic:`기본`,basicNote:``,grounds:`서피스별 표현`,groundsNote:`밝은 서피스와 어두운 서피스 모두에 맞춰 빛의 대비가 자동으로 조절됩니다.`,quiet:`차분한 텍스트`,dark:`어두운 배경`,thinking:`생각하는 중`,reading:`파일 읽는 중`,writing:`답변 작성 중`,checking:`수치 확인 중`,lines:`여러 줄 텍스트`,linesNote:`여러 줄에 하나의 빛줄기가 한꺼번에 흘러갑니다.`,paragraph:`지난주 회의록과 영업팀에서 받은 견적서 세 건을 대조하고 있습니다. 차이가 큰 항목을 먼저 정리한 뒤 전체 목록을 이어서 보여 드립니다.`,large:`큰 제목`,heading:`다음 분기 예산안 작성 중`,slow:`속도 조절`,wide:`넓은 빛줄기`,colour:`색상 지정`,cssNote:`컴포넌트나 상위 컨테이너에 CSS 변수를 지정하세요.`,end:`작업 완료`,endNote:`작업이 끝나면 반짝임이 서서히 사라지며, 동작 줄이기 설정이 켜져 있으면 처음부터 움직이지 않습니다.`,comparing:`견적서 비교 중`,compared:`견적서 비교 완료`,start:`다시 재생`,stop:`중지`},code:{basic:`import { ShimmerText } from "./ui/shimmer-text";

export function Basic() {
  return <ShimmerText>생각하는 중</ShimmerText>;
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
        <ShimmerText>생각하는 중</ShimmerText>
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        <ShimmerText>파일 읽는 중</ShimmerText>
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        <ShimmerText>수치 확인 중</ShimmerText>
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        <ShimmerText>답변 작성 중</ShimmerText>
      </Surface>
      <Surface
        tone="ai"
        radius="control"
        style={{ ...tile, color: "var(--color-ai)" }}
      >
        <ShimmerText>생각하는 중</ShimmerText>
      </Surface>
      <Surface
        tone="success"
        radius="control"
        style={{ ...tile, color: "var(--color-success)" }}
      >
        <ShimmerText>수치 확인 중</ShimmerText>
      </Surface>
      <Surface
        tone="danger"
        radius="control"
        style={{ ...tile, color: "var(--color-danger)" }}
      >
        <ShimmerText>파일 읽는 중</ShimmerText>
      </Surface>
    </div>
  );
}`,quiet:`import { ShimmerText } from "./ui/shimmer-text";

export function Quiet() {
  return (
    <span style={{ color: "var(--color-text-3)" }}>
      <ShimmerText>파일 읽는 중</ShimmerText>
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
      <ShimmerText>답변 작성 중</ShimmerText>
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
        지난주 회의록과 영업팀에서 받은 견적서 세 건을 대조하고 있습니다. 차이가
        큰 항목을 먼저 정리한 뒤 전체 목록을 이어서 보여 드립니다.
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
      <ShimmerText>다음 분기 예산안 작성 중</ShimmerText>
    </span>
  );
}`,slower:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Slower() {
  return (
    <ShimmerText style={{ "--shimmer-duration": "5s" } as CSSProperties}>
      수치 확인 중
    </ShimmerText>
  );
}`,wider:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Wider() {
  return (
    <ShimmerText style={{ "--shimmer-spread": "120px" } as CSSProperties}>
      수치 확인 중
    </ShimmerText>
  );
}`,coloured:`import { type CSSProperties } from "react";
import { ShimmerText } from "./ui/shimmer-text";

export function Coloured() {
  return (
    <ShimmerText
      style={{ "--shimmer-color": "var(--color-ai-strong)" } as CSSProperties}
    >
      수치 확인 중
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
          {working ? "견적서 비교 중" : "견적서 비교 완료"}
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
          text={working ? "중지" : "다시 재생"}
          variants={["중지", "다시 재생"]}
          align="center"
        />
      </Button>
    </div>
  );
}`}};export{e as default};