import { BarChart } from "../../registry/ui/chart";
import { Surface } from "../../registry/ui/surface";
import { TextMorph } from "../../registry/ui/text-morph";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./chart.css";

export const texts = defineTexts({
  ja: { title: "今週の注文", unit: "件" },
  zh: { title: "本周订单", unit: "单" },
  en: { title: "Orders this week", unit: "orders" },
});

export default function ChartScene() {
  const t = useTexts(texts);
  const isEarly = useBeats(900) === 1;
  const friday = isEarly ? 21 : 48;
  return (
    <Scene name="chart" ground="desk">
      <Surface radius="card" className="pv-orders">
        <p className="pv-orders__title">{t.title}</p>
        <p className="pv-orders__figure">
          <strong>
            <TextMorph text={String(friday)} inPlace />
          </strong>
          {t.unit}
        </p>
        <BarChart
          inert
          axes={false}
          height={104}
          xKey="day"
          domain={[0, 50]}
          config={{ orders: { label: t.unit } }}
          data={[
            { day: "1", orders: 26 },
            { day: "2", orders: 34 },
            { day: "3", orders: 29 },
            { day: "4", orders: 38 },
            { day: "5", orders: friday },
          ]}
        />
      </Surface>
    </Scene>
  );
}
