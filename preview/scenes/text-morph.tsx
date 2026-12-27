import { TextMorph } from "../../registry/ui/text-morph";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./text-morph.css";

export const texts = defineTexts({
  ja: { sales: "今月の売上", before: "¥4,218,000", after: "¥4,386,500" },
  zh: { sales: "本月回款", before: "¥421,800", after: "¥438,650" },
  en: { sales: "Sales this month", before: "$42,180", after: "$43,865" },
});

export default function TextMorphScene() {
  const t = useTexts(texts);
  const beat = useBeats(1600);
  return (
    <Scene name="text-morph" beat={beat} ground="desk">
      <p className="pv-sales">
        <span>{t.sales}</span>
        <TextMorph text={beat === 1 ? t.after : t.before} />
      </p>
    </Scene>
  );
}
