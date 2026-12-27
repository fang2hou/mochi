import { Alternatives } from "../../registry/ui/alternatives";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./alternatives.css";

export const texts = defineTexts({
  ja: {
    label: "列車",
    earlier: "30分早い",
    later: "30分遅い",
    dearer: "+¥800",
    cheaper: "−¥800",
  },
  zh: {
    label: "车次",
    earlier: "早 30 分钟",
    later: "晚 30 分钟",
    dearer: "+¥28",
    cheaper: "−¥28",
  },
  en: {
    label: "Train",
    earlier: "30 min earlier",
    later: "30 min later",
    dearer: "+$14",
    cheaper: "−$14",
  },
});

export default function AlternativesScene() {
  const t = useTexts(texts);
  const beat = useBeats(1600);
  return (
    <Scene name="alternatives" beat={beat} ground="desk">
      <Alternatives
        label={t.label}
        value={beat === 1 ? "late" : "early"}
        items={[
          {
            value: "early",
            label: "09:33",
            differences: [t.earlier, t.cheaper],
          },
          { value: "late", label: "10:03", differences: [t.later, t.dearer] },
        ]}
      />
    </Scene>
  );
}
