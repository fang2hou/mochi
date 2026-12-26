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
  title: { ja: "ボタンペア", zh: "按钮对", en: "Button pair" },
  group: "layout",
  order: 4,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    arrow: "狭い幅でのアイコン化",
    stacked: "縦積みへの切り替え",
    basicNote:
      "十分な幅がある場合は、2つのボタンともラベルを表示して横並びにします。",
    arrowNote:
      "幅が狭くなると片方が矢印アイコンに縮み、ホバーまたはフォーカス時にラベルへ展開されます。",
    back: "一覧へ戻る",
    start: "会議を開始",
    scene: "カード幅に応じた変化",
    prepare: "会議の準備",
    prepareText: "確認リストに8件あります。開始してからも追加できます。",
    width: "幅を切り替える",
  },
  zh: {
    basic: "基本用法",
    arrow: "收起为箭头图标",
    stacked: "垂直堆叠",
    basicNote: "宽度够时，两个按钮都显示文字。",
    arrowNote: "空间不足时次要按钮收为箭头，悬停或聚焦时展开文字。",
    back: "返回列表",
    start: "开始会议",
    scene: "卡片内自适应",
    prepare: "会议准备",
    prepareText: "确认清单里有 8 项，开始后也能继续添加。",
    width: "切换宽度",
  },
  en: {
    basic: "Basic",
    arrow: "One as an arrow",
    stacked: "One above the other",
    basicNote: "With room enough, both show their text.",
    arrowNote:
      "In less room one is an arrow, and hover or focus swaps the arrow and the text.",
    back: "Back to the list",
    start: "Start meeting",
    scene: "In a card",
    prepare: "Getting ready",
    prepareText:
      "There are eight things on the checklist. You can add more once it has begun.",
    width: "Change the width",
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
