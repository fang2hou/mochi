import { Recording } from "../../registry/ui/recording";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./recording.css";

export const texts = defineTexts({
  ja: {
    label: "生花店との通話",
    said: "香りの強すぎない花にしてください。",
    mark: "強い香りは避ける",
  },
  zh: {
    label: "与花店的通话",
    said: "麻烦别选香味太浓的花。",
    mark: "不要浓香",
  },
  en: {
    label: "Call with the florist",
    said: "Nothing that smells too strong, please.",
    mark: "No strong scents",
  },
});

const levels = Array.from(
  { length: 56 },
  (_, index) => 0.2 + 0.7 * Math.abs(Math.sin(index * 0.7) * Math.cos(index)),
);
const places = [9000, 2000, 5000, 9000] as const;

export default function RecordingScene() {
  const t = useTexts(texts);
  const beat = useBeats(350, 350, 1000);
  return (
    <Scene name="recording" beat={beat} ground="sunken">
      <div className="pv-scene__tape">
        <Recording
          label={t.label}
          durationMs={24_000}
          levels={levels}
          position={places[beat] ?? 9000}
          marks={[
            { id: "tables", at: 3000, label: t.label },
            { id: "smell", at: 9000, label: t.mark },
            { id: "time", at: 17_000, label: t.label },
          ]}
          currentMark={beat === 0 || beat === 3 ? "smell" : undefined}
          words={[{ start: 9000, text: t.said }]}
        />
      </div>
    </Scene>
  );
}
