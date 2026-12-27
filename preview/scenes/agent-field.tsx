import { AgentField } from "../../registry/ui/agent-field";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./agent-field.css";

export const texts = defineTexts({
  ja: {
    phone: "電話",
    value: "010-4178",
    other: "010-4173",
    asks: "末尾は8ですか、3ですか？",
  },
  zh: {
    phone: "电话",
    value: "8555-0178",
    other: "8555-0173",
    asks: "末位是 8 还是 3？",
  },
  en: {
    phone: "Phone",
    value: "555-0178",
    other: "555-0173",
    asks: "Is the last digit an 8 or a 3?",
  },
});

export default function AgentFieldScene() {
  const t = useTexts(texts);
  const beat = useBeats(220, 1500);
  return (
    <Scene name="agent-field" beat={beat} ground="desk">
      <AgentField
        label={t.phone}
        value={t.value}
        asks={t.asks}
        readings={[{ value: t.value }, { value: t.other }]}
        onlyReadings
        checked={beat === 2}
        open={beat < 2}
        onCheck={() => undefined}
      />
    </Scene>
  );
}
