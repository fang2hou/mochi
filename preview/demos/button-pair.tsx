import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { ButtonPair } from "../../registry/ui/button-pair";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ボタンペア", zh: "双按钮组", en: "Button pair" },
  group: "layout",
  order: 4,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    arrow: "幅が狭いとき",
    stacked: "縦並び",
    basicNote: "",
    arrowNote:
      "幅が狭いと片方が矢印になり、ホバーかフォーカスでラベルに戻ります。",
    back: "一覧へ戻る",
    start: "会議を開始",
    scene: "幅を変えて試す",
    prepare: "会議の準備",
    prepareText: "確認項目が8件あります。始まってからも追加できます。",
    width: "幅を切り替える",
  },
  zh: {
    basic: "基本用法",
    arrow: "收起为箭头图标",
    stacked: "垂直堆叠",
    basicNote: "宽度充足时，两个按钮都显示文字。",
    arrowNote: "宽度不足时，次要按钮收起为箭头图标，悬停或聚焦时再展开文字。",
    back: "返回列表",
    start: "开始会议",
    scene: "卡片内自适应",
    prepare: "会议准备",
    prepareText: "列了 8 项待确认内容，开会时还能随时补充。",
    width: "切换宽度",
  },
  en: {
    basic: "Basic",
    arrow: "Narrow container",
    stacked: "Stacked",
    basicNote: "",
    arrowNote:
      "When space is tight, the secondary button collapses to an arrow. Hover or focus it to reveal its label.",
    back: "Back to list",
    start: "Start meeting",
    scene: "In a card",
    prepare: "Ready to start",
    prepareText:
      "Eight items on the agenda. You can still add more after the meeting starts.",
    width: "Change width",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 360 }}>
      <ButtonPair
        first={{ label: t.back, icon: ArrowLeft, tone: "ghost" }}
        second={{ label: t.start, icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}

function WithArrow() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 200 }}>
      <ButtonPair
        first={{ label: t.back, icon: ArrowLeft, tone: "ghost" }}
        second={{ label: t.start, icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}

function Stacked() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 140 }}>
      <ButtonPair
        first={{ label: t.back, icon: ArrowLeft, tone: "ghost" }}
        second={{ label: t.start, icon: ArrowRight, tone: "primary" }}
      />
    </div>
  );
}

function InACard() {
  const t = useTexts(texts);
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
        {t.width}
      </Button>
      <Card style={{ width: narrow ? 280 : 420, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>{t.prepare}</CardTitle>
        </CardHeader>
        {t.prepareText}
        <ButtonPair
          first={{ label: t.back, icon: ArrowLeft, tone: "ghost" }}
          second={{ label: t.start, icon: ArrowRight, tone: "primary" }}
        />
      </Card>
    </div>
  );
}

export default function ButtonPairDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.arrow} note={t.arrowNote} of={WithArrow} />
      <Example title={t.stacked} of={Stacked} />
      <Example title={t.scene} ground="desk" of={InACard} />
    </Examples>
  );
}
