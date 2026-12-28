import { StateSign } from "../../registry/ui/state-sign";
import { StateStrip } from "../../registry/ui/state-strip";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./status-page.css";

export const texts = defineTexts({
  ja: {
    back: "すべて復旧しました",
    strip: "過去30日間",
  },
  zh: {
    back: "服务已全面恢复",
    strip: "过去30天",
  },
  en: {
    back: "All systems back",
    strip: "Last 30 days",
  },
});

const days = Array.from({ length: 30 }, (_, index) => ({
  day: new Date(Date.UTC(2026, 10, 18 + index)).toISOString().slice(0, 10),
  state: index === 27 ? "down" : index === 28 ? "slow" : "up",
}));

export default function StatusPageScene() {
  const t = useTexts(texts);
  const beat = useBeats(120, 1300);
  return (
    <Scene name="status-page" beat={beat}>
      <div className="pv-service">
        <span className="pv-service__now">
          <StateSign tone="success" size={24} />
          {t.back}
        </span>
        <StateStrip
          className="pv-service__days"
          label={t.strip}
          data={days}
          config={{
            up: { label: t.back, tone: "success" },
            slow: { label: t.back, tone: "warning" },
            down: { label: t.back, tone: "danger" },
          }}
        />
      </div>
    </Scene>
  );
}
