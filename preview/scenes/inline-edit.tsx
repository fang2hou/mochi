import { MousePointer2 } from "lucide-react";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/inline-edit.css";
import "../../registry/ui/selection-drawing.css";
import "./inline-edit.css";

export const texts = defineTexts({
  ja: { chosen: "夏", rest: "の花火", note: "6月12日に作成" },
  zh: { chosen: "夏天", rest: "去海边", note: "6 月 12 日创建" },
  en: { chosen: "Summer", rest: " trip", note: "Created on June 12" },
});

export default function InlineEditScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 420);
  return (
    <Scene name="inline-edit" beat={beat}>
      <div className="pv-heading">
        <strong>
          <span className="pv-heading__chosen">
            <span className="ui-round-selection__line" />
            {t.chosen}
          </span>
          {t.rest}
        </strong>
        <span>{t.note}</span>
      </div>
      <MousePointer2 className="pv-scene__pointer" size={24} />
    </Scene>
  );
}
