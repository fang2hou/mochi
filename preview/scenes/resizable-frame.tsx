import { defineTexts, useTexts } from "../src/language";
import { PhrasedText } from "../src/phrased-text";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/resizable-frame.css";
import "./resizable-frame.css";

export const texts = defineTexts({
  ja: { line: "午後の休憩に\u200bしましょう。" },
  zh: { line: "下午茶的热咖啡刚煮好。" },
  en: { line: "Fresh coffee is ready." },
});

export default function ResizableFrameScene() {
  const t = useTexts(texts);
  const beat = useBeats(240, 1100, 300);
  return (
    <Scene name="resizable-frame" beat={beat} ground="desk">
      <div className="ui-resizable-frame pv-pulled" data-axis="width">
        <div className="ui-resizable-frame__box ui-lined">
          <p className="pv-pulled__line">
            <PhrasedText text={t.line} />
          </p>
        </div>
        <div
          className="ui-resizable-frame__handle"
          data-drawn={beat === 1 || beat === 2 ? "" : undefined}
        >
          <span className="ui-resizable-frame__grip" />
        </div>
      </div>
    </Scene>
  );
}
