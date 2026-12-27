import { ChangedText } from "../../registry/ui/proposed-change";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./proposed-change.css";

export const texts = defineTexts({
  ja: {
    before: "火曜日にいつもの場所でお待ちしています。",
    after: "木曜日にいつもの場所でお待ちしています。",
  },
  zh: { before: "周二老地方见。", after: "周四老地方见。" },
  en: {
    before: "See you Tuesday at the usual spot.",
    after: "See you Thursday at the usual spot.",
  },
});

export default function ProposedChangeScene() {
  const t = useTexts(texts);
  const beat = useBeats(1400);
  return (
    <Scene name="proposed-change" beat={beat} ground="desk">
      <p className="pv-scene__letter">
        <span data-shown={beat === 0 || undefined}>
          <ChangedText before={t.before} after={t.after} />
        </span>
        <span data-shown={beat === 1 || undefined} aria-hidden>
          {t.after}
        </span>
      </p>
    </Scene>
  );
}
