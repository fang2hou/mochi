import { Mic } from "lucide-react";
import {
  Statement,
  StatementSource,
  TracedText,
} from "../../registry/ui/traced-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./traced-text.css";

export const texts = defineTexts({
  ja: {
    statement: "6月3日に開店します。",
    source: "打ち合わせ",
    before: "よし、では",
    words: "6月3日開店",
    after: "で進めましょう。",
  },
  zh: {
    statement: "我们定在 6 月 3 日开业。",
    source: "会议记录",
    before: "那就这么定了，",
    words: "就 6 月 3 日",
    after: "！",
  },
  en: {
    statement: "We open June 3.",
    source: "Meeting",
    before: "Sounds good, ",
    words: "June 3 it is",
    after: "!",
  },
});

export default function TracedTextScene() {
  const t = useTexts(texts);
  const beat = useBeats(500, 1200);
  return (
    <Scene name="traced-text" beat={beat}>
      <div>
        <TracedText open={beat === 1 ? null : "opening"}>
          <Statement id="opening">{t.statement}</Statement>
          <StatementSource
            of="opening"
            icon={Mic}
            title={t.source}
            place="12:40"
            before={t.before}
            words={t.words}
            after={t.after}
          />
        </TracedText>
      </div>
    </Scene>
  );
}
