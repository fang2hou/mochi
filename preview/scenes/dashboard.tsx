import { Sparkline } from "../../registry/ui/chart";
import { formatMoney } from "../../registry/ui/money-format";
import { StatChange } from "../../registry/ui/stat-change";
import { TextMorph } from "../../registry/ui/text-morph";
import { useUiLocale } from "../../registry/ui/ui-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./dashboard.css";

export const texts = defineTexts({
  ja: {
    sales: "今週の売上",
    currency: "JPY",
    rate: 100,
  },
  zh: {
    sales: "本周销售额",
    currency: "CNY",
    rate: 5,
  },
  en: {
    sales: "Sales this week",
    currency: "USD",
    rate: 1,
  },
});

export default function DashboardScene() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const beat = useBeats(1400);
  const isLater = beat === 1;
  return (
    <Scene name="dashboard" beat={beat}>
      <div className="pv-takings">
        <span className="pv-takings__name">{t.sales}</span>
        <span className="pv-takings__sum">
          <TextMorph
            text={formatMoney((isLater ? 6284 : 5840) * t.rate, {
              currency: t.currency,
              locale,
              short: true,
            })}
          />
          <StatChange value={isLater ? 0.11 : 0.08} better="up" />
        </span>
      </div>
      <Sparkline
        className="pv-takings__line"
        label={t.sales}
        data={[32, 38, 35, 46, 43, 55, isLater ? 78 : 62]}
      />
    </Scene>
  );
}
