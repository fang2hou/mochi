import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./timeline.css";

export const texts = defineTexts({
  ja: {
    cake1: "ケーキ到着",
    cake2: "切り分け完了",
    cake3: "もう空っぽ",
  },
  zh: {
    cake1: "蛋糕到了",
    cake2: "已经切好了",
    cake3: "吃光了",
  },
  en: {
    cake1: "Cake arrived",
    cake2: "Sliced up",
    cake3: "All gone",
  },
});

export default function TimelineScene() {
  const t = useTexts(texts);
  const beat = useBeats(180, 520, 900);
  return (
    <Scene name="timeline" beat={beat}>
      <Timeline>
        <TimelineItem title={t.cake1} at="15:00" />
        <TimelineItem title={t.cake2} at="15:02" />
        <TimelineItem title={t.cake3} at="15:04" tone="success" />
      </Timeline>
    </Scene>
  );
}
