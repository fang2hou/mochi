import { Prose } from "../../registry/ui/prose";
import { defineTexts, useTexts } from "../src/language";
import { PhrasedText } from "../src/phrased-text";
import { Scene, useBeats } from "../src/scene";
import "./prose.css";

export const texts = defineTexts({
  ja: {
    title: "時間どおりに終わる会議",
    text: "会議のあとで何が変わっていれば\u200bよいかを一文で書きます。",
    mark: "会議のあとで何が変わっていれば\u200bよいか",
  },
  zh: {
    title: "准时结束的会议",
    text: "用一句话写出散会后会有哪些改变。",
    mark: "散会后会有哪些改变",
  },
  en: {
    title: "Meetings that end on time",
    text: "Write one sentence describing what will be different afterward.",
    mark: "what will be different afterward",
  },
});

export default function ProseScene() {
  const t = useTexts(texts);
  const beat = useBeats(900);
  const [before = "", after = ""] = t.text.split(t.mark);
  return (
    <Scene name="prose" beat={beat}>
      <Prose className="pv-page-of-text">
        <h2>{t.title}</h2>
        <p>
          <PhrasedText text={before} />
          <mark>
            <PhrasedText text={t.mark} />
          </mark>
          <PhrasedText text={after} />
        </p>
      </Prose>
    </Scene>
  );
}
