import { useState } from "react";
import { Rating } from "../../registry/ui/rating";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "評価", zh: "评分", en: "Rating" },
  group: "shopping",
};

export const texts = defineTexts({
  ja: {
    read: "平均評価",
    readNote:
      "星は0.5単位で丸められ、countを渡すと正確な平均値も横に表示されます。",
    single: "個別のレビュー",
    give: "評価の入力",
    howWas: "このシャツはいかがでしたか？",
    sizes: "サイズ",
    none: "評価なし",
    disabled: "無効状態",
    shirt: "リネンシャツ",
  },
  zh: {
    read: "平均评分",
    readNote: "星级按半星取整，传入count时会在旁边显示精确平均分。",
    single: "单条评价",
    give: "给出评分",
    howWas: "这件衬衫怎么样？",
    sizes: "尺寸",
    none: "暂无评分",
    disabled: "禁用",
    shirt: "亚麻衬衫",
  },
  en: {
    read: "Average",
    readNote:
      "Stars round to the nearest half, and passing count shows the exact average beside them.",
    single: "Single review",
    give: "Give a rating",
    howWas: "How do you like the shirt?",
    sizes: "Sizes",
    none: "No ratings yet",
    disabled: "Disabled",
    shirt: "Linen shirt",
  },
});

function Average() {
  return <Rating value={4.3} count={128} />;
}

function OneReview() {
  return <Rating value={4} />;
}

function Give() {
  const t = useTexts(texts);
  const [value, setValue] = useState<number | null>(null);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-3)" }}
    >
      <strong>{t.howWas}</strong>
      <Rating label={t.howWas} value={value} onValueChange={setValue} />
    </div>
  );
}

function Sizes() {
  return (
    <Variants by="size">
      <Rating size="small" value={3.5} count={42} />
      <Rating size="regular" value={3.5} count={42} />
      <Rating size="large" value={3.5} count={42} />
    </Variants>
  );
}

function NoRatings() {
  return <Rating value={null} count={0} />;
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Rating
      disabled
      label={t.shirt}
      value={4}
      onValueChange={() => undefined}
    />
  );
}

export default function RatingDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.read} note={t.readNote} of={Average} />
      <Example title={t.single} of={OneReview} />
      <Example title={t.give} of={Give} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.none} of={NoRatings} />
      <Example title={t.disabled} of={Disabled} />
    </Examples>
  );
}
