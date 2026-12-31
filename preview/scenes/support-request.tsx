import { Badge } from "../../registry/ui/badge";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./support-request.css";

export const texts = defineTexts({
  ja: {
    ask: "違うマグカップが届きました。",
    answer: "正しい品を発送いたしました。",
    customer: "木村",
    me: "佐藤",
    waiting: "対応待ち",
    solved: "解決済み",
  },
  zh: {
    ask: "寄来的马克杯款式不对。",
    answer: "正确的那款已经补发了。",
    customer: "沈佳",
    me: "陈明",
    waiting: "待回复",
    solved: "已解决",
  },
  en: {
    ask: "I got the wrong mug.",
    answer: "We shipped the right one.",
    customer: "Elena",
    me: "Ben",
    waiting: "Waiting",
    solved: "Solved",
  },
});

export default function SupportRequestScene() {
  const t = useTexts(texts);
  const beat = useBeats(500, 600, 900);
  const isSolved = beat === 0 || beat === 3;
  return (
    <Scene name="support-request" beat={beat} ground="desk">
      <div className="pv-request">
        <span className="pv-request__state">
          <Badge tone="warning" data-shown={!isSolved}>
            {t.waiting}
          </Badge>
          <Badge tone="success" data-shown={isSolved}>
            {t.solved}
          </Badge>
        </span>
        <Timeline>
          <TimelineItem
            className="pv-request__entry"
            by={t.customer}
            face="yuzu"
          >
            {t.ask}
          </TimelineItem>
          <TimelineItem className="pv-request__entry" by={t.me} face="mugwort">
            {t.answer}
          </TimelineItem>
        </Timeline>
      </div>
    </Scene>
  );
}
