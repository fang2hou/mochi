import { StepTrack } from "../../registry/ui/step-track";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./step-track.css";

export const texts = defineTexts({
  ja: {
    label: "荷物",
    packed: "梱包",
    way: "配送中",
    there: "到着",
  },
  zh: {
    label: "包裹",
    packed: "已打包",
    way: "运输中",
    there: "已签收",
  },
  en: {
    label: "Package",
    packed: "Packed",
    way: "Shipped",
    there: "Delivered",
  },
});

export default function StepTrackScene() {
  const t = useTexts(texts);
  const beat = useBeats(1700);
  return (
    <Scene name="step-track" beat={beat} ground="desk">
      <StepTrack
        label={t.label}
        current={beat === 1 ? "there" : "way"}
        steps={[
          { id: "packed", label: t.packed },
          { id: "way", label: t.way },
          { id: "there", label: t.there },
        ]}
      />
    </Scene>
  );
}
