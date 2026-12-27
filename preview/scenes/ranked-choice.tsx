import { RankedChoice } from "../../registry/ui/ranked-choice";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./ranked-choice.css";

export const texts = defineTexts({
  ja: {
    label: "コーヒーミル",
    quiet: "静かさ",
    cheap: "安さ",
    hand: "手挽き",
    motor: "電動",
  },
  zh: {
    label: "磨豆机",
    quiet: "更安静",
    cheap: "更便宜",
    hand: "手摇款",
    motor: "电动款",
  },
  en: {
    label: "Coffee grinders",
    quiet: "Quieter",
    cheap: "Cheaper",
    hand: "Hand mill",
    motor: "Electric",
  },
});

export default function RankedChoiceScene() {
  const t = useTexts(texts);
  const beat = useBeats(1900);
  return (
    <Scene name="ranked-choice" beat={beat} ground="desk">
      <RankedChoice
        label={t.label}
        countingLabel=""
        counting={beat === 1 ? ["quiet"] : ["cheap"]}
        onCountingChange={() => undefined}
        value={beat === 1 ? "hand" : "motor"}
        criteria={[
          { id: "quiet", label: t.quiet },
          { id: "cheap", label: t.cheap },
        ]}
        items={[
          { value: "motor", label: t.motor, scores: { quiet: 0.3, cheap: 1 } },
          { value: "hand", label: t.hand, scores: { quiet: 1, cheap: 0.4 } },
        ]}
      />
    </Scene>
  );
}
