var e={texts:{basic:`基本用法`,arrow:`窄容器`,stacked:`上下堆疊`,basicNote:``,arrowNote:`寬度不足時，次要按鈕會收合成箭頭；滑鼠移入或取得焦點時顯示完整文字。`,back:`返回列表`,start:`開始會議`,scene:`放入卡片`,prepare:`準備開會`,prepareText:`今日議程共 8 項，會議開始後仍可隨時新增。`,width:`切換寬度`},code:{basic:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Basic() {
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "開始會議", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,"with-arrow":`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function WithArrow() {
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "開始會議", icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}`,stacked:`import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./ui/button-pair";

export function Stacked() {
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
        second={{ label: "開始會議", icon: ArrowRight, tone: "primary" }}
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
        切換寬度
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>準備開會</CardTitle>
        </CardHeader>
        今日議程共 8 項，會議開始後仍可隨時新增。
        <ButtonPair
          first={{ label: "返回列表", icon: ArrowLeft, tone: "ghost" }}
          second={{ label: "開始會議", icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}`}};export{e as default};