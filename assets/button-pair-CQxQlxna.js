var e={texts:{basic:`기본`,arrow:`좁은 컨테이너`,stacked:`세로 배치`,basicNote:``,arrowNote:`자리가 좁아지면 보조 버튼이 화살표로 줄어들고, 호버하거나 포커스하면 레이블이 나타납니다.`,back:`목록으로`,start:`회의 시작`,scene:`카드 안 배치`,prepare:`회의 준비 완료`,prepareText:`안건이 8개 등록되어 있습니다. 회의가 시작된 뒤에도 안건을 추가할 수 있습니다.`,width:`너비 변경`},code:{basic:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "목록으로", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "회의 시작", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,"with-arrow":`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "목록으로", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "회의 시작", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,stacked:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "목록으로", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "회의 시작", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,"in-a-card":`import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ButtonPair } from "./ui/button-pair";
import { Card, CardHeader, CardTitle } from "./ui/card";

export function InACard() {
  const [narrow, setNarrow] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
        width: 420,
      }}
    >
      <Button tone="ghost" size="small" onClick={() => setNarrow(!narrow)}>
        너비 변경
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>회의 준비 완료</CardTitle>
        </CardHeader>
        안건이 8개 등록되어 있습니다. 회의가 시작된 뒤에도 안건을 추가할 수
        있습니다.
        <ButtonPair
          first={{ label: "목록으로", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "회의 시작", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`}};export{e as default};