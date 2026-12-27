import { FindingList } from "../../registry/ui/finding-list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./finding-list.css";

export const texts = defineTexts({
  ja: {
    label: "通話より",
    wish: "要望",
    limit: "条件",
    question: "未確認",
    window: "窓際の席にしたい",
    budget: "上限25万円",
    dog: "犬も連れていけるか",
  },
  zh: {
    label: "摘自通话记录",
    wish: "需求",
    limit: "限制",
    question: "疑问",
    window: "靠窗的办公桌",
    budget: "月租最多 7,000 元",
    dog: "能带狗上班吗？",
  },
  en: {
    label: "From the call",
    wish: "Wish",
    limit: "Limit",
    question: "Open",
    window: "Desk by the window",
    budget: "$2,500 max",
    dog: "Are dogs welcome?",
  },
});

export default function FindingListScene() {
  const t = useTexts(texts);
  const beat = useBeats(450, 450, 900);
  return (
    <Scene name="finding-list" beat={beat}>
      <FindingList
        label={t.label}
        current={["dog", "window", "budget", "dog"][beat]}
        findings={[
          { id: "window", kind: t.wish, text: t.window, place: "01:12" },
          { id: "budget", kind: t.limit, text: t.budget, place: "03:40" },
          {
            id: "dog",
            kind: t.question,
            text: t.dog,
            place: "05:05",
            open: true,
          },
        ]}
        onSelect={() => undefined}
      />
    </Scene>
  );
}
