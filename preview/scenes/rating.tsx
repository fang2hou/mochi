import { Rating } from "../../registry/ui/rating";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./rating.css";

export const texts = defineTexts({
  ja: { question: "このシャツはいかがでしたか？" },
  zh: { question: "这件衬衫怎么样？" },
  en: { question: "How do you like the shirt?" },
});

export default function RatingScene() {
  const t = useTexts(texts);
  const beat = useBeats(140, 140, 140, 140);
  return (
    <Scene name="rating" beat={beat}>
      <strong className="pv-rating-question">{t.question}</strong>
      <Rating
        label={t.question}
        value={beat === 0 ? 5 : beat}
        onValueChange={() => undefined}
      />
    </Scene>
  );
}
