import { Comparison } from "../../registry/ui/comparison";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./comparison.css";

export const texts = defineTexts({
  ja: {
    label: "スーツケース",
    small: "小型",
    large: "大型",
    weight: "重さ",
    smallWeight: "2.1kg",
    largeWeight: "3.6kg",
    days: "日数",
    smallDays: "3日分",
    largeDays: "10日分",
  },
  zh: {
    label: "行李箱",
    small: "短途款",
    large: "远行款",
    weight: "自重",
    smallWeight: "2.1 kg",
    largeWeight: "3.6 kg",
    days: "可装容量",
    smallDays: "3天衣物",
    largeDays: "10天衣物",
  },
  en: {
    label: "Luggage",
    small: "Weekender",
    large: "Traveler",
    weight: "Weight",
    smallWeight: "4.6 lb",
    largeWeight: "7.9 lb",
    days: "Fits",
    smallDays: "3 days",
    largeDays: "10 days",
  },
});

export default function ComparisonScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="comparison" beat={beat}>
      <Comparison
        label={t.label}
        current={beat === 1 ? "large" : "small"}
        items={[
          { id: "small", label: t.small },
          { id: "large", label: t.large },
        ]}
        rows={[
          {
            id: "weight",
            label: t.weight,
            values: { small: t.smallWeight, large: t.largeWeight },
            best: "small",
          },
          {
            id: "days",
            label: t.days,
            values: { small: t.smallDays, large: t.largeDays },
            best: "large",
          },
        ]}
      />
    </Scene>
  );
}
