import { Comparison } from "../../registry/ui/comparison";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "比較表", zh: "参数对比", en: "Comparison" },
  group: "agents",
  order: 38,
};

export const texts = defineTexts({
  ja: {
    differences: "違いのある項目だけ出す",
    differencesNote: "すべての候補で値が同じ行は、1行に折りたたまれます。",
    current: "選んだ候補を目立たせる",
    currentNote:
      "行の中で最も優れた値にはbestを付けます。好みが分かれる項目では省略します。",
    unknown: "不明な値があるとき",
    unknownNote: "valuesから省いた項目は、記載なしとして表示されます。",
    label: "デスクライト",
    arm: "ロングアーム",
    clip: "クリップライト",
    dome: "リトルドーム",
    brightness: "明るさ",
    armBright: "900lm",
    clipBright: "250lm",
    domeBright: "600lm",
    foot: "台座の幅",
    armFoot: "23cm",
    clipFoot: "なし",
    domeFoot: "13cm",
    price: "価格",
    armPrice: "¥8,900",
    clipPrice: "¥3,900",
    domePrice: "¥5,800",
    warranty: "保証",
    warrantyValue: "2年",
    plug: "給電",
    plugValue: "USB-C",
    life: "LED寿命",
    lifeValue: "25,000時間",
  },
  zh: {
    differences: "只看差异项",
    differencesNote: "所有商品数值相同的行会自动收起，合并到同一栏下。",
    current: "标出当前选择与占优项",
    currentNote: "best 用来标出该行表现最好的一项；纯属个人喜好的维度不要设。",
    unknown: "缺失参数",
    unknownNote: "values 中未传入的字段会显示为未提供。",
    label: "桌面台灯",
    arm: "长臂台灯",
    clip: "夹式台灯",
    dome: "小圆顶灯",
    brightness: "亮度",
    armBright: "900 lm",
    clipBright: "250 lm",
    domeBright: "600 lm",
    foot: "底座直径",
    armFoot: "23 cm",
    clipFoot: "无底座",
    domeFoot: "13 cm",
    price: "价格",
    armPrice: "¥399",
    clipPrice: "¥169",
    domePrice: "¥259",
    warranty: "质保",
    warrantyValue: "2年",
    plug: "供电接口",
    plugValue: "USB-C",
    life: "光源寿命",
    lifeValue: "25,000小时",
  },
  en: {
    differences: "Differences only",
    differencesNote:
      "Rows where every item shares the same value collapse into a single summary row.",
    current: "Marking the best value",
    currentNote:
      "best highlights the strongest value in a row. Omit it when the choice comes down to preference.",
    unknown: "Missing specs",
    unknownNote: "Leave a key out of values when the spec isn’t available.",
    label: "Desk lamps",
    arm: "Long Arm",
    clip: "Clip Lamp",
    dome: "Little Dome",
    brightness: "Brightness",
    armBright: "900 lm",
    clipBright: "250 lm",
    domeBright: "600 lm",
    foot: "Base width",
    armFoot: "9 in",
    clipFoot: "None",
    domeFoot: "5 in",
    price: "Price",
    armPrice: "$64",
    clipPrice: "$29",
    domePrice: "$42",
    warranty: "Warranty",
    warrantyValue: "2 years",
    plug: "Power",
    plugValue: "USB-C",
    life: "LED lifespan",
    lifeValue: "25,000 hours",
  },
});

function Differences() {
  const t = useTexts(texts);
  return (
    <Comparison
      style={{ width: 520 }}
      label={t.label}
      items={[
        { id: "arm", label: t.arm },
        { id: "dome", label: t.dome },
        { id: "clip", label: t.clip },
      ]}
      rows={[
        {
          id: "brightness",
          label: t.brightness,
          values: { arm: t.armBright, dome: t.domeBright, clip: t.clipBright },
        },
        {
          id: "foot",
          label: t.foot,
          values: { arm: t.armFoot, dome: t.domeFoot, clip: t.clipFoot },
        },
        {
          id: "warranty",
          label: t.warranty,
          values: {
            arm: t.warrantyValue,
            dome: t.warrantyValue,
            clip: t.warrantyValue,
          },
        },
        {
          id: "plug",
          label: t.plug,
          values: { arm: t.plugValue, dome: t.plugValue, clip: t.plugValue },
        },
      ]}
    />
  );
}

function WithChoice() {
  const t = useTexts(texts);
  return (
    <Comparison
      style={{ width: 520 }}
      label={t.label}
      current="dome"
      items={[
        { id: "arm", label: t.arm },
        { id: "dome", label: t.dome },
        { id: "clip", label: t.clip },
      ]}
      rows={[
        {
          id: "brightness",
          label: t.brightness,
          values: { arm: t.armBright, dome: t.domeBright, clip: t.clipBright },
          best: "arm",
        },
        {
          id: "price",
          label: t.price,
          values: { arm: t.armPrice, dome: t.domePrice, clip: t.clipPrice },
          best: "clip",
        },
      ]}
    />
  );
}

function NotGiven() {
  const t = useTexts(texts);
  return (
    <Comparison
      style={{ width: 440 }}
      label={t.label}
      items={[
        { id: "arm", label: t.arm },
        { id: "clip", label: t.clip },
      ]}
      rows={[
        {
          id: "life",
          label: t.life,
          values: { arm: t.lifeValue },
        },
        {
          id: "price",
          label: t.price,
          values: { arm: t.armPrice, clip: t.clipPrice },
        },
      ]}
    />
  );
}

export default function ComparisonDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example
        title={t.differences}
        note={t.differencesNote}
        of={Differences}
      />
      <Example title={t.current} note={t.currentNote} of={WithChoice} />
      <Example title={t.unknown} note={t.unknownNote} of={NotGiven} />
    </Examples>
  );
}
